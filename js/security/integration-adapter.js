/**
 * Cambodia Print & Frame Pro POS — Secure Integration Adapter & Offline Sync Queue
 *
 * Security controls implemented:
 * - Zero hardcoded integration tokens or fallback secrets in frontend code.
 * - Never sends authentication tokens in URL query parameters (uses POST body / headers only).
 * - Never stores private credentials (Telegram Bot Token, Cloud Sync Token) in browser localStorage
 *   when backend mode is active; routes notifications through authenticated backend endpoints.
 * - Request timeouts (AbortController), bounded exponential retries, and event_id deduplication.
 * - Minimizes customer PII sent in outbound notifications.
 * - Durable offline SyncQueueService with unique operation IDs, Pending/Synced/Failed/Conflict states,
 *   and strict rule: offline operations NEVER silently override authoritative server records.
 */
(function (root) {
  'use strict';

  const SYNC_QUEUE_KEY = 'printpro_sync_queue';
  const SENT_EVENTS_KEY = 'printpro_sent_notifications';
  const DEFAULT_TIMEOUT_MS = 10000;
  const MAX_RETRIES = 3;

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function getMoney() {
    return (root.POS_SECURITY && root.POS_SECURITY.MoneyService) || null;
  }

  function getSanitizer() {
    return (root.POS_SECURITY && root.POS_SECURITY.SanitizerService) || null;
  }

  class IntegrationAdapter {
    static async fetchWithTimeout(url, options = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
      const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
      try {
        const resp = await fetch(url, {
          ...options,
          signal: controller ? controller.signal : undefined
        });
        return resp;
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    static async fetchWithRetry(url, options = {}, { timeoutMs = DEFAULT_TIMEOUT_MS, maxRetries = MAX_RETRIES } = {}) {
      let lastErr = null;
      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          const resp = await this.fetchWithTimeout(url, options, timeoutMs);
          if (resp.status >= 500 && attempt < maxRetries - 1) {
            await sleep(Math.min(4000, 400 * Math.pow(2, attempt)));
            continue;
          }
          return resp;
        } catch (err) {
          lastErr = err;
          if (attempt < maxRetries - 1) {
            await sleep(Math.min(4000, 400 * Math.pow(2, attempt)));
          }
        }
      }
      throw lastErr || new Error('Network request failed after retries.');
    }

    static _hasDeliveredEvent(eventId) {
      if (!eventId || typeof sessionStorage === 'undefined') return false;
      try {
        const list = JSON.parse(sessionStorage.getItem(SENT_EVENTS_KEY) || '[]');
        return Array.isArray(list) && list.includes(eventId);
      } catch (_) {
        return false;
      }
    }

    static _markDeliveredEvent(eventId) {
      if (!eventId || typeof sessionStorage === 'undefined') return;
      try {
        const list = JSON.parse(sessionStorage.getItem(SENT_EVENTS_KEY) || '[]');
        const safe = Array.isArray(list) ? list : [];
        if (!safe.includes(eventId)) safe.unshift(eventId);
        sessionStorage.setItem(SENT_EVENTS_KEY, JSON.stringify(safe.slice(0, 200)));
      } catch (_) {}
    }

    /**
     * Build PII-minimized summary text for external notifications
     */
    static buildSafeNotificationPayload(eventType, data = {}) {
      const sanitizer = getSanitizer();
      return {
        event_id: data.eventId || (getMoney() ? getMoney().generateId('evt') : `evt_${Date.now()}`),
        event_type: String(eventType || 'POS_EVENT'),
        invoice_id: data.invoiceId || null,
        total_usd: typeof data.totalUsd === 'number' ? Number(data.totalUsd.toFixed(2)) : null,
        payment_method: data.paymentMethod || null,
        customer_masked_phone: sanitizer ? sanitizer.maskPhone(data.customerPhone) : '',
        message_html: data.messageHtml || ''
      };
    }

    /**
     * Dispatch notification via authenticated Backend API (preferred) or configured Apps Script proxy
     * using server-side stored credentials (NEVER embeds private tokens in frontend JS or URL query strings).
     */
    static async sendNotification({ backendBaseUrl = '', gasUrl = '', syncToken = '', eventType, data = {} }) {
      const payload = this.buildSafeNotificationPayload(eventType, data);
      if (this._hasDeliveredEvent(payload.event_id)) {
        return { ok: true, deduplicated: true, message: 'Notification already delivered.' };
      }

      // 1. Preferred: Authenticated Backend API (credentials live exclusively in backend .env)
      if (backendBaseUrl) {
        try {
          const resp = await this.fetchWithRetry(`${backendBaseUrl.replace(/\/$/, '')}/api/v1/integrations/notify/`, {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!resp.ok) {
            return { ok: false, code: `HTTP_${resp.status}`, message: 'Backend notification service rejected request.' };
          }
          this._markDeliveredEvent(payload.event_id);
          return { ok: true, channel: 'BACKEND' };
        } catch (err) {
          return { ok: false, code: 'BACKEND_UNAVAILABLE', message: 'Notification backend is temporarily unreachable.' };
        }
      }

      // 2. Fallback: Hardened Google Apps Script Bridge (server-side TELEGRAM_BOT_TOKEN in PropertiesService)
      if (gasUrl && syncToken) {
        try {
          const resp = await this.fetchWithRetry(gasUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            redirect: 'follow',
            body: JSON.stringify({
              action: 'sendTelegram',
              token: syncToken,
              payload: {
                event_id: payload.event_id,
                text: payload.message_html
              }
            })
          });
          const text = await resp.text();
          let parsed = null;
          try { parsed = JSON.parse(text); } catch (_) {}
          if (parsed && (parsed.ok === true || parsed.success === true)) {
            this._markDeliveredEvent(payload.event_id);
            return { ok: true, channel: 'GAS_PROXY' };
          }
          return { ok: false, code: 'GAS_ERROR', message: (parsed && (parsed.message || parsed.description)) || 'Sync proxy rejected notification.' };
        } catch (_) {
          return { ok: false, code: 'GAS_UNAVAILABLE', message: 'Google Apps Script proxy unreachable.' };
        }
      }

      // 3. Disabled cleanly when no secure server-side integration is configured
      return {
        ok: false,
        disabled: true,
        code: 'INTEGRATION_NOT_CONFIGURED',
        message: 'External notifications require backend or server-side proxy configuration.'
      };
    }

    /**
     * Ping Google Apps Script securely via POST body (NO auth token in URL query string!)
     */
    static async pingGasSecure(gasUrl, syncToken) {
      if (!gasUrl) return { success: false, message: 'Google Apps Script URL is not configured.' };
      if (!syncToken || String(syncToken).trim().length < 16) {
        return { success: false, message: 'A configured Sync Security Token (min 16 chars) is required.' };
      }
      try {
        const resp = await this.fetchWithTimeout(gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          redirect: 'follow',
          body: JSON.stringify({ action: 'ping', token: String(syncToken).trim() })
        });
        const text = await resp.text();
        let data = null;
        try { data = JSON.parse(text); } catch (_) {}
        if (!data) {
          return { success: false, message: 'Invalid response from sync bridge.' };
        }
        return { success: data.status === 'ok' || data.success === true, authenticated: Boolean(data.authenticated), data };
      } catch (_) {
        return { success: false, message: 'Sync bridge connection timed out or failed.' };
      }
    }
  }

  /**
   * Offline-First Durable Synchronization Queue
   * Guarantees idempotent operation IDs, retry tracking, conflict detection, and clear UI status.
   */
  class SyncQueueService {
    static loadQueue() {
      try {
        if (typeof localStorage === 'undefined') return [];
        const raw = localStorage.getItem(SYNC_QUEUE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    }

    static saveQueue(queue) {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue.slice(0, 1000)));
        }
        return true;
      } catch (_) {
        return false;
      }
    }

    static enqueue({ type, entityId, payload, idempotencyKey = null, baseVersion = null }) {
      const queue = this.loadQueue();
      const opKey = idempotencyKey || `${type}:${entityId}`;
      const existing = queue.find(op => op.idempotency_key === opKey && op.status !== 'FAILED');
      if (existing) {
        return { ok: true, deduplicated: true, operation: existing };
      }
      const op = {
        operation_id: getMoney() ? getMoney().generateId('op') : `op_${Date.now()}`,
        idempotency_key: opKey,
        type,
        entity_id: entityId,
        base_version: baseVersion,
        payload,
        status: 'PENDING',
        retries: 0,
        last_error: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      queue.push(op);
      this.saveQueue(queue);
      return { ok: true, deduplicated: false, operation: op };
    }

    static getSummary() {
      const queue = this.loadQueue();
      return {
        total: queue.length,
        pending: queue.filter(q => q.status === 'PENDING').length,
        synced: queue.filter(q => q.status === 'SYNCED').length,
        failed: queue.filter(q => q.status === 'FAILED').length,
        conflict: queue.filter(q => q.status === 'CONFLICT').length
      };
    }

    /**
     * Process pending offline operations against a provided transport handler:
     *   handler(operation) -> { ok: boolean, conflict?: boolean, serverRecord?: object, error?: string }
     * Never silently overrides authoritative server records on conflict (marks status = 'CONFLICT').
     */
    static async processQueue(handler) {
      if (typeof handler !== 'function') {
        return { ok: false, error: 'Sync transport handler is required.' };
      }
      const queue = this.loadQueue();
      let synced = 0;
      let failed = 0;
      let conflicts = 0;

      for (const op of queue) {
        if (op.status !== 'PENDING') continue;
        try {
          const res = await handler(op);
          op.updated_at = new Date().toISOString();
          if (res && res.conflict) {
            op.status = 'CONFLICT';
            op.last_error = res.error || 'Authoritative server record was modified; manual review required.';
            op.server_snapshot = res.serverRecord || null;
            conflicts += 1;
          } else if (res && res.ok) {
            op.status = 'SYNCED';
            op.last_error = null;
            synced += 1;
          } else {
            op.retries += 1;
            op.last_error = (res && res.error) || 'Sync delivery failed.';
            if (op.retries >= MAX_RETRIES) {
              op.status = 'FAILED';
              failed += 1;
            }
          }
        } catch (err) {
          op.retries += 1;
          op.updated_at = new Date().toISOString();
          op.last_error = String(err && err.message ? err.message : 'Network error');
          if (op.retries >= MAX_RETRIES) {
            op.status = 'FAILED';
            failed += 1;
          }
        }
      }

      this.saveQueue(queue);
      return { ok: true, synced, failed, conflicts, summary: this.getSummary() };
    }
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.IntegrationAdapter = IntegrationAdapter;
  root.POS_SECURITY.SyncQueueService = SyncQueueService;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { IntegrationAdapter, SyncQueueService };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
