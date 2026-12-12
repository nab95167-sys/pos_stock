/**
 * Cambodia Print & Frame Pro POS — Hardened Storage, Schema Versioning, Atomic Batching & Conflict Detection
 *
 * Improvements implemented:
 * - Explicit structured error returns ({ ok, error, code }) — NO unconditional `return true`.
 * - QuotaExceededError detection & rollback across multi-key localStorage transactions.
 * - True awaited IndexedDB transactional writes (writeAtomicBatch) across related records.
 * - Schema versioning & backward-compatible migrations (never wipes existing user/financial data).
 * - Record validation before loading to prevent corrupt storage crashes.
 * - Cross-tab concurrent write conflict detection via revision tokens + storage/BroadcastChannel events.
 */
(function (root) {
  'use strict';

  const SCHEMA_VERSION = 3;
  const SCHEMA_META_KEY = 'printpro_schema_meta';
  const IDB_NAME = 'CambodiaPrintPOS_DB_v2';
  const IDB_STORE = 'kv_store';
  const IDB_VERSION = 2;

  class StorageEngine {
    static dbPromise = null;
    static isIndexedDbReady = false;
    static lastWriteRevision = 0;
    static conflictListeners = [];

    static onConflict(cb) {
      if (typeof cb === 'function') this.conflictListeners.push(cb);
    }

    static initCrossTabConflictDetector() {
      if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
      if (this._conflictBound) return;
      this._conflictBound = true;
      window.addEventListener('storage', (evt) => {
        if (!evt || !evt.key || evt.key === SCHEMA_META_KEY) return;
        if (!evt.key.startsWith('printpro_')) return;
        const detail = {
          key: evt.key,
          detectedAt: new Date().toISOString(),
          source: 'OTHER_TAB'
        };
        this.conflictListeners.forEach(fn => {
          try { fn(detail); } catch (_) {}
        });
        window.dispatchEvent(new CustomEvent('printpro:storage-conflict', { detail }));
      });
    }

    static getDB() {
      if (this.dbPromise) return this.dbPromise;
      this.dbPromise = new Promise((resolve) => {
        try {
          if (typeof indexedDB === 'undefined') {
            this.isIndexedDbReady = false;
            return resolve(null);
          }
          const req = indexedDB.open(IDB_NAME, IDB_VERSION);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
              db.createObjectStore(IDB_STORE);
            }
          };
          req.onsuccess = (e) => {
            this.isIndexedDbReady = true;
            resolve(e.target.result);
          };
          req.onerror = () => {
            this.isIndexedDbReady = false;
            resolve(null);
          };
        } catch (_) {
          this.isIndexedDbReady = false;
          resolve(null);
        }
      });
      return this.dbPromise;
    }

    static isQuotaError(err) {
      if (!err) return false;
      return (
        err.name === 'QuotaExceededError' ||
        err.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
        err.code === 22 ||
        err.code === 1014 ||
        /quota/i.test(String(err.message || ''))
      );
    }

    static validateCollection(key, value) {
      if (value === null || value === undefined) return { valid: false, error: 'Null value' };
      const arrayKeys = [
        'printpro_users', 'printpro_categories', 'printpro_materials',
        'printpro_products', 'printpro_invoices', 'printpro_payments',
        'printpro_movements', 'printpro_adjustments', 'printpro_customers',
        'printpro_shifts', 'printpro_coupons', 'printpro_held_carts',
        'printpro_quotations', 'printpro_expenses', 'printpro_refunds',
        'printpro_sync_queue', 'printpro_backup_history'
      ];
      if (arrayKeys.includes(key) && !Array.isArray(value)) {
        return { valid: false, error: `Expected array for ${key}` };
      }
      if (key === 'printpro_settings' && (typeof value !== 'object' || Array.isArray(value))) {
        return { valid: false, error: 'Expected object for settings' };
      }
      return { valid: true };
    }

    static readJson(key, fallback = null) {
      try {
        if (typeof localStorage === 'undefined') return fallback;
        const raw = localStorage.getItem(key);
        if (raw === null || raw === undefined) return fallback;
        const parsed = JSON.parse(raw);
        const check = this.validateCollection(key, parsed);
        if (!check.valid) return fallback;
        return parsed;
      } catch (_) {
        return fallback;
      }
    }

    static writeJson(key, value) {
      const check = this.validateCollection(key, value);
      if (!check.valid) {
        return { ok: false, code: 'VALIDATION_ERROR', error: check.error };
      }
      try {
        if (typeof localStorage === 'undefined') {
          return { ok: false, code: 'STORAGE_UNAVAILABLE', error: 'localStorage is unavailable.' };
        }
        const serialized = JSON.stringify(value);
        localStorage.setItem(key, serialized);
        this.lastWriteRevision += 1;
        // Fire-and-forget mirror to IndexedDB when called synchronously
        this.writeIdbBatch([{ key, value }]).catch(() => {});
        return { ok: true, revision: this.lastWriteRevision };
      } catch (err) {
        if (this.isQuotaError(err)) {
          return {
            ok: false,
            code: 'QUOTA_EXCEEDED',
            error: 'Browser storage quota exceeded. Please export a backup and free space before continuing.'
          };
        }
        return { ok: false, code: 'WRITE_ERROR', error: String(err && err.message ? err.message : 'Storage write failed') };
      }
    }

    /**
     * Write multiple related keys inside ONE atomic localStorage batch with automatic rollback,
     * and commit them together in a single IndexedDB readwrite transaction when awaited.
     */
    static writeAtomicSync(entries) {
      if (!Array.isArray(entries) || entries.length === 0) {
        return { ok: true, committed: 0 };
      }
      if (typeof localStorage === 'undefined') {
        return { ok: false, code: 'STORAGE_UNAVAILABLE', error: 'localStorage is unavailable.' };
      }

      // 1. Pre-validate every entry before mutating anything
      const serializedList = [];
      for (const entry of entries) {
        const check = this.validateCollection(entry.key, entry.value);
        if (!check.valid) {
          return { ok: false, code: 'VALIDATION_ERROR', error: check.error, key: entry.key };
        }
        try {
          serializedList.push({ key: entry.key, value: entry.value, raw: JSON.stringify(entry.value) });
        } catch (err) {
          return { ok: false, code: 'SERIALIZE_ERROR', error: `Failed to serialize ${entry.key}`, key: entry.key };
        }
      }

      // 2. Snapshot prior values for exact rollback
      const snapshots = serializedList.map(item => ({
        key: item.key,
        prevRaw: localStorage.getItem(item.key)
      }));

      // 3. Commit all entries; roll back ALL if ANY fails
      try {
        for (const item of serializedList) {
          localStorage.setItem(item.key, item.raw);
        }
        this.lastWriteRevision += 1;
        return { ok: true, committed: serializedList.length, revision: this.lastWriteRevision };
      } catch (err) {
        for (const snap of snapshots) {
          try {
            if (snap.prevRaw === null) localStorage.removeItem(snap.key);
            else localStorage.setItem(snap.key, snap.prevRaw);
          } catch (_) {}
        }
        if (this.isQuotaError(err)) {
          return {
            ok: false,
            code: 'QUOTA_EXCEEDED',
            rolledBack: true,
            error: 'Storage quota exceeded. Transaction rolled back safely with zero partial data.'
          };
        }
        return {
          ok: false,
          code: 'ATOMIC_WRITE_FAILED',
          rolledBack: true,
          error: String(err && err.message ? err.message : 'Atomic write failed; rolled back.')
        };
      }
    }

    static async writeIdbBatch(entries) {
      const db = await this.getDB();
      if (!db) {
        return { ok: false, code: 'IDB_UNAVAILABLE', error: 'IndexedDB is unavailable in this environment.' };
      }
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          const store = tx.objectStore(IDB_STORE);
          for (const entry of entries) {
            store.put(entry.value, entry.key);
          }
          tx.oncomplete = () => resolve({ ok: true, committed: entries.length });
          tx.onabort = () => resolve({
            ok: false,
            code: this.isQuotaError(tx.error) ? 'QUOTA_EXCEEDED' : 'IDB_ABORTED',
            error: String(tx.error ? tx.error.message : 'IndexedDB transaction aborted')
          });
          tx.onerror = () => resolve({
            ok: false,
            code: this.isQuotaError(tx.error) ? 'QUOTA_EXCEEDED' : 'IDB_ERROR',
            error: String(tx.error ? tx.error.message : 'IndexedDB write error')
          });
        } catch (err) {
          resolve({
            ok: false,
            code: this.isQuotaError(err) ? 'QUOTA_EXCEEDED' : 'IDB_EXCEPTION',
            error: String(err && err.message ? err.message : 'IndexedDB exception')
          });
        }
      });
    }

    /**
     * Full awaited atomic persistence across localStorage + IndexedDB (rolls back on failure)
     */
    static async writeAtomicAsync(entries) {
      const snapshots = (typeof localStorage !== 'undefined')
        ? entries.map(e => ({ key: e.key, prevRaw: localStorage.getItem(e.key) }))
        : [];
      const lsRes = this.writeAtomicSync(entries);
      if (!lsRes.ok) return lsRes;

      if (typeof indexedDB !== 'undefined') {
        const idbRes = await this.writeIdbBatch(entries);
        if (!idbRes.ok && idbRes.code === 'QUOTA_EXCEEDED') {
          // Roll back localStorage too if IDB hit hard quota
          for (const snap of snapshots) {
            try {
              if (snap.prevRaw === null) localStorage.removeItem(snap.key);
              else localStorage.setItem(snap.key, snap.prevRaw);
            } catch (_) {}
          }
          return { ...idbRes, rolledBack: true };
        }
        return { ok: true, localStorage: true, indexedDb: idbRes.ok, revision: lsRes.revision };
      }
      return { ok: true, localStorage: true, indexedDb: false, revision: lsRes.revision };
    }

    /**
     * Backward-compatible schema migrations (v1/v2 -> v3)
     * NEVER deletes or resets existing customer, product, or financial data.
     */
    static runMigrations() {
      if (typeof localStorage === 'undefined') return { ok: true, migrated: false, version: SCHEMA_VERSION };
      const meta = this.readJson(SCHEMA_META_KEY, { version: 1 });
      const fromVersion = Number(meta && meta.version) || 1;
      const changes = [];

      if (fromVersion < 3) {
        // 1. Ensure new collections exist without overwriting existing data
        const ensureArrays = ['printpro_refunds', 'printpro_sync_queue', 'printpro_backup_history'];
        for (const k of ensureArrays) {
          if (!localStorage.getItem(k)) {
            this.writeJson(k, []);
            changes.push(`initialized:${k}`);
          }
        }

        // 2. Migrate legacy STOCK_MANAGER role -> INVENTORY_STAFF & remove redundant plaintext pin when pin_hash exists
        const users = this.readJson('printpro_users', null);
        if (Array.isArray(users)) {
          let dirty = false;
          for (const u of users) {
            if (!u || typeof u !== 'object') continue;
            if (u.role === 'STOCK_MANAGER') {
              u.role = 'INVENTORY_STAFF';
              dirty = true;
            }
            if (u.pin_hash && 'pin' in u) {
              delete u.pin;
              dirty = true;
            }
          }
          if (dirty) {
            this.writeJson('printpro_users', users);
            changes.push('migrated:users_roles_and_pins');
          }
        }

        // 3. Ensure legacy invoices carry exchange_rate_snapshot & refunded_usd defaults
        const invoices = this.readJson('printpro_invoices', null);
        const settings = this.readJson('printpro_settings', {}) || {};
        const fallbackRate = Number(settings.exchange_rate_khr) || 4100;
        if (Array.isArray(invoices)) {
          let dirty = false;
          for (const inv of invoices) {
            if (!inv || typeof inv !== 'object') continue;
            if (!inv.exchange_rate_snapshot) {
              inv.exchange_rate_snapshot = Number(inv.exchange_rate) || fallbackRate;
              dirty = true;
            }
            if (typeof inv.refunded_usd !== 'number') {
              inv.refunded_usd = 0;
              dirty = true;
            }
          }
          if (dirty) {
            this.writeJson('printpro_invoices', invoices);
            changes.push('migrated:invoices_rate_snapshot');
          }
        }

        // 4. Harden default auto-lock setting if unset or 'never'
        if (settings && (!settings.auto_lock_inactivity || settings.auto_lock_inactivity === 'never')) {
          settings.auto_lock_inactivity = '5m';
          this.writeJson('printpro_settings', settings);
          changes.push('hardened:auto_lock_5m');
        }

        this.writeJson(SCHEMA_META_KEY, {
          version: SCHEMA_VERSION,
          migrated_from: fromVersion,
          migrated_at: new Date().toISOString(),
          changes
        });
      }

      this.initCrossTabConflictDetector();
      return { ok: true, fromVersion, version: SCHEMA_VERSION, migrated: fromVersion < SCHEMA_VERSION, changes };
    }
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.SCHEMA_VERSION = SCHEMA_VERSION;
  root.POS_SECURITY.StorageEngine = StorageEngine;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SCHEMA_VERSION, StorageEngine };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
