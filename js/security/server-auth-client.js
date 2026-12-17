/**
 * Cambodia Print & Frame Pro POS — Netlify Server-Auth Frontend Client
 *
 * Talks to same-origin Netlify Functions (/api/auth/* and /api/notify/telegram)
 * using HttpOnly, Secure, SameSite=Strict session cookies.
 * Zero default PINs and zero Telegram tokens stored in browser storage.
 */
(function (root) {
  'use strict';

  class ServerAuthClient {
    static _statusCache = null;

    static isProductionHost() {
      try {
        if (typeof window === 'undefined' || !window.location) return false;
        const host = String(window.location.hostname || '').toLowerCase();
        const proto = String(window.location.protocol || '').toLowerCase();
        if (!host || proto === 'file:') return false;
        return host !== 'localhost' && host !== '127.0.0.1' && host !== '::1';
      } catch (_) {
        return false;
      }
    }

    static isServerAuthActive() {
      return Boolean(this._statusCache && this._statusCache.serverAuth === true && this._statusCache.configured === true);
    }

    static isDemoOnlyMode() {
      return !this.isServerAuthActive();
    }

    static isSheetsServerRelayReady() {
      return Boolean(this._statusCache && this._statusCache.sheetsSyncReady === true);
    }

    static async syncSheetsRelay(action, payload = {}) {
      try {
        const res = await this._fetchJson('/api/sync/sheets', {
          method: 'POST',
          body: JSON.stringify({ action, payload })
        });
        if (res.status === 404 && (!res.data || !res.data.message)) {
          return { success: false, unavailable: true };
        }
        return {
          success: Boolean(res.ok && res.data && (res.data.success || res.data.ok)),
          status: res.status,
          channel: (res.data && res.data.channel) || 'CLOUDFLARE_SHEETS_RELAY',
          message: (res.data && (res.data.message || res.data.error)) || (res.ok ? 'Synced' : 'Google Sheets sync failed'),
          details: res.data && res.data.details,
          data: res.data && res.data.data,
          synced_at: (res.data && res.data.synced_at) || new Date().toISOString()
        };
      } catch (err) {
        return { success: false, unavailable: true, message: err && err.message ? err.message : 'Network error' };
      }
    }

    static async _fetchJson(url, options = {}) {
      const resp = await fetch(url, {
        credentials: 'same-origin',
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {})
        }
      });
      const text = await resp.text();
      let data = null;
      try { data = text ? JSON.parse(text) : {}; } catch (_) { data = null; }
      return { status: resp.status, ok: resp.ok, data };
    }

    static async getStatus() {
      try {
        const res = await this._fetchJson('/api/auth/status', { method: 'GET' });
        if (res.data && res.data.serverAuth === true) {
          this._statusCache = res.data;
          return res.data;
        }
      } catch (_) {}
      return { ok: false, serverAuth: false, configured: false, initialized: false, authenticated: false, user: null };
    }

    static async setupFirstSuperAdmin({ setupCode, username, name, email = '', password }) {
      const res = await this._fetchJson('/api/auth/setup', {
        method: 'POST',
        body: JSON.stringify({ setupCode, username, name, email, password })
      });
      if (res.ok && res.data && res.data.ok) {
        this._statusCache = { ...(this._statusCache || {}), ok: true, serverAuth: true, configured: true, initialized: true, authenticated: true, user: res.data.user };
        return { ok: true, user: res.data.user, message: res.data.message };
      }
      return { ok: false, status: res.status, error: (res.data && res.data.error) || 'Super Admin setup failed.' };
    }

    static async recoverSuperAdmin({ recoveryCode, username, name, email = '', password }) {
      const res = await this._fetchJson('/api/auth/setup', {
        method: 'POST',
        body: JSON.stringify({ mode: 'recover', recoveryCode, username, name, email, password })
      });
      if (res.ok && res.data && res.data.ok) {
        this._statusCache = { ...(this._statusCache || {}), ok: true, serverAuth: true, configured: true, initialized: true, authenticated: true, user: res.data.user };
        return { ok: true, user: res.data.user, message: res.data.message };
      }
      return { ok: false, status: res.status, error: (res.data && res.data.error) || 'Super Admin recovery failed.' };
    }

    static async login(username, password) {
      try {
        const res = await this._fetchJson('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ username, password })
        });
        if (!res.data || (res.status === 404)) {
          return { serverUnavailable: true };
        }
        if (res.ok && res.data.ok && res.data.user) {
          this._statusCache = { ...(this._statusCache || {}), ok: true, serverAuth: true, configured: true, initialized: true, authenticated: true, user: res.data.user };
          return { ok: true, user: res.data.user };
        }
        return {
          ok: false,
          status: res.status,
          code: res.data.code || 'INVALID_CREDENTIALS',
          attemptsUsed: Number.isFinite(res.data.attemptsUsed) ? res.data.attemptsUsed : null,
          maxAttempts: Number.isFinite(res.data.maxAttempts) ? res.data.maxAttempts : 5,
          remainingAttempts: Number.isFinite(res.data.remainingAttempts) ? res.data.remainingAttempts : null,
          remainingSeconds: res.data.remainingSeconds || 0,
          error: res.data.error || 'Invalid username or password.'
        };
      } catch (_) {
        return { serverUnavailable: true };
      }
    }

    static async unlockUser(username) {
      try {
        const res = await this._fetchJson('/api/auth/users', {
          method: 'POST',
          body: JSON.stringify({ action: 'unlock', username })
        });
        if (res.status === 404) return { ok: false, serverUnavailable: true };
        return { ok: Boolean(res.ok && res.data && res.data.ok), error: (res.data && res.data.error) || '' };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
      }
    }

    static async updateUserAttemptPolicy(user, { max_login_attempts, lockout_seconds }) {
      try {
        if (!user || !user.id) return { ok: false, serverUnavailable: true };
        const res = await this._fetchJson('/api/auth/users', {
          method: 'POST',
          body: JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email || '',
            role: user.role,
            active: user.active !== false,
            max_login_attempts,
            lockout_seconds
          })
        });
        if (res.status === 404) return { ok: false, serverUnavailable: true };
        return { ok: Boolean(res.ok && res.data && res.data.ok), user: res.data && res.data.user, error: (res.data && res.data.error) || '' };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
      }
    }

    static async listUsers() {
      try {
        const res = await this._fetchJson('/api/auth/users', { method: 'GET' });
        if (res.status === 404) return { ok: false, serverUnavailable: true };
        return {
          ok: Boolean(res.ok && res.data && res.data.ok),
          users: (res.data && res.data.users) || [],
          pendingRegistrations: (res.data && res.data.pendingRegistrations) || [],
          error: (res.data && res.data.error) || ''
        };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
      }
    }

    static async registerAccount({ name, username, email, password, requested_role = 'CASHIER' }) {
      try {
        const res = await this._fetchJson('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify({ name, username, email, password, requested_role })
        });
        if (res.status === 404 && (!res.data || !res.data.code)) {
          return { ok: false, serverUnavailable: true };
        }
        return {
          ok: Boolean(res.ok && res.data && res.data.ok),
          status: res.status,
          code: (res.data && res.data.code) || '',
          registration: (res.data && res.data.registration) || null,
          message: (res.data && res.data.message) || '',
          error: (res.data && res.data.error) || 'Registration failed.'
        };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
      }
    }

    static async approveRegistration(registrationId, role) {
      try {
        const res = await this._fetchJson('/api/auth/users', {
          method: 'POST',
          body: JSON.stringify({ action: 'approve_registration', registrationId, role })
        });
        if (res.status === 404 && (!res.data || !res.data.error)) return { ok: false, serverUnavailable: true };
        return {
          ok: Boolean(res.ok && res.data && res.data.ok),
          user: (res.data && res.data.user) || null,
          registration: (res.data && res.data.registration) || null,
          error: (res.data && res.data.error) || ''
        };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
      }
    }

    static async rejectRegistration(registrationId, reason = '') {
      try {
        const res = await this._fetchJson('/api/auth/users', {
          method: 'POST',
          body: JSON.stringify({ action: 'reject_registration', registrationId, reason })
        });
        if (res.status === 404 && (!res.data || !res.data.error)) return { ok: false, serverUnavailable: true };
        return {
          ok: Boolean(res.ok && res.data && res.data.ok),
          registration: (res.data && res.data.registration) || null,
          error: (res.data && res.data.error) || ''
        };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
      }
    }

    static startGoogleAuth() {
      if (typeof window !== 'undefined' && window.location) {
        window.location.href = '/api/auth/google?action=start';
      }
    }

    static async saveUser(payload) {
      try {
        const res = await this._fetchJson('/api/auth/users', {
          method: 'POST',
          body: JSON.stringify(payload || {})
        });
        if (res.status === 404) return { ok: false, serverUnavailable: true };
        return { ok: Boolean(res.ok && res.data && res.data.ok), status: res.status, user: res.data && res.data.user, error: (res.data && res.data.error) || '' };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
      }
    }

    static async deleteUser(id) {
      try {
        const res = await this._fetchJson('/api/auth/users', {
          method: 'DELETE',
          body: JSON.stringify({ id })
        });
        if (res.status === 404) return { ok: false, serverUnavailable: true };
        return { ok: Boolean(res.ok && res.data && res.data.ok), status: res.status, error: (res.data && res.data.error) || '' };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
      }
    }

    static async revokeAllSessions() {
      try {
        const res = await this._fetchJson('/api/auth/users', {
          method: 'POST',
          body: JSON.stringify({ action: 'revoke_all_sessions' })
        });
        if (res.status === 404) return { ok: false, serverUnavailable: true };
        return { ok: Boolean(res.ok && res.data && res.data.ok), status: res.status, error: (res.data && res.data.error) || '' };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
      }
    }

    static async requestPasswordReset(identifier, channel = 'auto') {
      try {
        const res = await this._fetchJson('/api/auth/reset', {
          method: 'POST',
          body: JSON.stringify({ step: 'request', identifier, channel })
        });
        if (res.status === 404 && (!res.data || !res.data.code)) {
          return { serverUnavailable: true };
        }
        return {
          ok: Boolean(res.ok && res.data && res.data.ok),
          status: res.status,
          code: (res.data && res.data.code) || '',
          user: (res.data && res.data.user) || null,
          maskedEmail: (res.data && res.data.maskedEmail) || '',
          channels: (res.data && res.data.channels) || [],
          expiresInSeconds: (res.data && res.data.expiresInSeconds) || 300,
          error: (res.data && res.data.error) || 'Failed to send reset OTP.'
        };
      } catch (_) {
        return { serverUnavailable: true };
      }
    }

    static async verifyPasswordReset(identifier, otp) {
      try {
        const res = await this._fetchJson('/api/auth/reset', {
          method: 'POST',
          body: JSON.stringify({ step: 'verify', identifier, otp })
        });
        if (res.status === 404 && (!res.data || !res.data.code)) {
          return { serverUnavailable: true };
        }
        return {
          ok: Boolean(res.ok && res.data && res.data.ok),
          status: res.status,
          code: (res.data && res.data.code) || '',
          attemptsLeft: (res.data && res.data.attemptsLeft),
          verificationToken: (res.data && res.data.verificationToken) || '',
          user: (res.data && res.data.user) || null,
          error: (res.data && res.data.error) || 'Invalid verification code.'
        };
      } catch (_) {
        return { serverUnavailable: true };
      }
    }

    static async completePasswordReset(identifier, verificationToken, newPassword) {
      try {
        const res = await this._fetchJson('/api/auth/reset', {
          method: 'POST',
          body: JSON.stringify({ step: 'complete', identifier, verificationToken, newPassword })
        });
        if (res.status === 404 && (!res.data || !res.data.code)) {
          return { serverUnavailable: true };
        }
        return {
          ok: Boolean(res.ok && res.data && res.data.ok),
          status: res.status,
          code: (res.data && res.data.code) || '',
          user: (res.data && res.data.user) || null,
          message: (res.data && res.data.message) || '',
          error: (res.data && res.data.error) || 'Failed to update password.'
        };
      } catch (_) {
        return { serverUnavailable: true };
      }
    }

    static async logout() {
      try {
        await this._fetchJson('/api/auth/logout', { method: 'POST', body: '{}' });
      } catch (_) {}
      this._statusCache = null;
    }

    static async sendTelegramAlert(messageHtml) {
      try {
        const res = await this._fetchJson('/api/notify/telegram', {
          method: 'POST',
          body: JSON.stringify({ message_html: messageHtml })
        });
        if (res.ok && res.data && res.data.ok) {
          return { ok: true, channel: res.data.channel || 'NETLIFY_SERVER_RELAY', messageId: res.data.messageId };
        }
        if (res.status === 404) return { ok: false, unavailable: true };
        return { ok: false, status: res.status, error: (res.data && res.data.error) || 'Telegram server relay failed.' };
      } catch (_) {
        return { ok: false, unavailable: true };
      }
    }

    /**
     * Render one-time First Super Admin Setup UI inside the Login screen when serverAuth is enabled
     * and no Super Admin has been bootstrapped yet.
     */
    static showFirstSetupModal(onCreated) {
      if (typeof document === 'undefined' || !document.body) return;
      const existing = document.getElementById('pos-first-setup-overlay');
      if (existing) existing.remove();

      const overlay = document.createElement('div');
      overlay.id = 'pos-first-setup-overlay';
      overlay.className = 'modal-overlay active';
      overlay.style.cssText = 'position: fixed; inset: 0; z-index: 100020; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(15, 23, 42, 0.72); backdrop-filter: blur(4px);';
      overlay.innerHTML = `
        <div class="ui-modal-dialog" role="dialog" aria-modal="true" style="max-width: 460px; width: 100%; background: var(--bg-surface, #ffffff); border-radius: 14px; box-shadow: 0 24px 48px rgba(15, 23, 42, 0.35);">
          <div class="ui-modal-header">
            <div class="ui-modal-icon-badge">🔐</div>
            <div class="ui-modal-title-wrap">
              <div class="ui-modal-title">First-Time Super Admin Setup</div>
              <div class="ui-modal-subtitle">No admin account exists on this server yet. Enter your Netlify POS_SETUP_CODE to create your Super Admin login (e.g. username "superadmin").</div>
            </div>
          </div>
          <form id="pos-first-setup-form" class="ui-modal-body" autocomplete="off">
            <div id="pos-setup-error" class="ui-modal-error" style="display: none;"></div>
            <div class="form-group">
              <label class="form-label font-bold" for="setup-code-input">One-Time Setup Code (POS_SETUP_CODE)</label>
              <input type="password" id="setup-code-input" class="form-input font-mono" required minlength="12" placeholder="Paste POS_SETUP_CODE from Netlify">
            </div>
            <div class="form-group">
              <label class="form-label font-bold" for="setup-username-input">Super Admin Username</label>
              <input type="text" id="setup-username-input" class="form-input" required minlength="3" maxlength="32" value="superadmin" placeholder="e.g. superadmin">
            </div>
            <div class="form-group">
              <label class="form-label font-bold" for="setup-name-input">Full Name</label>
              <input type="text" id="setup-name-input" class="form-input" required maxlength="80" placeholder="e.g. Shop Owner">
            </div>
            <div class="form-group">
              <label class="form-label font-bold" for="setup-email-input">Recovery Email (for OTP Password Reset)</label>
              <input type="email" id="setup-email-input" class="form-input" maxlength="120" placeholder="e.g. owner@gmail.com">
            </div>
            <div class="form-group">
              <label class="form-label font-bold" for="setup-password-input">Strong Password (min 8 characters)</label>
              <input type="password" id="setup-password-input" class="form-input" required minlength="8" maxlength="128" placeholder="At least 8 characters (no weak PINs)">
            </div>
            <div class="ui-modal-footer" style="padding: 12px 0 0; background: transparent; border-top: none;">
              <button type="submit" id="btn-submit-first-setup" class="btn btn-primary w-full font-bold">Create Super Admin &amp; Sign In</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(overlay);

      const form = overlay.querySelector('#pos-first-setup-form');
      const errBox = overlay.querySelector('#pos-setup-error');
      const submitBtn = overlay.querySelector('#btn-submit-first-setup');
      form.onsubmit = async (e) => {
        e.preventDefault();
        if (errBox) errBox.style.display = 'none';
        if (submitBtn) submitBtn.disabled = true;
        const res = await ServerAuthClient.setupFirstSuperAdmin({
          setupCode: overlay.querySelector('#setup-code-input').value.trim(),
          username: overlay.querySelector('#setup-username-input').value.trim(),
          name: overlay.querySelector('#setup-name-input').value.trim(),
          email: (overlay.querySelector('#setup-email-input') ? overlay.querySelector('#setup-email-input').value : '').trim(),
          password: overlay.querySelector('#setup-password-input').value
        });
        if (submitBtn) submitBtn.disabled = false;
        if (!res.ok) {
          if (errBox) {
            errBox.textContent = res.error;
            errBox.style.display = 'block';
          }
          return;
        }
        overlay.remove();
        if (typeof onCreated === 'function') onCreated(res.user);
      };
    }

    /**
     * Render one-time Owner Super Admin Recovery UI when POS_RECOVERY_CODE is configured on Netlify.
     * Lets the owner safely reset Super Admin username (e.g. "superadmin"), set a new strong password,
     * clear any login lockout, and immediately sign in.
     */
    static showOwnerRecoveryModal(onRecovered) {
      if (typeof document === 'undefined' || !document.body) return;
      const existing = document.getElementById('pos-owner-recovery-overlay');
      if (existing) existing.remove();

      const overlay = document.createElement('div');
      overlay.id = 'pos-owner-recovery-overlay';
      overlay.className = 'modal-overlay active';
      overlay.style.cssText = 'position: fixed; inset: 0; z-index: 100020; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(15, 23, 42, 0.72); backdrop-filter: blur(4px);';
      overlay.innerHTML = `
        <div class="ui-modal-dialog" role="dialog" aria-modal="true" style="max-width: 470px; width: 100%; background: var(--bg-surface, #ffffff); border-radius: 14px; box-shadow: 0 24px 48px rgba(15, 23, 42, 0.35);">
          <div class="ui-modal-header" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;">
            <div style="display: flex; align-items: flex-start; gap: 12px;">
              <div class="ui-modal-icon-badge">🔑</div>
              <div class="ui-modal-title-wrap">
                <div class="ui-modal-title">Owner Super Admin Recovery</div>
                <div class="ui-modal-subtitle">Paste your Netlify <code>POS_RECOVERY_CODE</code> to reset your Super Admin login (<code>superadmin</code>), unlock the account, and set a new password (min 8 chars).</div>
              </div>
            </div>
            <button type="button" id="btn-close-owner-recovery" aria-label="Close" style="background: transparent; border: none; font-size: 20px; line-height: 1; cursor: pointer; color: #64748b; padding: 4px 6px;">✕</button>
          </div>
          <form id="pos-owner-recovery-form" class="ui-modal-body" autocomplete="off">
            <div id="pos-recovery-error" class="ui-modal-error" style="display: none;"></div>
            <div class="form-group">
              <label class="form-label font-bold" for="recovery-code-input">One-Time Recovery Code (POS_RECOVERY_CODE)</label>
              <input type="password" id="recovery-code-input" class="form-input font-mono" required minlength="12" placeholder="Paste POS_RECOVERY_CODE from Netlify Env Vars">
            </div>
            <div class="form-group">
              <label class="form-label font-bold" for="recovery-username-input">Super Admin Username</label>
              <input type="text" id="recovery-username-input" class="form-input" required minlength="3" maxlength="32" value="superadmin" placeholder="superadmin">
            </div>
            <div class="form-group">
              <label class="form-label font-bold" for="recovery-name-input">Full Name</label>
              <input type="text" id="recovery-name-input" class="form-input" required maxlength="80" value="Super Admin" placeholder="Shop Owner">
            </div>
            <div class="form-group">
              <label class="form-label font-bold" for="recovery-email-input">Recovery Email (Optional)</label>
              <input type="email" id="recovery-email-input" class="form-input" maxlength="120" placeholder="e.g. owner@gmail.com">
            </div>
            <div class="form-group">
              <label class="form-label font-bold" for="recovery-password-input">New Strong Password (min 8 characters)</label>
              <input type="password" id="recovery-password-input" class="form-input" required minlength="8" maxlength="128" placeholder="At least 8 characters (no weak PINs)">
            </div>
            <div class="form-group">
              <label class="form-label font-bold" for="recovery-password-confirm">Confirm New Password</label>
              <input type="password" id="recovery-password-confirm" class="form-input" required minlength="8" maxlength="128" placeholder="Re-enter your new password">
            </div>
            <div class="ui-modal-footer" style="padding: 12px 0 0; background: transparent; border-top: none; display: flex; gap: 8px;">
              <button type="button" id="btn-cancel-owner-recovery" class="btn btn-outline" style="flex: 0 0 auto;">Cancel</button>
              <button type="submit" id="btn-submit-owner-recovery" class="btn btn-primary w-full font-bold">Reset Super Admin &amp; Sign In</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(overlay);

      const closeModal = () => overlay.remove();
      const btnClose = overlay.querySelector('#btn-close-owner-recovery');
      const btnCancel = overlay.querySelector('#btn-cancel-owner-recovery');
      if (btnClose) btnClose.onclick = closeModal;
      if (btnCancel) btnCancel.onclick = closeModal;

      const form = overlay.querySelector('#pos-owner-recovery-form');
      const errBox = overlay.querySelector('#pos-recovery-error');
      const submitBtn = overlay.querySelector('#btn-submit-owner-recovery');
      form.onsubmit = async (e) => {
        e.preventDefault();
        if (errBox) errBox.style.display = 'none';
        const pass1 = overlay.querySelector('#recovery-password-input').value.trim();
        const pass2 = overlay.querySelector('#recovery-password-confirm').value.trim();
        if (pass1.length < 8) {
          if (errBox) {
            errBox.textContent = 'Password must be at least 8 characters long.';
            errBox.style.display = 'block';
          }
          return;
        }
        if (pass1 !== pass2) {
          if (errBox) {
            errBox.textContent = 'Passwords do not match. Please re-enter.';
            errBox.style.display = 'block';
          }
          return;
        }
        if (submitBtn) submitBtn.disabled = true;
        const res = await ServerAuthClient.recoverSuperAdmin({
          recoveryCode: overlay.querySelector('#recovery-code-input').value.trim(),
          username: overlay.querySelector('#recovery-username-input').value.trim(),
          name: overlay.querySelector('#recovery-name-input').value.trim(),
          email: (overlay.querySelector('#recovery-email-input') ? overlay.querySelector('#recovery-email-input').value : '').trim(),
          password: pass1
        });
        if (submitBtn) submitBtn.disabled = false;
        if (!res.ok) {
          if (errBox) {
            errBox.textContent = res.error;
            errBox.style.display = 'block';
          }
          return;
        }
        overlay.remove();
        if (typeof onRecovered === 'function') onRecovered(res.user);
      };
    }

    /**
     * Render Staff Account Registration Modal (supports direct Google Mail registration
     * AND Email + Password registration; all new accounts await Super Admin approval).
     */
    static showRegisterModal({ isKh = false, googleOAuthReady = false, onSubmitted, onLocalFallback } = {}) {
      if (typeof document === 'undefined' || !document.body) return;
      const existing = document.getElementById('pos-register-overlay');
      if (existing) existing.remove();

      const overlay = document.createElement('div');
      overlay.id = 'pos-register-overlay';
      overlay.className = 'modal-overlay active';
      overlay.style.cssText = 'position: fixed; inset: 0; z-index: 100020; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(15, 23, 42, 0.72); backdrop-filter: blur(4px); overflow-y: auto;';
      overlay.innerHTML = `
        <div class="ui-modal-dialog" role="dialog" aria-modal="true" style="max-width: 470px; width: 100%; background: var(--bg-surface, #ffffff); border-radius: 16px; box-shadow: 0 24px 48px rgba(15, 23, 42, 0.35); max-height: 92vh; overflow-y: auto;">
          <div class="ui-modal-header" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;">
            <div style="display: flex; align-items: flex-start; gap: 12px;">
              <div class="ui-modal-icon-badge">📝</div>
              <div class="ui-modal-title-wrap">
                <div class="ui-modal-title">${isKh ? 'ចុះឈ្មោះគណនីបុគ្គលិកថ្មី' : 'Register Staff Account'}</div>
                <div class="ui-modal-subtitle">${isKh ? 'ចុះឈ្មោះដោយផ្ទាល់ជាមួយ Google Mail ឬបំពេញទម្រង់ខាងក្រោម។ គណនីថ្មីទាំងអស់ត្រូវរង់ចាំការអនុម័តពី Super Admin លើ Dashboard។' : 'Register directly with Google Mail or email & password. New accounts require Super Admin approval on the Dashboard.'}</div>
              </div>
            </div>
            <button type="button" id="btn-close-register-modal" aria-label="Close" style="background: transparent; border: none; font-size: 20px; line-height: 1; cursor: pointer; color: #64748b; padding: 4px 6px;">✕</button>
          </div>
          <div class="ui-modal-body" style="padding-top: 8px;">
            <button type="button" id="btn-register-google-oauth" class="btn w-full" style="display: flex; align-items: center; justify-content: center; gap: 10px; padding: 11px 16px; border: 1.5px solid #cbd5e1; border-radius: 10px; background: #ffffff; color: #0f172a; font-weight: 700; cursor: pointer; font-size: 14px;">
              <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              <span>${isKh ? 'ចុះឈ្មោះ / ចូលដោយផ្ទាល់ជាមួយ Google Mail' : 'Continue Directly with Google Mail'}</span>
            </button>
            ${!googleOAuthReady ? `
              <div style="font-size: 11.5px; color: #64748b; margin-top: 6px; text-align: center;">
                ${isKh ? '💡 Google Mail ត្រូវការ GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET នៅលើ Netlify' : '💡 Requires GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET in Netlify env vars'}
              </div>
            ` : ''}

            <div style="display: flex; align-items: center; gap: 10px; margin: 14px 0; color: #94a3b8; font-size: 12px;">
              <div style="flex: 1; height: 1px; background: #e2e8f0;"></div>
              <span>${isKh ? 'ឬ ចុះឈ្មោះដោយ Email & ពាក្យសម្ងាត់' : 'or register with email & password'}</span>
              <div style="flex: 1; height: 1px; background: #e2e8f0;"></div>
            </div>

            <form id="pos-register-form" autocomplete="off">
              <div id="pos-register-error" class="ui-modal-error" style="display: none; margin-bottom: 10px;"></div>
              <div id="pos-register-success" style="display: none; margin-bottom: 10px; padding: 12px 14px; border-radius: 10px; background: #ecfdf5; border: 1.5px solid #86efac; color: #166534; font-size: 13px; font-weight: 600;"></div>

              <div class="form-group">
                <label class="form-label font-bold" for="reg-name-input">${isKh ? 'ឈ្មោះពេញ (Full Name)' : 'Full Name'}</label>
                <input type="text" id="reg-name-input" class="form-input" required minlength="2" maxlength="80" placeholder="${isKh ? 'ឧ. សុខា ចាន់' : 'e.g. Sokha Chan'}">
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <div class="form-group">
                  <label class="form-label font-bold" for="reg-username-input">${isKh ? 'ឈ្មោះគណនី (Username)' : 'Username'}</label>
                  <input type="text" id="reg-username-input" class="form-input" required minlength="3" maxlength="32" placeholder="e.g. sokha_pos">
                </div>
                <div class="form-group">
                  <label class="form-label font-bold" for="reg-role-input">${isKh ? 'តួនាទីស្នើសុំ (Role)' : 'Requested Role'}</label>
                  <select id="reg-role-input" class="form-select">
                    <option value="CASHIER">${isKh ? 'អ្នកគិតលុយ (Cashier)' : 'Cashier'}</option>
                    <option value="INVENTORY_STAFF">${isKh ? 'បុគ្គលិកឃ្លាំង (Inventory)' : 'Inventory Staff'}</option>
                    <option value="ACCOUNTANT">${isKh ? 'គណនេយ្យករ (Accountant)' : 'Accountant'}</option>
                    <option value="MANAGER">${isKh ? 'អ្នកគ្រប់គ្រង (Manager)' : 'Manager'}</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label font-bold" for="reg-email-input">${isKh ? 'អ៊ីមែល (Google Mail / Email)' : 'Google Mail / Email'}</label>
                <input type="email" id="reg-email-input" class="form-input" required maxlength="120" placeholder="e.g. staff@gmail.com">
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <div class="form-group">
                  <label class="form-label font-bold" for="reg-pass-input">${isKh ? 'ពាក្យសម្ងាត់ (យ៉ាងតិច ៨ តួ)' : 'Password (min 8 chars)'}</label>
                  <input type="password" id="reg-pass-input" class="form-input" required minlength="8" maxlength="128" placeholder="••••••••">
                </div>
                <div class="form-group">
                  <label class="form-label font-bold" for="reg-pass-confirm">${isKh ? 'បញ្ជាក់ពាក្យសម្ងាត់' : 'Confirm Password'}</label>
                  <input type="password" id="reg-pass-confirm" class="form-input" required minlength="8" maxlength="128" placeholder="••••••••">
                </div>
              </div>

              <div style="font-size: 11.5px; color: #475569; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 10px; margin-bottom: 12px;">
                🛡️ ${isKh ? 'សុវត្ថិភាព៖ ក្រោយចុះឈ្មោះ គណនីរបស់អ្នកនឹងស្ថិតក្នុងស្ថានភាព <b>រង់ចាំអនុម័ត (Pending)</b> រហូតដល់ Super Admin អនុម័តលើ Dashboard។' : 'Security: After submitting, your account stays <b>Pending</b> until Super Admin approves it on the Dashboard.'}
              </div>

              <div class="ui-modal-footer" style="padding: 4px 0 0; background: transparent; border-top: none; display: flex; gap: 8px;">
                <button type="button" id="btn-cancel-register-modal" class="btn btn-outline" style="flex: 0 0 auto;">${isKh ? 'បោះបង់' : 'Cancel'}</button>
                <button type="submit" id="btn-submit-register" class="btn btn-primary w-full font-bold">${isKh ? 'បញ្ជូនសំណើចុះឈ្មោះ' : 'Submit Registration'}</button>
              </div>
            </form>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      const closeModal = () => overlay.remove();
      const btnClose = overlay.querySelector('#btn-close-register-modal');
      const btnCancel = overlay.querySelector('#btn-cancel-register-modal');
      if (btnClose) btnClose.onclick = closeModal;
      if (btnCancel) btnCancel.onclick = closeModal;

      const googleBtn = overlay.querySelector('#btn-register-google-oauth');
      const errBox = overlay.querySelector('#pos-register-error');
      const okBox = overlay.querySelector('#pos-register-success');

      if (googleBtn) {
        googleBtn.onclick = () => {
          if (errBox) errBox.style.display = 'none';
          if (!ServerAuthClient.isServerAuthActive() && !googleOAuthReady) {
            if (errBox) {
              errBox.textContent = isKh
                ? '⚠️ Google Sign-In ដំណើរការតែលើម៉ាស៊ីនមេ Netlify ដែលបានកំណត់ GOOGLE_CLIENT_ID និង GOOGLE_CLIENT_SECRET ប៉ុណ្ណោះ។'
                : '⚠️ Google Mail Sign-In requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Netlify Environment Variables.';
              errBox.style.display = 'block';
            }
            return;
          }
          ServerAuthClient.startGoogleAuth();
        };
      }

      const form = overlay.querySelector('#pos-register-form');
      const submitBtn = overlay.querySelector('#btn-submit-register');
      if (form) {
        form.onsubmit = async (e) => {
          e.preventDefault();
          if (errBox) errBox.style.display = 'none';
          if (okBox) okBox.style.display = 'none';

          const name = overlay.querySelector('#reg-name-input').value.trim();
          const username = overlay.querySelector('#reg-username-input').value.trim().toLowerCase();
          const email = overlay.querySelector('#reg-email-input').value.trim().toLowerCase();
          const requested_role = overlay.querySelector('#reg-role-input').value;
          const password = overlay.querySelector('#reg-pass-input').value.trim();
          const confirm = overlay.querySelector('#reg-pass-confirm').value.trim();

          if (password.length < 8) {
            errBox.textContent = isKh ? 'ពាក្យសម្ងាត់ត្រូវតែមានយ៉ាងតិច ៨ តួអក្សរ!' : 'Password must be at least 8 characters long.';
            errBox.style.display = 'block';
            return;
          }
          if (password !== confirm) {
            errBox.textContent = isKh ? 'ពាក្យសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ!' : 'Passwords do not match.';
            errBox.style.display = 'block';
            return;
          }

          if (submitBtn) submitBtn.disabled = true;
          let res = await ServerAuthClient.registerAccount({ name, username, email, password, requested_role });
          if (res && res.serverUnavailable && typeof onLocalFallback === 'function') {
            res = await onLocalFallback({ name, username, email, password, requested_role });
          }
          if (submitBtn) submitBtn.disabled = false;

          if (!res || !res.ok) {
            errBox.textContent = (res && res.error) || (isKh ? 'មិនអាចចុះឈ្មោះបានទេ។' : 'Unable to submit registration.');
            errBox.style.display = 'block';
            return;
          }

          okBox.textContent = isKh
            ? `✅ បានផ្ញើសំណើចុះឈ្មោះសម្រាប់ @${username} រួចរាល់! សូមរង់ចាំ Super Admin អនុម័តលើ Dashboard មុនពេលចូលប្រព័ន្ធ។`
            : `✅ Registration submitted for @${username}! Please wait for Super Admin approval on the Dashboard before signing in.`;
          okBox.style.display = 'block';
          form.reset();
          if (typeof onSubmitted === 'function') onSubmitted(res.registration);
        };
      }
    }
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.ServerAuthClient = ServerAuthClient;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ServerAuthClient };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
