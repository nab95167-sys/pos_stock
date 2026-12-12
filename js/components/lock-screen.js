/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - TERMINAL LOCK SCREEN COMPONENT
   Guards POS terminal from unauthorized access with PIN unlock.
   Hardened with Salted SHA-256 and Brute-Force Rate Limiting Lockout Defense.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { AuthService } from '../services/auth-service.js';
import { SecurityUtil, BruteForceDefender } from '../utils/crypto.js';

export class LockScreen {
  constructor() {
    this.overlayEl = null;
    this.enteredPin = '';
    this.selectedUserId = null;
    this.clockInterval = null;
    this.lockoutInterval = null;
    this.init();
  }

  init() {
    let el = document.getElementById('terminal-lock-screen');
    if (!el) {
      el = document.createElement('div');
      el.id = 'terminal-lock-screen';
      el.className = 'terminal-lock-overlay';
      document.body.appendChild(el);
    }
    this.overlayEl = el;

    window.addEventListener('printpro:terminal-locked', () => {
      this.show();
    });

    window.addEventListener('printpro:terminal-unlocked', () => {
      this.hide();
    });

    if (AuthService.isLocked || !store.currentUser) {
      this.show();
    }
  }

  show() {
    this.enteredPin = '';
    this.selectedUserId = store.currentUser ? store.currentUser.id : null;
    this.render();
    this.overlayEl.classList.add('active');

    if (!this.clockInterval) {
      this.clockInterval = setInterval(() => this.updateClock(), 1000);
    }
    this.checkLockoutTimer();
  }

