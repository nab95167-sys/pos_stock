/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - USER / CASHIER PIN SWITCH MODAL
   Fast touch keypad for PIN verification and cashier switching.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { AuthService } from '../services/auth-service.js';

export class UserSwitchModal {
  constructor() {
    this.modalEl = null;
    this.enteredPin = '';
    this.selectedUserId = null;
    this.init();
  }

  init() {
    let el = document.getElementById('user-switch-overlay');
    if (!el) {
      el = document.createElement('div');
      el.id = 'user-switch-overlay';
      el.className = 'modal-overlay';
      document.body.appendChild(el);
    }
    this.modalEl = el;

    window.addEventListener('printpro:open-user-switch', () => {
      this.open();
    });
  }

  open() {
    this.enteredPin = '';
    this.selectedUserId = store.currentUser ? store.currentUser.id : null;
    this.render();
    this.modalEl.classList.add('active');
  }

  close() {
    this.modalEl.classList.remove('active');
  }

  render() {
    const users = store.users.filter(u => u.active);
    const pinDots = '●'.repeat(this.enteredPin.length) + '○'.repeat(Math.max(0, 4 - this.enteredPin.length));

    this.modalEl.innerHTML = `
      <div class="modal-dialog sm">
        <div class="modal-header">
          <div class="modal-title">🔐 ${i18n.t('switch_user')}</div>
          <button class="modal-close-btn" id="btn-close-userswitch">✕</button>
        </div>

        <div class="modal-body" style="display: flex; flex-direction: column; gap: 16px;">
          <!-- Staff User Selection List -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
            ${users.map(u => `
              <div class="user-select-card ${this.selectedUserId === u.id ? 'active' : ''}" 
                   data-uid="${u.id}"
                   style="border: 2px solid ${this.selectedUserId === u.id ? 'var(--primary-500)' : 'var(--border-color)'}; 
                          background-color: ${this.selectedUserId === u.id ? 'var(--primary-50)' : 'var(--bg-surface)'}; 
                          border-radius: var(--radius-md); padding: 10px; cursor: pointer; text-align: center; transition: all 0.15s ease;">
                <div style="font-weight: 700; font-size: 13px; color: var(--text-main);">${u.name.split('/')[0]}</div>
                <div style="font-size: 10px; font-weight: 600; color: var(--primary-600);">${i18n.t(`role_${u.role}`)}</div>
              </div>
            `).join('')}
          </div>

          <!-- PIN Display -->
          <div style="text-align: center; background-color: var(--bg-surface-alt); border-radius: var(--radius-md); padding: 14px; border: 1px solid var(--border-color);">
            <div class="text-muted" style="font-size: 11.5px; font-weight: 600; margin-bottom: 6px;">${i18n.t('enter_pin')}</div>
            <div style="font-size: 28px; letter-spacing: 10px; font-weight: 800; color: var(--primary-600);">${pinDots}</div>
          </div>

          <!-- Numeric Touch Keypad -->
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `
              <button type="button" class="btn btn-secondary text-xl font-bold" data-key="${n}" style="height: 48px;">${n}</button>
            `).join('')}
            <button type="button" class="btn btn-secondary text-sm font-semibold" data-key="clear" style="height: 48px;">Clear</button>
            <button type="button" class="btn btn-secondary text-xl font-bold" data-key="0" style="height: 48px;">0</button>
            <button type="button" class="btn btn-secondary text-lg font-bold" data-key="backspace" style="height: 48px;">⌫</button>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary w-full" id="btn-cancel-userswitch">${i18n.t('btn_cancel')}</button>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const closeBtn = this.modalEl.querySelector('#btn-close-userswitch');
    const cancelBtn = this.modalEl.querySelector('#btn-cancel-userswitch');
    if (closeBtn) closeBtn.onclick = () => this.close();
    if (cancelBtn) cancelBtn.onclick = () => this.close();

    this.modalEl.querySelectorAll('.user-select-card').forEach(card => {
      card.onclick = () => {
        this.selectedUserId = card.getAttribute('data-uid');
        this.render();
      };
    });

    this.modalEl.querySelectorAll('[data-key]').forEach(btn => {
      btn.onclick = () => {
        const key = btn.getAttribute('data-key');
        if (key === 'clear') {
          this.enteredPin = '';
        } else if (key === 'backspace') {
          this.enteredPin = this.enteredPin.slice(0, -1);
        } else if (this.enteredPin.length < 6) {
          this.enteredPin += key;
        }

        this.render();

        // Check PIN when length matches user's PIN
        if (this.enteredPin.length >= 4) {
          this.attemptPinSwitch();
        }
      };
    });
  }

  attemptPinSwitch() {
    const res = AuthService.switchUserWithPin(this.enteredPin);
    if (res.success) {
      this.close();
      window.dispatchEvent(new CustomEvent('printpro:notify', {
        detail: { message: `Logged in as ${res.user.name}`, type: 'success' }
      }));
    } else {
      setTimeout(() => {
        alert(res.message);
        this.enteredPin = '';
        this.render();
      }, 100);
    }
  }
}
