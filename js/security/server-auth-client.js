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
        this._statusCache = { ok: true, serverAuth: true, configured: true, initialized: true, authenticated: true, user: res.data.user };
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
        this._statusCache = { ok: true, serverAuth: true, configured: true, initialized: true, authenticated: true, user: res.data.user };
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
          this._statusCache = { ok: true, serverAuth: true, configured: true, initialized: true, authenticated: true, user: res.data.user };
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
        return { ok: Boolean(res.ok && res.data && res.data.ok), users: (res.data && res.data.users) || [], error: (res.data && res.data.error) || '' };
      } catch (_) {
        return { ok: false, serverUnavailable: true };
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

    static async requestPasswordReset(identifier) {
      try {
        const res = await this._fetchJson('/api/auth/reset', {
          method: 'POST',
          body: JSON.stringify({ step: 'request', identifier })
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
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.ServerAuthClient = ServerAuthClient;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ServerAuthClient };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
