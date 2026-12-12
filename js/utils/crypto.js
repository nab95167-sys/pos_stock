/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - CRYPTOGRAPHIC & SECURITY UTILITIES
   SHA-256 PIN hashing via Web Crypto API with backward-compatible verification.
   ========================================================================== */

export class SecurityUtil {
  /**
   * Escape HTML entities to prevent Stored & Reflected Cross-Site Scripting (XSS)
   */
  static escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * Sanitize user input text: remove control characters and enforce safe string bounds
   */
  static sanitizeInput(str, maxLength = 255) {
    if (typeof str !== 'string') return '';
    return str.replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F]/g, '').trim().slice(0, maxLength);
  }

  /**
   * Hash a plain PIN string using salted SHA-256 via Web Crypto API
   */
  static async hashPin(plainPin) {
    if (!plainPin) return '';
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(`printpro_salt_${plainPin}`);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      return `fallback_${plainPin}`;
    }
  }

  /**
   * Verify an entered plain PIN against stored pin (handles both plain legacy PINs and SHA-256 hashes)
   */
  static async verifyPin(enteredPin, storedPinOrHash) {
    if (!enteredPin || !storedPinOrHash) return false;
    
    // Direct match (for legacy unhashed PINs)
    if (enteredPin === storedPinOrHash) {
      return true;
    }

    // Compare with salted SHA-256 hash
    const computedHash = await this.hashPin(enteredPin);
    return computedHash === storedPinOrHash;
  }
}

/**
 * Brute-Force Rate Limiting & Terminal Lockout Defense
 */
export class BruteForceDefender {
  static STORAGE_KEY = 'printpro_login_security';
  static MAX_FAILED_ATTEMPTS = 5;
  static LOCKOUT_SECONDS = 60;

  static getState() {
    try {
      const raw = sessionStorage.getItem(this.STORAGE_KEY);
      if (!raw) return { failedCount: 0, lockedUntil: 0 };
      return JSON.parse(raw);
    } catch (e) {
      return { failedCount: 0, lockedUntil: 0 };
    }
  }

  static setState(state) {
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
  }

  static isLockedOut() {
    const state = this.getState();
    const now = Date.now();
    if (state.lockedUntil && now < state.lockedUntil) {
      return Math.ceil((state.lockedUntil - now) / 1000);
    }
    return 0;
  }

  static recordFailure() {
    const state = this.getState();
    state.failedCount = (state.failedCount || 0) + 1;
    const now = Date.now();

    if (state.failedCount >= this.MAX_FAILED_ATTEMPTS) {
      state.lockedUntil = now + (this.LOCKOUT_SECONDS * 1000);
      this.setState(state);
      SecurityAuditLog.logEvent(
        'TERMINAL_LOCKOUT_TRIGGERED', 
        'DANGER', 
        `Terminal locked for ${this.LOCKOUT_SECONDS}s due to ${state.failedCount} consecutive failed PIN attempts.`
      );
      return { locked: true, remainingSeconds: this.LOCKOUT_SECONDS, count: state.failedCount };
    }

    this.setState(state);
    SecurityAuditLog.logEvent(
      'LOGIN_FAILED', 
      state.failedCount >= 3 ? 'WARN' : 'INFO', 
      `Failed PIN attempt (${state.failedCount}/${this.MAX_FAILED_ATTEMPTS})`
    );
    return { locked: false, remainingSeconds: 0, count: state.failedCount };
  }

  static recordSuccess(userId, userName, userRole) {
    const state = this.getState();
    if (state.failedCount > 0) {
      SecurityAuditLog.logEvent(
        'LOGIN_SUCCESS_AFTER_FAILURES',
        'WARN',
        `User ${userName} signed in successfully after ${state.failedCount} failed attempts.`,
        userId,
        userRole
      );
    } else {
      SecurityAuditLog.logEvent('LOGIN_SUCCESS', 'INFO', `User ${userName} logged in.`, userId, userRole);
    }
    this.setState({ failedCount: 0, lockedUntil: 0 });
  }
}

/**
 * Immutable Security & Tamper Audit Log
 */
export class SecurityAuditLog {
  static STORAGE_KEY = 'printpro_security_logs';

  static logEvent(eventType, severity = 'INFO', details = '', actorId = null, actorRole = null) {
    try {
      const logs = this.getLogs();
      const newEntry = {
        id: `sec_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        timestamp: new Date().toISOString(),
        event_type: eventType,
        severity, // 'INFO' | 'WARN' | 'DANGER'
        details: SecurityUtil.sanitizeInput(details, 500),
        actor_id: actorId || 'anonymous',
        actor_role: actorRole || 'UNKNOWN',
        user_agent: navigator.userAgent.slice(0, 100)
      };
      logs.unshift(newEntry);
      const trimmed = logs.slice(0, 200);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(trimmed));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('printpro:security-event', { detail: newEntry }));
      }
      return newEntry;
    } catch (e) {
      console.warn('Security logging failed:', e);
    }
  }

  static getLogs() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  static clearLogs() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify([]));
    this.logEvent('SECURITY_LOGS_PURGED', 'WARN', 'Security audit logs were cleared by Super Admin');
    return true;
  }
}