  hide() {
    this.overlayEl.classList.remove('active');
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
      this.clockInterval = null;
    }
    if (this.lockoutInterval) {
      clearInterval(this.lockoutInterval);
      this.lockoutInterval = null;
    }
  }

  updateClock() {
    const timeEl = this.overlayEl.querySelector('#lock-clock-time');
    const dateEl = this.overlayEl.querySelector('#lock-clock-date');
    if (timeEl && dateEl) {
      const now = new Date();
      timeEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      dateEl.textContent = now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
  }

  checkLockoutTimer() {
    const remaining = BruteForceDefender.isLockedOut();
    const alertBox = this.overlayEl.querySelector('#lock-lockout-alert');
    const timerSpan = this.overlayEl.querySelector('#lock-lockout-timer');
    const submitBtn = this.overlayEl.querySelector('#lock-btn-submit');
    const keyBtns = this.overlayEl.querySelectorAll('.lock-key');

    if (remaining > 0) {
      if (alertBox) alertBox.style.display = 'block';
      if (timerSpan) timerSpan.textContent = `${remaining}s`;
      if (submitBtn) submitBtn.disabled = true;
      keyBtns.forEach(btn => btn.disabled = true);

      if (!this.lockoutInterval) {
        this.lockoutInterval = setInterval(() => {
          const rem = BruteForceDefender.isLockedOut();
          if (rem > 0) {
            if (timerSpan) timerSpan.textContent = `${rem}s`;
          } else {
            clearInterval(this.lockoutInterval);
            this.lockoutInterval = null;
            if (alertBox) alertBox.style.display = 'none';
            if (submitBtn) submitBtn.disabled = false;
            keyBtns.forEach(btn => btn.disabled = false);
            const errEl = this.overlayEl.querySelector('#lock-error-msg');
            if (errEl) errEl.style.display = 'none';
          }
        }, 1000);
      }
      return true;
    } else {
      if (alertBox) alertBox.style.display = 'none';
      if (submitBtn) submitBtn.disabled = false;
      keyBtns.forEach(btn => btn.disabled = false);
      if (this.lockoutInterval) {
        clearInterval(this.lockoutInterval);
        this.lockoutInterval = null;
      }
      return false;
    }
  }

  render() {
    const isKhmer = i18n.getLanguage() === 'kh';
    const users = store.users.filter(u => u.active);
    const selectedUser = users.find(u => u.id === this.selectedUserId) || users[0];

    this.overlayEl.innerHTML = `
      <div class="lock-screen-container">
        <!-- Top Branding & Live Clock -->
        <div class="lock-screen-header">
          <div class="lock-logo-badge">🖨️</div>
          <div style="text-align: center;">
            <div class="lock-shop-title-kh">
              ${isKhmer ? SecurityUtil.escapeHtml(store.settings.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម ប្រូ') : SecurityUtil.escapeHtml(store.settings.shop_name_en || 'Cambodia Print & Frame Pro')}
            </div>
            <div class="lock-shop-title-en">POS Terminal & Security Hub</div>
            <div class="lock-shop-tagline">
              <span>🇰🇭 បោះពុម្ព</span> • <span>🖼️ ស៊ុមរូប</span> • <span>📢 បដា</span> • <span>✨ អាគ្រីលីក</span>
            </div>
          </div>

          <div class="lock-clock-pill">
            <div id="lock-clock-time" class="lock-clock-time">--:--:--</div>
            <div id="lock-clock-date" class="lock-clock-date">Loading...</div>
          </div>
        </div>

        <!-- Lock Card -->
        <div class="lock-card" id="terminal-lock-card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 20px;">🔒</span>
              <div>
                <div style="font-size: 14px; font-weight: 800; color: var(--text-main);">${i18n.t('terminal_locked')}</div>
                <div style="font-size: 11px; color: var(--text-muted);">${i18n.t('terminal_locked_desc')}</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="lock-lang-toggle" style="font-weight: 700; font-size: 11.5px; border-radius: 9999px;">
              🌐 ${isKhmer ? 'English' : 'ភាសាខ្មែរ'}
            </button>
          </div>

          <!-- Lockout Alert Banner -->
          <div id="lock-lockout-alert" style="display: none; background: rgba(239, 68, 68, 0.15); border: 1px solid var(--danger); border-radius: var(--radius-md); padding: 10px 14px; margin-bottom: 12px; font-size: 12px; color: var(--danger); font-weight: 600; text-align: center;">
            ⛔ ${isKhmer ? 'ប្រព័ន្ធត្រូវបានចាក់សោរបណ្ដោះអាសន្នដោយសារបញ្ចូលលេខកូដខុសច្រើនដង។' : 'Terminal locked due to excessive failed attempts.'}
            <div style="font-size: 13px; font-weight: 800; margin-top: 4px;">
              ${isKhmer ? 'សូមរង់ចាំ៖' : 'Wait:'} <span id="lock-lockout-timer" style="font-family: monospace;">60s</span>
            </div>
          </div>

          <!-- Dynamic Error Alert -->
          <div id="lock-error-msg" style="display: none; background: rgba(245, 158, 11, 0.12); border: 1px solid var(--warning); border-radius: var(--radius-md); padding: 8px 12px; margin-bottom: 10px; font-size: 12px; color: var(--warning); font-weight: 600; text-align: center;">
          </div>

          <!-- Staff Cards Selection (No Credential Leaks in DOM) -->
          <div style="margin-bottom: 14px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <label style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
                ${isKhmer ? 'ជ្រើសរើសគណនីបុគ្គលិក' : 'Select Staff Account'}
              </label>
              <span style="font-size: 11px; color: var(--primary-600); font-weight: 700;">
                👤 ${selectedUser ? SecurityUtil.escapeHtml(selectedUser.name.split('/')[0]) : ''}
              </span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
              ${users.map(u => {
                const isSelected = (this.selectedUserId ? this.selectedUserId === u.id : u.role === 'SUPER_ADMIN');
                const roleBadge = i18n.t(`role_${u.role}`);
                const icon = u.role === 'SUPER_ADMIN' ? '👑' : (u.role === 'ADMIN' ? '🛡️' : (u.role === 'CASHIER' ? '💼' : '📦'));
                return `
                  <div class="user-select-card ${isSelected ? 'active' : ''}" data-uid="${u.id}">
                    <div class="user-avatar-circle" style="background: linear-gradient(135deg, var(--primary-600), #06b6d4); color: white;">
                      ${icon}
                    </div>
                    <div style="flex: 1; min-width: 0;">
                      <div style="font-weight: 800; font-size: 12.5px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${SecurityUtil.escapeHtml(u.name.split('/')[0])}
                      </div>
                      <div style="font-size: 10px; color: var(--text-muted); font-weight: 600;">
                        ${roleBadge}
                      </div>
                    </div>
                    <div class="user-select-check">✓</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Interactive Visual PIN Display -->
          <div style="margin-bottom: 12px;">
            <div class="pin-display-wrapper">
              <div class="pin-dots-row">
                ${[0, 1, 2, 3].map(i => `
                  <span class="pin-circle-dot ${i < this.enteredPin.length ? 'filled' : ''}"></span>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Touch Keypad -->
          <div class="login-touch-keypad">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `
              <button type="button" class="login-key-btn lock-key" data-key="${n}">${n}</button>
            `).join('')}
            <button type="button" class="login-key-btn key-clear lock-key" data-key="clear">Clear</button>
            <button type="button" class="login-key-btn lock-key" data-key="0">0</button>
            <button type="button" class="login-key-btn key-backspace lock-key" data-key="backspace">⌫</button>
          </div>

          <!-- Unlock Button -->
          <button type="button" id="lock-btn-submit" class="login-unlock-btn" style="margin-top: 10px;">
            <span>🔓</span>
            <span>${isKhmer ? 'ដោះសោរបញ្ជរ POS' : 'Unlock POS Terminal'}</span>
          </button>
        </div>
      </div>
    `;

    this.updateClock();
    this.bindEvents();
    this.checkLockoutTimer();
  }

  bindEvents() {
    const langBtn = this.overlayEl.querySelector('#lock-lang-toggle');
    if (langBtn) {
      langBtn.onclick = () => {
        const nextLang = i18n.getLanguage() === 'kh' ? 'en' : 'kh';
        i18n.setLanguage(nextLang);
        this.render();
      };
    }

    this.overlayEl.querySelectorAll('.user-select-card').forEach(card => {
      card.onclick = () => {
        this.overlayEl.querySelectorAll('.user-select-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        this.selectedUserId = card.getAttribute('data-uid');
        this.enteredPin = '';
        this.updateDotsOnly();
        const errEl = this.overlayEl.querySelector('#lock-error-msg');
        if (errEl) errEl.style.display = 'none';
      };
    });

    this.overlayEl.querySelectorAll('.lock-key').forEach(btn => {
      btn.onclick = () => {
        if (this.checkLockoutTimer()) return;
        const key = btn.getAttribute('data-key');
        if (key === 'clear') {
          this.enteredPin = '';
        } else if (key === 'backspace') {
          this.enteredPin = this.enteredPin.slice(0, -1);
        } else if (this.enteredPin.length < 6) {
          this.enteredPin += key;
        }

        this.updateDotsOnly();
        const errEl = this.overlayEl.querySelector('#lock-error-msg');
        if (errEl) errEl.style.display = 'none';

        if (this.enteredPin.length >= 4) {
          this.attemptUnlock();
        }
      };
    });

    const submitBtn = this.overlayEl.querySelector('#lock-btn-submit');
    if (submitBtn) {
      submitBtn.onclick = () => {
        if (this.checkLockoutTimer()) return;
        this.attemptUnlock();
      };
    }
  }

  updateDotsOnly() {
    const dots = this.overlayEl.querySelectorAll('.pin-circle-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < this.enteredPin.length);
    });
  }

  async attemptUnlock() {
    if (this.checkLockoutTimer()) return;

    const isKhmer = i18n.getLanguage() === 'kh';
    const cardEl = this.overlayEl.querySelector('#terminal-lock-card');
    const errEl = this.overlayEl.querySelector('#lock-error-msg');

    if (!this.enteredPin) {
      if (errEl) {
        errEl.textContent = isKhmer ? '⚠️ សូមបញ្ចូលលេខកូដសម្ងាត់ ៤-៦ ខ្ទង់!' : '⚠️ Please enter 4-6 digit security PIN!';
        errEl.style.display = 'block';
      }
      return;
    }

    const res = await AuthService.unlockTerminal(this.enteredPin);
    if (res.success) {
      BruteForceDefender.recordSuccess(res.user.id, res.user.name, res.user.role);
      this.enteredPin = '';
      if (errEl) errEl.style.display = 'none';
      this.hide();
    } else {
      const failResult = BruteForceDefender.recordFailure();

      if (cardEl) {
        cardEl.classList.remove('error-shake');
        void cardEl.offsetWidth;
        cardEl.classList.add('error-shake');
        setTimeout(() => cardEl.classList.remove('error-shake'), 450);
      }

      this.enteredPin = '';
      this.updateDotsOnly();

      if (failResult.locked) {
        this.checkLockoutTimer();
      } else {
        const remainingAttempts = Math.max(0, 5 - failResult.count);
        if (errEl) {
          errEl.textContent = isKhmer 
            ? `⚠️ លេខកូដ PIN មិនត្រឹមត្រូវ! នៅសល់ ${remainingAttempts} ដងទៀតមុនពេលប្រព័ន្ធចាក់សោរ។` 
            : `⚠️ Invalid PIN! ${remainingAttempts} attempts remaining before temporary lockout.`;
          errEl.style.display = 'block';
        }
      }
    }
  }
}
