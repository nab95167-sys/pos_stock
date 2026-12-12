/**
 * Cambodia Print & Frame Pro POS — Versioned, Checksummed & Optional AES-GCM Encrypted Backup Service
 *
 * Features:
 * - Versioned backup envelope (format: PRINTPRO_BACKUP, schema_version: 3, timestamp, SHA-256 checksum).
 * - Optional password-protected AES-256-GCM encryption (PBKDF2-SHA256 150,000 iterations + random salt & IV).
 * - Full validation + dry-run preview (counts, duplicate IDs, integrity verification) before restore.
 * - Automatic pre-restore snapshot backup + backup history tracking.
 * - Admin / Super Admin only restoration with explicit confirmation + atomic rollback on failure.
 * - Strips transient secrets (telegram_bot_token, cloud_sync_token) from exported backups.
 */
(function (root) {
  'use strict';

  const BACKUP_FORMAT = 'PRINTPRO_BACKUP';
  const BACKUP_SCHEMA_VERSION = 3;
  const ENC_ITERATIONS = 150000;
  const HISTORY_KEY = 'printpro_backup_history';

  function bytesToBase64(bytes) {
    if (typeof Buffer !== 'undefined') return Buffer.from(bytes).toString('base64');
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(b64, 'base64'));
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function deriveAesKey(password, salt) {
    const keyMat = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(String(password)),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: ENC_ITERATIONS, hash: 'SHA-256' },
      keyMat,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  function stripIntegrationSecrets(dump) {
    const copy = JSON.parse(JSON.stringify(dump || {}));
    if (copy.settings && typeof copy.settings === 'object') {
      delete copy.settings.telegram_bot_token;
      delete copy.settings.cloud_sync_token;
    }
    return copy;
  }

  function computeCounts(payload) {
    const keys = ['users', 'categories', 'materials', 'products', 'invoices', 'payments', 'movements', 'adjustments', 'customers', 'shifts', 'coupons', 'quotations', 'expenses', 'refunds'];
    const counts = {};
    for (const k of keys) {
      counts[k] = Array.isArray(payload[k]) ? payload[k].length : 0;
    }
    return counts;
  }

  class BackupService {
    static recordHistory(entry) {
      try {
        if (typeof localStorage === 'undefined') return;
        const raw = localStorage.getItem(HISTORY_KEY);
        const list = raw ? JSON.parse(raw) : [];
        const safeList = Array.isArray(list) ? list : [];
        safeList.unshift(entry);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(safeList.slice(0, 30)));
      } catch (_) {}
    }

    static getHistory() {
      try {
        if (typeof localStorage === 'undefined') return [];
        const raw = localStorage.getItem(HISTORY_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    }

    /**
     * Create a versioned, SHA-256 checksummed (and optionally AES-256-GCM encrypted) backup object.
     */
    static async createBackup(dump, { password = '', actor = null, label = 'Manual Backup' } = {}) {
      const cleanPayload = stripIntegrationSecrets(dump);
      const serializedPayload = JSON.stringify(cleanPayload);
      const checksum = await sha256Hex(serializedPayload);
      const counts = computeCounts(cleanPayload);
      const createdAt = new Date().toISOString();

      const envelope = {
        format: BACKUP_FORMAT,
        schema_version: BACKUP_SCHEMA_VERSION,
        created_at: createdAt,
        created_by: actor ? { id: actor.id, name: actor.name, role: actor.role } : null,
        label,
        encrypted: false,
        checksum_sha256: checksum,
        counts
      };

      if (password && String(password).trim().length > 0) {
        if (String(password).trim().length < 8) {
          return { ok: false, error: 'Backup encryption password must be at least 8 characters.' };
        }
        const salt = new Uint8Array(16);
        const iv = new Uint8Array(12);
        crypto.getRandomValues(salt);
        crypto.getRandomValues(iv);
        const aesKey = await deriveAesKey(password, salt);
        const cipherBuf = await crypto.subtle.encrypt(
          { name: 'AES-GCM', iv },
          aesKey,
          new TextEncoder().encode(serializedPayload)
        );
        envelope.encrypted = true;
        envelope.kdf = { alg: 'PBKDF2-SHA256', iterations: ENC_ITERATIONS, salt_b64: bytesToBase64(salt) };
        envelope.cipher = { alg: 'AES-256-GCM', iv_b64: bytesToBase64(iv) };
        envelope.encrypted_payload = bytesToBase64(new Uint8Array(cipherBuf));
      } else {
        envelope.payload = cleanPayload;
      }

      this.recordHistory({
        id: `bak_${Date.now()}`,
        type: 'BACKUP_CREATED',
        label,
        encrypted: envelope.encrypted,
        checksum_sha256: checksum.slice(0, 16),
        counts,
        actor_id: actor ? actor.id : 'system',
        timestamp: createdAt
      });

      return { ok: true, backup: envelope, json: JSON.stringify(envelope, null, 2) };
    }

    /**
     * Validate and preview a backup file WITHOUT mutating any live POS data.
     */
    static async inspectAndValidate(rawJsonOrObj, { password = '', currentDump = null } = {}) {
      let envelope = rawJsonOrObj;
      if (typeof rawJsonOrObj === 'string') {
        const sanitizer = root.POS_SECURITY && root.POS_SECURITY.SanitizerService;
        if (sanitizer) {
          const check = sanitizer.validateImportJson(rawJsonOrObj);
          if (!check.valid) return { ok: false, error: check.error };
          envelope = check.data;
        } else {
          try { envelope = JSON.parse(rawJsonOrObj); } catch (_) {
            return { ok: false, error: 'Invalid JSON backup file.' };
          }
        }
      }

      if (!envelope || typeof envelope !== 'object') {
        return { ok: false, error: 'Backup must be a valid JSON object.' };
      }

      // Support backward-compatible legacy unversioned dumps while strongly validating new PRINTPRO_BACKUP envelopes
      let payload = null;
      let integrityVerified = false;
      const isVersioned = envelope.format === BACKUP_FORMAT;

      if (isVersioned) {
        if (envelope.encrypted) {
          if (!password) {
            return { ok: false, requiresPassword: true, error: 'This backup is encrypted. Please provide the backup password.' };
          }
          try {
            const salt = base64ToBytes(envelope.kdf.salt_b64);
            const iv = base64ToBytes(envelope.cipher.iv_b64);
            const cipherBytes = base64ToBytes(envelope.encrypted_payload);
            const aesKey = await deriveAesKey(password, salt);
            const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, aesKey, cipherBytes);
            const plainText = new TextDecoder().decode(plainBuf);
            const computed = await sha256Hex(plainText);
            if (envelope.checksum_sha256 && computed !== envelope.checksum_sha256) {
              return { ok: false, error: 'Backup integrity checksum mismatch. File may be corrupted or tampered.' };
            }
            payload = JSON.parse(plainText);
            integrityVerified = true;
          } catch (_) {
            return { ok: false, error: 'Decryption failed: incorrect password or corrupted encrypted backup.' };
          }
        } else {
          if (!envelope.payload || typeof envelope.payload !== 'object') {
            return { ok: false, error: 'Versioned backup is missing payload object.' };
          }
          const serialized = JSON.stringify(envelope.payload);
          const computed = await sha256Hex(serialized);
          if (envelope.checksum_sha256 && computed !== envelope.checksum_sha256) {
            return { ok: false, error: 'Backup SHA-256 integrity checksum mismatch. Refusing to restore.' };
          }
          payload = envelope.payload;
          integrityVerified = true;
        }
      } else {
        // Legacy format validation
        const knownKeys = ['products', 'categories', 'materials', 'invoices', 'payments', 'users', 'settings'];
        if (!knownKeys.some(k => k in envelope)) {
          return { ok: false, error: 'Unrecognized backup format: missing POS tables.' };
        }
        payload = envelope;
        integrityVerified = false;
      }

      // Validate array types
      const arrayKeys = ['users', 'categories', 'materials', 'products', 'invoices', 'payments', 'movements', 'adjustments', 'customers', 'shifts', 'coupons', 'quotations', 'expenses', 'refunds'];
      for (const k of arrayKeys) {
        if (k in payload && payload[k] !== null && !Array.isArray(payload[k])) {
          return { ok: false, error: `Corrupt backup: "${k}" must be an array.` };
        }
      }

      // Detect duplicate invoice/product IDs within backup AND overlap with current live store
      const duplicateIds = [];
      const seenInv = new Set();
      for (const inv of (payload.invoices || [])) {
        if (!inv || !inv.id) continue;
        if (seenInv.has(inv.id)) duplicateIds.push(inv.id);
        seenInv.add(inv.id);
      }
      let overlappingInvoices = 0;
      if (currentDump && Array.isArray(currentDump.invoices)) {
        const liveIds = new Set(currentDump.invoices.map(i => i && i.id));
        for (const id of seenInv) {
          if (liveIds.has(id)) overlappingInvoices += 1;
        }
      }

      return {
        ok: true,
        isVersioned,
        schemaVersion: envelope.schema_version || 1,
        createdAt: envelope.created_at || envelope.exported_at || null,
        encrypted: Boolean(envelope.encrypted),
        integrityVerified,
        counts: computeCounts(payload),
        duplicateInvoiceIds: duplicateIds,
        overlappingInvoices,
        payload
      };
    }

    /**
     * Restore a validated backup with:
     * - Administrator / Super Admin authorization check
     * - Explicit confirmation requirement (`confirmed === true`)
     * - Automatic pre-restore snapshot saved to `printpro_pre_restore_snapshot`
     * - Atomic batch write with automatic rollback on failure
     */
    static async restoreBackup(rawJsonOrObj, { password = '', actor = null, confirmed = false, currentDump = null, storageKeyMap = null } = {}) {
      const perms = root.POS_SECURITY && root.POS_SECURITY.PermissionService;
      if (!actor || (perms && !perms.hasPermission(actor, 'BACKUP_RESTORE'))) {
        return { ok: false, code: 'UNAUTHORIZED', error: 'Administrator or Super Admin permission is required to restore backups.' };
      }
      if (confirmed !== true) {
        return { ok: false, code: 'CONFIRMATION_REQUIRED', error: 'Explicit confirmation is required before overwriting POS records.' };
      }

      const validation = await this.inspectAndValidate(rawJsonOrObj, { password, currentDump });
      if (!validation.ok) return validation;
      if (validation.duplicateInvoiceIds.length > 0) {
        return {
          ok: false,
          code: 'DUPLICATE_RECORDS',
          error: `Backup contains duplicate invoice IDs (${validation.duplicateInvoiceIds.slice(0, 5).join(', ')}). Restoration aborted.`
        };
      }

      // Create automatic pre-restore snapshot before touching live data
      let preRestoreBackup = null;
      if (currentDump) {
        const snapRes = await this.createBackup(currentDump, {
          actor,
          label: 'Auto Pre-Restore Snapshot'
        });
        if (snapRes.ok) {
          preRestoreBackup = snapRes.backup;
          try {
            if (typeof sessionStorage !== 'undefined') {
              sessionStorage.setItem('printpro_pre_restore_snapshot', snapRes.json);
            }
          } catch (_) {}
        }
      }

      const payload = validation.payload;
      const keyMap = storageKeyMap || {
        users: 'printpro_users',
        categories: 'printpro_categories',
        materials: 'printpro_materials',
        products: 'printpro_products',
        invoices: 'printpro_invoices',
        payments: 'printpro_payments',
        movements: 'printpro_movements',
        adjustments: 'printpro_adjustments',
        settings: 'printpro_settings',
        customers: 'printpro_customers',
        shifts: 'printpro_shifts',
        coupons: 'printpro_coupons',
        held_carts: 'printpro_held_carts',
        quotations: 'printpro_quotations',
        expenses: 'printpro_expenses',
        refunds: 'printpro_refunds'
      };

      // Guarantee at least one active Super Admin survives restoration
      if (Array.isArray(payload.users)) {
        const hasActiveSA = payload.users.some(u => u && u.active && u.role === 'SUPER_ADMIN');
        if (!hasActiveSA && currentDump && Array.isArray(currentDump.users)) {
          const liveSA = currentDump.users.find(u => u && u.active && u.role === 'SUPER_ADMIN');
          if (liveSA) payload.users = [liveSA, ...payload.users];
        }
      }

      const entries = [];
      for (const [prop, storageKey] of Object.entries(keyMap)) {
        if (payload[prop] !== undefined && payload[prop] !== null) {
          entries.push({ key: storageKey, value: payload[prop] });
        }
      }

      const storageEngine = root.POS_SECURITY && root.POS_SECURITY.StorageEngine;
      if (!storageEngine) {
        return { ok: false, code: 'STORAGE_ENGINE_MISSING', error: 'StorageEngine is unavailable.' };
      }

      const writeRes = await storageEngine.writeAtomicAsync(entries);
      if (!writeRes.ok) {
        return {
          ok: false,
          code: writeRes.code || 'RESTORE_FAILED',
          rolledBack: true,
          error: `Restore failed and rolled back cleanly: ${writeRes.error}`
        };
      }

      this.recordHistory({
        id: `rst_${Date.now()}`,
        type: 'BACKUP_RESTORED',
        encrypted: validation.encrypted,
        integrityVerified: validation.integrityVerified,
        counts: validation.counts,
        actor_id: actor.id,
        timestamp: new Date().toISOString()
      });

      const audit = root.POS_SECURITY && root.POS_SECURITY.AuditLogService;
      if (audit) {
        audit.record({
          action: 'BACKUP_RESTORED',
          entityType: 'DATABASE',
          updatedValues: validation.counts,
          reason: `Restored backup (${validation.integrityVerified ? 'checksum verified' : 'legacy format'})`,
          actor,
          result: 'SUCCESS'
        });
      }

      return {
        ok: true,
        restoredCounts: validation.counts,
        preRestoreSnapshotCreated: Boolean(preRestoreBackup)
      };
    }
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.BackupService = BackupService;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BackupService };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
