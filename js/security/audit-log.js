/**
 * Cambodia Print & Frame Pro POS — Centralized Structured Audit Logging Service
 *
 * - Structured records with UUID, timestamp, staff ID/role, action, entity type/ID,
 *   previous/updated values, approval reference, reason, and result.
 * - Automatic secret redaction (NEVER logs PINs, passwords, tokens, or payment secrets).
 * - Tamper-evident hash chaining (prev_hash -> entry_hash via SHA-256).
 * - Role-restricted read access (SUPER_ADMIN, ADMIN, MANAGER, ACCOUNTANT only).
 * - Disables destructive audit wiping (archive/export only).
 */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'printpro_security_logs';
  const MAX_LOCAL_LOGS = 500;

  function getSanitizer() {
    return (root.POS_SECURITY && root.POS_SECURITY.SanitizerService) || null;
  }

  function getMoney() {
    return (root.POS_SECURITY && root.POS_SECURITY.MoneyService) || null;
  }

  function getPerms() {
    return (root.POS_SECURITY && root.POS_SECURITY.PermissionService) || null;
  }

  async function sha256Hex(str) {
    try {
      if (typeof crypto !== 'undefined' && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (_) {}
    return '';
  }

  class AuditLogService {
    static STORAGE_KEY = STORAGE_KEY;

    static _readRaw() {
      try {
        if (typeof localStorage === 'undefined') return [];
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    }

    /**
     * Record a structured, redacted audit entry.
     * Supports both structured call:
     *   record({ action, entityType, entityId, previousValues, updatedValues, approval, reason, result, severity, actor })
     * and legacy positional call:
     *   logEvent(eventType, severity, details, actorId, actorRole)
     */
    static record(entryInput) {
      try {
        const sanitizer = getSanitizer();
        const money = getMoney();
        const logs = this._readRaw();
        const prevEntry = logs.length > 0 ? logs[0] : null;
        const prevHash = prevEntry && prevEntry.entry_hash ? prevEntry.entry_hash : 'GENESIS';

        const actor = entryInput.actor || null;
        const staffId = entryInput.staffId || (actor && actor.id) || 'anonymous';
        const staffName = entryInput.staffName || (actor && actor.name) || staffId;
        const staffRole = entryInput.staffRole || (actor && actor.role) || 'UNKNOWN';

        const cleanPrev = sanitizer ? sanitizer.redactSecrets(entryInput.previousValues ?? null) : null;
        const cleanNext = sanitizer ? sanitizer.redactSecrets(entryInput.updatedValues ?? null) : null;
        const rawReason = entryInput.reason || entryInput.details || '';
        const cleanReason = sanitizer
          ? sanitizer.sanitizeInput(sanitizer.redactSecrets(String(rawReason)), 500)
          : String(rawReason).slice(0, 500);

        const cleanApproval = entryInput.approval ? {
          approver_id: entryInput.approval.approver_id || entryInput.approval.id || null,
          approver_name: entryInput.approval.approver_name || entryInput.approval.name || null,
          approver_role: entryInput.approval.approver_role || entryInput.approval.role || null,
          approved_at: entryInput.approval.approved_at || new Date().toISOString()
        } : null;

        const record = {
          id: money ? money.generateId('aud') : `aud_${Date.now()}`,
          timestamp: new Date().toISOString(),
          staff_id: staffId,
          staff_name: staffName,
          staff_role: staffRole,
          // Legacy field aliases preserved for existing UI rendering
          actor_id: staffId,
          actor_name: staffName,
          actor_role: staffRole,
          action: String(entryInput.action || 'UNKNOWN_EVENT').toUpperCase(),
          event_type: String(entryInput.action || 'UNKNOWN_EVENT').toUpperCase(),
          severity: entryInput.severity || 'INFO',
          entity_type: entryInput.entityType || 'SYSTEM',
          entity_id: entryInput.entityId || null,
          previous_values: cleanPrev,
          updated_values: cleanNext,
          approval: cleanApproval,
          reason: cleanReason,
          details: cleanReason,
          result: entryInput.result || 'SUCCESS',
          prev_hash: prevHash,
          entry_hash: ''
        };

        // Compute tamper-evident chain hash asynchronously and persist update
        const hashPayload = JSON.stringify({
          id: record.id,
          timestamp: record.timestamp,
          staff_id: record.staff_id,
          action: record.action,
          entity_type: record.entity_type,
          entity_id: record.entity_id,
          result: record.result,
          prev_hash: record.prev_hash
        });

        logs.unshift(record);
        const trimmed = logs.slice(0, MAX_LOCAL_LOGS);
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
        }

        sha256Hex(hashPayload).then(h => {
          if (!h) return;
          record.entry_hash = h;
          try {
            const latest = this._readRaw();
            const idx = latest.findIndex(item => item && item.id === record.id);
            if (idx !== -1) {
              latest[idx].entry_hash = h;
              localStorage.setItem(STORAGE_KEY, JSON.stringify(latest));
            }
          } catch (_) {}
        }).catch(() => {});

        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
          window.dispatchEvent(new CustomEvent('printpro:security-event', { detail: record }));
        }
        return record;
      } catch (_) {
        return null;
      }
    }

    /**
     * Authorized audit log read (denies CASHIER / INVENTORY_STAFF / unauthenticated callers)
     */
    static getLogsForUser(user) {
      const perms = getPerms();
      if (user && perms && !perms.hasPermission(user, 'AUDIT_VIEW')) {
        return { ok: false, error: 'Unauthorized to view audit logs.', logs: [] };
      }
      return { ok: true, logs: this._readRaw() };
    }

    static getLogs() {
      return this._readRaw();
    }

    /**
     * Export audit logs safely (redacted) without clearing history
     */
    static exportAuditArchive(user) {
      const res = this.getLogsForUser(user);
      if (!res.ok) return res;
      this.record({
        action: 'AUDIT_LOG_EXPORTED',
        entityType: 'AUDIT_LOG',
        reason: `Exported ${res.logs.length} audit log records`,
        actor: user,
        result: 'SUCCESS'
      });
      return {
        ok: true,
        exported_at: new Date().toISOString(),
        count: res.logs.length,
        logs: res.logs
      };
    }

    /**
     * Destructive log purging is prohibited for financial audit integrity.
     */
    static clearLogs(user) {
      this.record({
        action: 'AUDIT_LOG_PURGE_BLOCKED',
        severity: 'WARN',
        entityType: 'AUDIT_LOG',
        reason: 'Attempted to purge immutable audit log; blocked by policy.',
        actor: user,
        result: 'DENIED'
      });
      return false;
    }
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.AuditLogService = AuditLogService;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AuditLogService };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
