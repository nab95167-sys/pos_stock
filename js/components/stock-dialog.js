/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - INSUFFICIENT STOCK DIALOG
   Displays clear bilingual breakdown of required vs available inventory.
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';

export class StockDialog {
  constructor() {
    this.modalEl = null;
    this.init();
  }

  init() {
    let el = document.getElementById('stock-dialog-overlay');
    if (!el) {
      el = document.createElement('div');
      el.id = 'stock-dialog-overlay';
      el.className = 'modal-overlay';
      document.body.appendChild(el);
    }
    this.modalEl = el;

    window.addEventListener('printpro:show-stock-error', (e) => {
      this.open(e.detail.errors);
    });
  }

  open(errors = []) {
    this.render(errors);
    this.modalEl.classList.add('active');
  }

  close() {
    this.modalEl.classList.remove('active');
  }

  render(errors) {
    const isKhmer = i18n.getLanguage() === 'kh';

    const errorRows = errors.map(err => `
      <div style="background-color: var(--danger-bg); border: 1px solid var(--danger-border); border-radius: var(--radius-md); padding: 12px; display: flex; flex-direction: column; gap: 4px;">
        <div style="font-weight: 700; color: var(--danger); font-size: 13.5px;">
          ${isKhmer ? err.name_kh : err.name_en}
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 12.5px; color: var(--text-main);">
          <span>${i18n.t('val_required_qty')} <strong>${err.required_qty} ${err.unit}</strong></span>
          <span style="color: var(--danger); font-weight: 700;">${i18n.t('val_available_qty')} ${err.available_qty} ${err.unit}</span>
        </div>
      </div>
    `).join('');

    this.modalEl.innerHTML = `
      <div class="modal-dialog sm">
        <div class="modal-header" style="background-color: var(--danger-bg); border-bottom-color: var(--danger-border);">
          <div class="modal-title" style="color: var(--danger); display: flex; align-items: center; gap: 8px;">
            <span>⚠️</span>
            <span>${i18n.t('val_insufficient_stock')}</span>
          </div>
          <button class="modal-close-btn" id="btn-close-stock-diag">✕</button>
        </div>

        <div class="modal-body" style="display: flex; flex-direction: column; gap: 12px;">
          <div class="text-muted" style="font-size: 12.5px;">
            ${isKhmer 
              ? 'មិនអាចបញ្ចប់ការលក់បានឡើយ ព្រោះបរិមាណសម្ភារៈក្នុងស្តុកមិនគ្រប់គ្រាន់។ សូមពិនិត្យមើលខាងក្រោម៖'
              : 'Cannot complete sale because current material inventory is lower than required. Please review details below:'}
          </div>

          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${errorRows}
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary w-full" id="btn-dismiss-stock-diag">
            ${i18n.t('btn_close')}
          </button>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const closeBtn = this.modalEl.querySelector('#btn-close-stock-diag');
    const dismissBtn = this.modalEl.querySelector('#btn-dismiss-stock-diag');
    if (closeBtn) closeBtn.onclick = () => this.close();
    if (dismissBtn) dismissBtn.onclick = () => this.close();
  }
}
