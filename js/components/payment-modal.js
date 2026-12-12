/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - PAYMENT & CHECKOUT MODAL
   Supports Cash, KHQR, Unpaid, partial deposits, and change calculation.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';

export class PaymentModal {
  constructor(onSuccess) {
    this.modalEl = null;
    this.onSuccess = onSuccess;
    this.paymentMethod = 'CASH';
    this.amountReceived = 0;
    this.init();
  }

  init() {
    let el = document.getElementById('payment-modal-overlay');
    if (!el) {
      el = document.createElement('div');
      el.id = 'payment-modal-overlay';
      el.className = 'modal-overlay';
      document.body.appendChild(el);
    }
    this.modalEl = el;
  }

  open() {
    const totals = store.getCartTotals();
    this.paymentMethod = store.cart.payment_method || 'CASH';
    this.amountReceived = store.cart.deposit_usd > 0 ? store.cart.deposit_usd : totals.grand_total_usd;
    this.render();
    this.modalEl.classList.add('active');
  }

  close() {
    this.modalEl.classList.remove('active');
  }

  render() {
    const totals = store.getCartTotals();
    const exchangeRate = store.settings.exchange_rate_khr || 4100;
    const grandUSD = totals.grand_total_usd;
    const grandKHR = i18n.formatKHR(grandUSD, exchangeRate);

    const receivedUSD = parseFloat(this.amountReceived) || 0;
    const isOverpaid = receivedUSD > grandUSD;
    const changeUSD = isOverpaid ? Math.round((receivedUSD - grandUSD) * 100) / 100 : 0;
    const changeKHR = i18n.formatKHR(changeUSD, exchangeRate);

    // If customer pays less, it's a deposit
    const depositUSD = isOverpaid ? grandUSD : receivedUSD;
    const balanceUSD = Math.max(0, Math.round((grandUSD - depositUSD) * 100) / 100);
    const balanceKHR = i18n.formatKHR(balanceUSD, exchangeRate);

    this.modalEl.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div class="modal-title" style="display: flex; align-items: center; gap: 8px;">
            <span>💵</span>
            <span>${i18n.t('pay_title')}</span>
          </div>
          <button class="modal-close-btn" id="btn-close-pay">✕</button>
        </div>

        <div class="modal-body" style="display: flex; flex-direction: column; gap: 16px;">
          <!-- Grand Total Display Card -->
          <div style="background: linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(6, 182, 212, 0.08) 100%); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 18px; text-align: center; box-shadow: var(--shadow-xs);">
            <div class="text-muted" style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">${i18n.t('pos_grand_total')}</div>
            <div style="font-size: 36px; font-weight: 900; color: var(--primary-600); letter-spacing: -0.5px; line-height: 1.15; margin: 4px 0;">$${grandUSD.toFixed(2)}</div>
            <div style="font-size: 14px; font-weight: 700; color: var(--text-muted);">${grandKHR}</div>
          </div>

          <!-- Payment Method Selectable Cards -->
          <div class="form-group">
            <label class="form-label" style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">${i18n.t('pos_payment_method')}</label>
            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
              <div class="pay-method-card ${this.paymentMethod === 'CASH' ? 'active' : ''}" id="pay-meth-cash" style="padding: 12px 8px; border-radius: var(--radius-md); border: 2px solid ${this.paymentMethod === 'CASH' ? 'var(--primary-500)' : 'var(--border-color)'}; background: ${this.paymentMethod === 'CASH' ? 'var(--primary-50)' : 'var(--bg-surface-alt)'}; cursor: pointer; text-align: center; transition: all var(--transition-fast); user-select: none;">
                <div style="font-size: 24px; margin-bottom: 2px;">💵</div>
                <div style="font-weight: 700; font-size: 13px; color: var(--text-main);">${i18n.t('pay_method_cash').split('(')[0].trim()}</div>
                <div style="font-size: 10.5px; color: var(--text-muted); font-weight: 600;">USD / KHR</div>
              </div>

              <div class="pay-method-card ${this.paymentMethod === 'KHQR_TRANSFER' ? 'active' : ''}" id="pay-meth-khqr" style="padding: 12px 8px; border-radius: var(--radius-md); border: 2px solid ${this.paymentMethod === 'KHQR_TRANSFER' ? 'var(--primary-500)' : 'var(--border-color)'}; background: ${this.paymentMethod === 'KHQR_TRANSFER' ? 'var(--primary-50)' : 'var(--bg-surface-alt)'}; cursor: pointer; text-align: center; transition: all var(--transition-fast); user-select: none;">
                <div style="font-size: 24px; margin-bottom: 2px;">📲</div>
                <div style="font-weight: 700; font-size: 13px; color: var(--text-main);">KHQR Scan</div>
                <div style="font-size: 10.5px; color: var(--text-muted); font-weight: 600;">Bakong / Bank</div>
              </div>

              <div class="pay-method-card ${this.paymentMethod === 'UNPAID' ? 'active' : ''}" id="pay-meth-unpaid" style="padding: 12px 8px; border-radius: var(--radius-md); border: 2px solid ${this.paymentMethod === 'UNPAID' ? 'var(--danger)' : 'var(--border-color)'}; background: ${this.paymentMethod === 'UNPAID' ? 'var(--danger-bg)' : 'var(--bg-surface-alt)'}; cursor: pointer; text-align: center; transition: all var(--transition-fast); user-select: none;">
                <div style="font-size: 24px; margin-bottom: 2px;">⏳</div>
                <div style="font-weight: 700; font-size: 13px; color: ${this.paymentMethod === 'UNPAID' ? 'var(--danger)' : 'var(--text-main)'};">${i18n.t('pay_method_unpaid').split('/')[0].trim()}</div>
                <div style="font-size: 10.5px; color: var(--text-muted); font-weight: 600;">Debtor Credit</div>
              </div>
            </div>
          </div>

          <!-- Amount Received Input -->
          <div class="form-group">
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px;">
              <label class="form-label" style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin: 0;">
                ${i18n.t('pay_amount_received')} ($)
              </label>
              <span class="text-muted" style="font-size: 11.5px; font-weight: 500;">Deposit / Initial Payment</span>
            </div>
            <div style="position: relative;">
              <span style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 20px; font-weight: 800; color: var(--primary-600);">$</span>
              <input type="number" step="0.01" min="0" class="form-input font-bold text-xl" id="pay-received-input" value="${this.amountReceived}" style="padding-left: 36px; height: 50px; font-size: 22px;">
            </div>
          </div>

          <!-- Quick Cash Chips -->
          <div>
            <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">Quick Presets:</div>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="exact" style="font-weight: 800; border-color: var(--primary-300); color: var(--primary-700);">⚡ Exact ($${grandUSD.toFixed(2)})</button>
              <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="5">$5</button>
              <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="10">$10</button>
              <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="20">$20</button>
              <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="50">$50</button>
              <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="100">$100</button>
              <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="0" style="color: var(--danger); font-weight: 700;">$0 (Credit/Unpaid)</button>
            </div>
          </div>

          <!-- Change or Balance Due Callout Banner -->
          <div style="background-color: var(--bg-surface-alt); border-radius: var(--radius-md); padding: 14px 16px; border: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 8px;">
            ${changeUSD > 0 ? `
              <div style="display: flex; justify-content: space-between; align-items: center; color: var(--success); font-weight: 800;">
                <span style="display: flex; align-items: center; gap: 6px;">
                  <span style="font-size: 16px;">✓</span>
                  <span>${i18n.t('pay_change')}:</span>
                </span>
                <span style="font-size: 18px; font-weight: 900;">+$${changeUSD.toFixed(2)} <span style="font-size: 12px; font-weight: 600;">(${changeKHR})</span></span>
              </div>
            ` : ''}

            ${balanceUSD > 0 ? `
              <div style="display: flex; justify-content: space-between; align-items: center; color: var(--danger); font-weight: 800;">
                <span style="display: flex; align-items: center; gap: 6px;">
                  <span style="font-size: 16px;">⚠️</span>
                  <span>${i18n.t('pos_balance_due')} (Debtor):</span>
                </span>
                <span style="font-size: 18px; font-weight: 900;">$${balanceUSD.toFixed(2)} <span style="font-size: 12px; font-weight: 600;">(${balanceKHR})</span></span>
              </div>
            ` : (changeUSD <= 0 ? `
              <div style="display: flex; justify-content: space-between; align-items: center; color: var(--success); font-weight: 700;">
                <span style="display: flex; align-items: center; gap: 6px;">
                  <span>✓</span>
                  <span>Payment Status:</span>
                </span>
                <span class="badge badge-success" style="font-size: 12px; padding: 4px 10px;">Fully Settled (100%)</span>
              </div>
            ` : '')}
          </div>
        </div>

        <div class="modal-footer" style="display: grid; grid-template-columns: 1fr 2fr; gap: 10px;">
          <button class="btn btn-secondary btn-lg" id="btn-cancel-pay">${i18n.t('pay_cancel_btn')}</button>
          <button class="btn btn-success btn-lg" id="btn-confirm-checkout" style="height: 48px; font-size: 15.5px; font-weight: 800; background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
            <span>✓ ${i18n.t('pay_confirm_btn')}</span>
          </button>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const closeBtn = this.modalEl.querySelector('#btn-close-pay');
    const cancelBtn = this.modalEl.querySelector('#btn-cancel-pay');
    if (closeBtn) closeBtn.onclick = () => this.close();
    if (cancelBtn) cancelBtn.onclick = () => this.close();

    const methCash = this.modalEl.querySelector('#pay-meth-cash');
    const methKhqr = this.modalEl.querySelector('#pay-meth-khqr');
    const methUnpaid = this.modalEl.querySelector('#pay-meth-unpaid');

    if (methCash) {
      methCash.onclick = () => {
        this.paymentMethod = 'CASH';
        store.setCartPaymentMethod('CASH');
        this.render();
      };
    }
    if (methKhqr) {
      methKhqr.onclick = () => {
        this.paymentMethod = 'KHQR_TRANSFER';
        store.setCartPaymentMethod('KHQR_TRANSFER');
        this.render();
      };
    }
    if (methUnpaid) {
      methUnpaid.onclick = () => {
        this.paymentMethod = 'UNPAID';
        store.setCartPaymentMethod('UNPAID');
        this.amountReceived = 0;
        this.render();
      };
    }

    const recInput = this.modalEl.querySelector('#pay-received-input');
    if (recInput) {
      recInput.oninput = () => {
        this.amountReceived = parseFloat(recInput.value) || 0;
      };
      recInput.onblur = () => {
        this.render();
      };
    }

    this.modalEl.querySelectorAll('[data-quick]').forEach(btn => {
      btn.onclick = () => {
        const val = btn.getAttribute('data-quick');
        const totals = store.getCartTotals();
        if (val === 'exact') {
          this.amountReceived = totals.grand_total_usd;
        } else {
          this.amountReceived = parseFloat(val) || 0;
        }
        this.render();
      };
    });

    const confirmBtn = this.modalEl.querySelector('#btn-confirm-checkout');
    if (confirmBtn) {
      confirmBtn.onclick = () => {
        const totals = store.getCartTotals();
        const receivedUSD = parseFloat(this.amountReceived) || 0;
        const depositToCommit = Math.min(totals.grand_total_usd, receivedUSD);

        store.setCartDeposit(depositToCommit);
        store.setCartPaymentMethod(this.paymentMethod);

        const result = store.completeSale();
        if (!result.success) {
          if (result.reason === 'INSUFFICIENT_STOCK') {
            window.dispatchEvent(new CustomEvent('printpro:show-stock-error', {
              detail: { errors: result.errors }
            }));
          } else if (result.reason === 'CART_EMPTY') {
            alert(i18n.t('val_cart_empty'));
          }
          return;
        }

        this.close();
        if (this.onSuccess) {
          this.onSuccess(result.invoice);
        }
      };
    }
  }
}
