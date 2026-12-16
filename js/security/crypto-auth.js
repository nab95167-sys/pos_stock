/**
 * Cambodia Print & Frame Pro POS — Cryptographic Authentication, Brute-Force & Session Service
 *
 * Security controls implemented:
 * - Web Crypto PBKDF2-SHA256 (120,000 iterations) with unique 16-byte random salt per credential.
 * - Zero plaintext PIN/password fallback (fails closed if Web Crypto is unavailable).
 * - Safe backward-compatible legacy SHA-256 verification with automatic PBKDF2 migration on login.
 * - Progressive retry delays + temporary lockout for BOTH primary login and Manager Step-Up Auth.
 * - Session expiration (absolute + idle), random session nonce, and complete state wipe on logout.
 *
 * Architectural limitation documented:
 * Browser-only authentication protects casual counter misuse and supports offline-first operation,
 * but cannot replace server-side Argon2id + HttpOnly session cookies when operating against a
 * central multi-terminal database. Use the Django DRF backend (backend/) for authoritative auth.
 */
(function (root) {
  'use strict';

  const PBKDF2_PREFIX = 'pbkdf2_sha256';
  const PBKDF2_ITERATIONS = 120000;
  const PBKDF2_SALT_BYTES = 16;
  const PBKDF2_KEY_BITS = 256;

  function bytesToBase64(bytes) {
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(bytes).toString('base64');
    }
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  }

  function base64ToBytes(b64) {
    if (typeof Buffer !== 'undefined') {
      return new Uint8Array(Buffer.from(b64, 'base64'));
    }
    const binary = atob(b64);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  }

  function constantTimeEqual(a, b) {
    if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array)) return false;
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      diff |= (a[i] ^ b[i]);
    }
    return diff === 0;
  }

  function getSubtleCrypto() {
    if (typeof crypto !== 'undefined' && crypto.subtle) return crypto.subtle;
    return null;
  }

  class CryptoAuthService {
    static isPbkdf2Hash(stored) {
      return typeof stored === 'string' && stored.startsWith(`${PBKDF2_PREFIX}$`);
    }

    static isLegacySha256Hash(stored) {
      return typeof stored === 'string' && /^[0-9a-f]{64}$/i.test(stored.trim());
    }

    /**
     * Hash a PIN or password using PBKDF2-SHA256 with a unique 16-byte random salt.
     * Fails closed if Web Crypto is unavailable (NEVER stores plaintext or fallback_*).
     */
    static async hashSecret(secret, iterations = PBKDF2_ITERATIONS) {
      const clean = String(secret || '').trim();
      if (!clean || clean.length < 4) {
        throw new Error('Credential must be at least 4 characters.');
      }
      const subtle = getSubtleCrypto();
      if (!subtle || typeof crypto.getRandomValues !== 'function') {
        throw new Error('Secure Web Crypto API (HTTPS or localhost) is required for authentication.');
      }
      const salt = new Uint8Array(PBKDF2_SALT_BYTES);
      crypto.getRandomValues(salt);

      const enc = new TextEncoder();
      const keyMaterial = await subtle.importKey(
        'raw',
        enc.encode(clean),
        { name: 'PBKDF2' },
        false,
        ['deriveBits']
      );
      const derivedBits = await subtle.deriveBits(
        {
          name: 'PBKDF2',
          salt,
          iterations,
          hash: 'SHA-256'
        },
        keyMaterial,
        PBKDF2_KEY_BITS
      );
      const derivedBytes = new Uint8Array(derivedBits);
      return `${PBKDF2_PREFIX}$${iterations}$${bytesToBase64(salt)}$${bytesToBase64(derivedBytes)}`;
    }

    /**
     * Verify a credential against a PBKDF2 hash or (for safe migration only) a legacy SHA-256 hash.
     * Explicitly REJECTS plaintext PINs and legacy fallback_* strings.
     * Returns { valid: boolean, needsMigration: boolean }
     */
    static async verifySecret(entered, storedHash) {
      const clean = String(entered || '').trim();
      const stored = String(storedHash || '').trim();
      if (!clean || !stored) return { valid: false, needsMigration: false };

      // Explicitly reject insecure plaintext or fallback_* credentials
      if (stored.startsWith('fallback_')) {
        return { valid: false, needsMigration: false, rejectedInsecure: true };
      }

      const subtle = getSubtleCrypto();
      if (!subtle) {
        throw new Error('Secure Web Crypto API is unavailable.');
      }

      // 1. Modern PBKDF2-SHA256 format
      if (this.isPbkdf2Hash(stored)) {
        const parts = stored.split('$');
        if (parts.length !== 4) return { valid: false, needsMigration: false };
        const iterations = parseInt(parts[1], 10);
        if (!Number.isFinite(iterations) || iterations < 50000) {
          return { valid: false, needsMigration: false };
        }
        const salt = base64ToBytes(parts[2]);
        const expected = base64ToBytes(parts[3]);
        const enc = new TextEncoder();
        const keyMaterial = await subtle.importKey(
          'raw',
          enc.encode(clean),
          { name: 'PBKDF2' },
          false,
          ['deriveBits']
        );
        const derivedBits = await subtle.deriveBits(
          { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
          keyMaterial,
          expected.length * 8
        );
        const valid = constantTimeEqual(new Uint8Array(derivedBits), expected);
        return { valid, needsMigration: valid && iterations < PBKDF2_ITERATIONS };
      }

      // 2. Legacy salted SHA-256 (verify ONLY to trigger immediate upgrade to PBKDF2)
      if (this.isLegacySha256Hash(stored)) {
        const enc = new TextEncoder();
        const digestBuf = await subtle.digest('SHA-256', enc.encode(`printpro_salt_${clean}`));
        const computedBytes = new Uint8Array(digestBuf);
        const expectedBytes = new Uint8Array(32);
        for (let i = 0; i < 32; i++) {
          expectedBytes[i] = parseInt(stored.substr(i * 2, 2), 16);
        }
        const valid = constantTimeEqual(computedBytes, expectedBytes);
        return { valid, needsMigration: valid };
      }

      // Never compare plaintext
      return { valid: false, needsMigration: false };
    }

    /**
     * Validate strength of new PIN/password based on role
     */
    static validateNewCredential(secret, role = 'CASHIER') {
      const s = String(secret || '').trim();
      const weakList = new Set(['0000', '1111', '1234', '123456', '4321', '9999', 'password', 'admin123']);
      if (weakList.has(s.toLowerCase())) {
        return { valid: false, error: 'Credential is too common/weak. Choose a stronger PIN or password.' };
      }
      const isPrivileged = role === 'SUPER_ADMIN' || role === 'ADMIN' || role === 'ACCOUNTANT';
      if (isPrivileged && s.length < 6) {
        return { valid: false, error: 'Admin/Accountant credentials must be at least 6 characters.' };
      }
      if (s.length < 4 || s.length > 128) {
        return { valid: false, error: 'Credential must be between 4 and 128 characters.' };
      }
      return { valid: true };
    }
  }

  /**
   * Brute-Force Defense with Progressive Retry Delays & Per-Scope Lockout
   * Protects BOTH primary login AND Manager Step-Up Authorization.
   */
  class BruteForceService {
    static STORAGE_KEY = 'printpro_login_security_v2';
    static MAX_FAILED_ATTEMPTS = 5;
    static MIN_ALLOWED_ATTEMPTS = 1;
    static MAX_ALLOWED_ATTEMPTS = 20;
    static BASE_LOCKOUT_SECONDS = 120;
    static MIN_LOCKOUT_SECONDS = 30;
    static MAX_LOCKOUT_SECONDS = 3600;
    static EXTENDED_LOCKOUT_SECONDS = 600;
    static PROGRESSIVE_DELAYS_MS = [0, 0, 1500, 3500, 7000];

    static sanitizePolicy(policy = {}) {
      const rawMax = parseInt(policy && (policy.maxAttempts ?? policy.max_login_attempts), 10);
      const maxAttempts = Number.isFinite(rawMax)
        ? Math.min(this.MAX_ALLOWED_ATTEMPTS, Math.max(this.MIN_ALLOWED_ATTEMPTS, rawMax))
        : this.MAX_FAILED_ATTEMPTS;
      const rawLock = parseInt(policy && (policy.lockoutSeconds ?? policy.lockout_seconds), 10);
      const lockoutSeconds = Number.isFinite(rawLock)
        ? Math.min(this.MAX_LOCKOUT_SECONDS, Math.max(this.MIN_LOCKOUT_SECONDS, rawLock))
        : this.BASE_LOCKOUT_SECONDS;
      return { maxAttempts, lockoutSeconds };
    }

    static normalizeUserScope(identifier) {
      const clean = String(identifier || '').trim().toLowerCase();
      if (!clean) return 'global';
      if (clean === 'global' || clean === 'stepup' || clean.startsWith('user:')) return clean;
      return `user:${clean}`;
    }

    static _readMap() {
      try {
        if (typeof localStorage === 'undefined') return {};
        const raw = localStorage.getItem(this.STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch (_) {
        return {};
      }
    }

    static _writeMap(map) {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(map));
        }
      } catch (_) {}
    }

    static getState(scope = 'global') {
      const map = this._readMap();
      return map[scope] || { failedCount: 0, lockedUntil: 0, nextAllowedAt: 0, lockoutCount: 0, lastFailedAt: null };
    }

    static setState(state, scope = 'global') {
      const map = this._readMap();
      map[scope] = state;
      this._writeMap(map);
    }

    static getLockoutRemaining(scope = 'global') {
      const st = this.getState(scope);
      const now = Date.now();
      const until = Math.max(st.lockedUntil || 0, st.nextAllowedAt || 0);
      if (until > now) {
        return Math.ceil((until - now) / 1000);
      }
      return 0;
    }

    static getSummary(scope = 'global', policy = {}) {
      const st = this.getState(scope);
      const { maxAttempts, lockoutSeconds } = this.sanitizePolicy(policy);
      const now = Date.now();
      const lockedHard = Boolean(st.lockedUntil && st.lockedUntil > now);
      const delayActive = Boolean(st.nextAllowedAt && st.nextAllowedAt > now);
      const until = Math.max(st.lockedUntil || 0, st.nextAllowedAt || 0);
      const remainingSeconds = until > now ? Math.ceil((until - now) / 1000) : 0;
      const failedCount = lockedHard
        ? Math.max(st.failedCount || 0, maxAttempts)
        : (st.lockedUntil && st.lockedUntil <= now && st.failedCount >= maxAttempts ? 0 : (st.failedCount || 0));
      return {
        scope,
        failedCount,
        maxAttempts,
        lockoutSeconds,
        remainingAttempts: Math.max(0, maxAttempts - failedCount),
        locked: lockedHard,
        cooldownActive: !lockedHard && delayActive,
        remainingSeconds,
        lockedUntil: st.lockedUntil || 0,
        lockoutCount: st.lockoutCount || 0,
        lastFailedAt: st.lastFailedAt || null
      };
    }

    static getAllUserStatuses() {
      const map = this._readMap();
      const out = {};
      for (const key of Object.keys(map)) {
        if (key.startsWith('user:')) {
          out[key.slice(5)] = this.getSummary(key);
        }
      }
      return out;
    }

    static recordFailure(scope = 'global', policy = {}) {
      const st = this.getState(scope);
      const { maxAttempts, lockoutSeconds } = this.sanitizePolicy(policy);
      const now = Date.now();

      // If a previous hard lockout already expired, start fresh cycle while remembering prior lockoutCount
      if (st.lockedUntil && st.lockedUntil <= now && st.failedCount >= maxAttempts) {
        st.failedCount = 0;
        st.lockedUntil = 0;
        st.nextAllowedAt = 0;
      }

      st.failedCount = (st.failedCount || 0) + 1;
      st.lastFailedAt = new Date(now).toISOString();

      if (st.failedCount >= maxAttempts) {
        st.lockoutCount = (st.lockoutCount || 0) + 1;
        const extendedSec = Math.min(this.MAX_LOCKOUT_SECONDS, Math.max(this.EXTENDED_LOCKOUT_SECONDS, lockoutSeconds * 3));
        const lockoutSec = st.lockoutCount >= 2 ? extendedSec : lockoutSeconds;
        st.lockedUntil = now + lockoutSec * 1000;
        st.nextAllowedAt = st.lockedUntil;
        this.setState(st, scope);
        return {
          locked: true,
          remainingSeconds: lockoutSec,
          delayMs: lockoutSec * 1000,
          count: st.failedCount,
          maxAttempts,
          lockoutSeconds,
          remainingAttempts: 0,
          lockoutCount: st.lockoutCount
        };
      }

      const delayMs = this.PROGRESSIVE_DELAYS_MS[Math.min(st.failedCount, this.PROGRESSIVE_DELAYS_MS.length - 1)] || 0;
      st.nextAllowedAt = now + delayMs;
      this.setState(st, scope);
      return {
        locked: false,
        remainingAttempts: Math.max(0, maxAttempts - st.failedCount),
        maxAttempts,
        lockoutSeconds,
        delayMs,
        remainingSeconds: Math.ceil(delayMs / 1000),
        count: st.failedCount,
        lockoutCount: st.lockoutCount || 0
      };
    }

    static recordSuccess(scope = 'global') {
      const st = this.getState(scope);
      const prevFailures = st.failedCount || 0;
      this.setState({ failedCount: 0, lockedUntil: 0, nextAllowedAt: 0, lockoutCount: 0, lastFailedAt: null }, scope);
      return { previousFailures: prevFailures };
    }

    static reset(scope = 'global') {
      this.setState({ failedCount: 0, lockedUntil: 0, nextAllowedAt: 0, lockoutCount: 0, lastFailedAt: null }, scope);
    }

    static unlockUser(identifier) {
      const scope = this.normalizeUserScope(identifier);
      this.reset(scope);
      return { unlocked: true, scope };
    }
  }

  /**
   * Session Lifecycle Manager (Absolute + Idle Expiry, Random Session Nonce, Safe Clear)
   */
  class SessionService {
    static TOKEN_KEY = 'printpro_session_token';
    static USER_ID_KEY = 'printpro_logged_user_id';
    static ABSOLUTE_EXPIRY_MS = 8 * 60 * 60 * 1000; // 8 hours max shift session
    static DEFAULT_IDLE_MS = 5 * 60 * 1000;         // 5 minutes default idle lock

    static _generateNonce() {
      const bytes = new Uint8Array(32);
      if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
        crypto.getRandomValues(bytes);
      } else {
        throw new Error('CSPRNG unavailable for session nonce generation.');
      }
      return bytesToBase64(bytes);
    }

    static async _sign(payloadStr, nonce) {
      const subtle = getSubtleCrypto();
      if (!subtle) throw new Error('Web Crypto API unavailable for session integrity.');
      const enc = new TextEncoder();
      const key = await subtle.importKey(
        'raw',
        enc.encode(nonce),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );
      const sig = await subtle.sign('HMAC', key, enc.encode(payloadStr));
      return bytesToBase64(new Uint8Array(sig));
    }

    static async createSession(user, { idleMs = this.DEFAULT_IDLE_MS } = {}) {
      if (!user || !user.id) return null;
      const now = Date.now();
      const expiresAt = now + this.ABSOLUTE_EXPIRY_MS;
      const nonce = this._generateNonce();
      const payloadStr = `${user.id}|${user.role}|${now}|${expiresAt}|${idleMs}`;
      const signature = await this._sign(payloadStr, nonce);
      const tokenData = {
        userId: user.id,
        role: user.role,
        issuedAt: now,
        lastActivityAt: now,
        idleMs,
        expiresAt,
        nonce,
        signature
      };
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(this.TOKEN_KEY, JSON.stringify(tokenData));
        sessionStorage.setItem(this.USER_ID_KEY, user.id);
      }
      return tokenData;
    }

    static touchActivity() {
      try {
        if (typeof sessionStorage === 'undefined') return;
        const raw = sessionStorage.getItem(this.TOKEN_KEY);
        if (!raw) return;
        const token = JSON.parse(raw);
        if (token) {
          token.lastActivityAt = Date.now();
          sessionStorage.setItem(this.TOKEN_KEY, JSON.stringify(token));
        }
      } catch (_) {}
    }

    static async validateSession(userList) {
      try {
        if (typeof sessionStorage === 'undefined') return null;
        const raw = sessionStorage.getItem(this.TOKEN_KEY);
        const savedUserId = sessionStorage.getItem(this.USER_ID_KEY);
        if (!raw || !savedUserId) {
          this.clearSession();
          return null;
        }
        const token = JSON.parse(raw);
        if (!token || token.userId !== savedUserId || !token.nonce || !token.signature) {
          this.clearSession();
          return { invalid: true, reason: 'SESSION_TAMPER_DETECTED' };
        }
        const now = Date.now();
        if (now > token.expiresAt) {
          this.clearSession();
          return { invalid: true, reason: 'SESSION_EXPIRED' };
        }
        if (token.idleMs > 0 && token.lastActivityAt && (now - token.lastActivityAt) > token.idleMs) {
          this.clearSession();
          return { invalid: true, reason: 'SESSION_IDLE_EXPIRED' };
        }
        const payloadStr = `${token.userId}|${token.role}|${token.issuedAt}|${token.expiresAt}|${token.idleMs}`;
        const expectedSig = await this._sign(payloadStr, token.nonce);
        if (expectedSig !== token.signature) {
          this.clearSession();
          return { invalid: true, reason: 'SESSION_SIGNATURE_INVALID' };
        }
        const matched = (userList || []).find(u => u.id === token.userId && u.active);
        if (!matched || matched.role !== token.role) {
          this.clearSession();
          return { invalid: true, reason: 'SESSION_ROLE_MISMATCH' };
        }
        token.lastActivityAt = now;
        sessionStorage.setItem(this.TOKEN_KEY, JSON.stringify(token));
        return matched;
      } catch (_) {
        this.clearSession();
        return null;
      }
    }

    static clearSession() {
      try {
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.removeItem(this.TOKEN_KEY);
          sessionStorage.removeItem(this.USER_ID_KEY);
          sessionStorage.removeItem('printpro_stepup_cache');
        }
      } catch (_) {}
    }
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.CryptoAuthService = CryptoAuthService;
  root.POS_SECURITY.BruteForceService = BruteForceService;
  root.POS_SECURITY.SessionService = SessionService;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CryptoAuthService, BruteForceService, SessionService };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
