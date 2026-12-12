/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - RECEIPT & INVOICE PRINT MODAL
   Clean printable thermal receipt (80mm) and A4 invoice format.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';

export class ReceiptModal {
  constructor() {
    this.modalEl = null;
    this.currentInvoice = null;
    this.init();
  }

  init() {
    let el = document.getElementById('receipt-modal-overlay');
    if (!el) {
      el = document.createElement('div');
      el.id = 'receipt-modal-overlay';
      el.className = 'modal-overlay';
      document.body.appendChild(el);
    }
    this.modalEl = el;

    // Create print container if not in DOM
    let printArea = document.getElementById('receipt-print-area');
    if (!printArea) {
      printArea = document.createElement('div');
      printArea.id = 'receipt-print-area';
      document.body.appendChild(printArea);
    }
  }

  open(invoice) {
    this.currentInvoice = invoice;
    this.render();
    this.modalEl.classList.add('active');
  }

  close() {
    this.modalEl.classList.remove('active');
  }

  render() {
    if (!this.currentInvoice) return;
    const inv = this.currentInvoice;
    const settings = store.settings;
    const isKhmer = i18n.getLanguage() === 'kh';

    const itemsHtml = inv.items.map(item => {
      let dimensionLine = '';
      if (item.pricing_type === 'AREA_BASED' && item.width_meters && item.height_meters) {
        dimensionLine = `<div style="font-size: 10px; color: #64748b;">[${item.width_meters}m × ${item.height_meters}m = ${item.area_sqm}m² @ $${item.rate_usd}/m²]</div>`;
      }
      return `
        <tr>
          <td style="padding: 4px 0;">
            <div style="font-weight: 600;">${isKhmer ? item.product_name_kh : item.product_name_en}</div>
            ${dimensionLine}
          </td>
          <td style="text-align: center; padding: 4px 0;">${item.quantity}</td>
          <td style="text-align: right; padding: 4px 0;">$${item.unit_price_usd.toFixed(2)}</td>
          <td style="text-align: right; padding: 4px 0; font-weight: 700;">$${item.subtotal_usd.toFixed(2)}</td>
        </tr>
      `;
    }).join('');

    const receiptMarkup = `
      <div class="receipt-thermal" style="max-width: 380px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; color: #0f172a; font-size: 12px; border: 1px solid var(--border-color);">
        <div class="receipt-header" style="text-align: center; border-bottom: 1px dashed #cbd5e1; padding-bottom: 12px; margin-bottom: 12px;">
          <div style="font-size: 16px; font-weight: 800; color: #1e293b;">${settings.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម'}</div>
          <div style="font-size: 12px; font-weight: 600; color: #475569;">${settings.shop_name_en || 'CAMBODIA PRINT & FRAME PRO'}</div>
          <div style="font-size: 10.5px; color: #64748b; margin-top: 4px;">${settings.address_kh || ''}</div>
          <div style="font-size: 11px; font-weight: 600; margin-top: 2px;">Tel: ${settings.phone || ''}</div>
        </div>

        <!-- Invoice Meta -->
        <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 4px;">
          <span>${i18n.t('inv_number')}: <strong>${inv.id}</strong></span>
          <span>${new Date(inv.created_at).toLocaleDateString()} ${new Date(inv.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 10px;">
          <span>${i18n.t('pos_customer_name')}: <strong>${inv.customer_name}</strong></span>
          <span>${i18n.t('inv_cashier')}: ${inv.cashier_name ? inv.cashier_name.split('/')[0].trim() : ''}</span>
        </div>

        <!-- Items Table -->
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 12px; font-size: 11.5px;">
          <thead>
            <tr style="border-bottom: 1px solid #cbd5e1; font-size: 10.5px; color: #64748b;">
              <th style="text-align: left; padding-bottom: 4px;">ITEM</th>
              <th style="text-align: center; padding-bottom: 4px;">QTY</th>
              <th style="text-align: right; padding-bottom: 4px;">PRICE</th>
              <th style="text-align: right; padding-bottom: 4px;">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <!-- Totals & Balances -->
        <div style="border-top: 1px dashed #cbd5e1; padding-top: 8px; display: flex; flex-direction: column; gap: 4px;">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #64748b;">${i18n.t('pos_subtotal')}:</span>
            <span>$${inv.subtotal_usd.toFixed(2)}</span>
          </div>

          ${inv.discount_usd > 0 ? `
            <div style="display: flex; justify-content: space-between; color: #ef4444;">
              <span>${i18n.t('pos_discount')}:</span>
              <span>-$${inv.discount_usd.toFixed(2)}</span>
            </div>
          ` : ''}

          <div style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 800; border-top: 1px solid #e2e8f0; padding-top: 6px;">
            <span>${i18n.t('pos_grand_total')}:</span>
            <span>$${inv.grand_total_usd.toFixed(2)}</span>
          </div>
          <div style="text-align: right; font-size: 11px; color: #64748b; font-weight: 600;">
            ≈ ${i18n.formatKHR(inv.grand_total_usd, inv.exchange_rate)}
          </div>

          <div style="display: flex; justify-content: space-between; font-weight: 600; margin-top: 4px;">
            <span>${i18n.t('pos_deposit')} / Paid:</span>
            <span>$${inv.paid_amount_usd.toFixed(2)}</span>
          </div>

          <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: ${inv.balance_due_usd > 0 ? '#ef4444' : '#10b981'};">
            <span>${i18n.t('pos_balance_due')}:</span>
            <span>$${inv.balance_due_usd.toFixed(2)} (${i18n.formatKHR(inv.balance_due_usd, inv.exchange_rate)})</span>
          </div>
        </div>

        <!-- Footer -->
        <div style="text-align: center; margin-top: 16px; border-top: 1px dashed #cbd5e1; padding-top: 10px; font-size: 10.5px; color: #64748b;">
          <div>${settings.invoice_footer_kh || 'សូមអរគុណ!'}</div>
          <div>${settings.invoice_footer_en || 'Thank you for your business!'}</div>
        </div>
      </div>
    `;

    // Also populate the print container for window.print()
    const printArea = document.getElementById('receipt-print-area');
    if (printArea) {
      printArea.innerHTML = receiptMarkup;
    }

    this.modalEl.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div class="modal-title">🧾 ${i18n.t('inv_reprint')}</div>
          <button class="modal-close-btn" id="btn-close-receipt">✕</button>
        </div>

        <div class="modal-body" style="background-color: var(--bg-surface-alt); padding: 16px;">
          ${receiptMarkup}
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-done-receipt">${i18n.t('btn_close')}</button>
          <button class="btn btn-primary" id="btn-trigger-print">
            <span>🖨️ ${i18n.t('inv_print_receipt')}</span>
          </button>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const closeBtn = this.modalEl.querySelector('#btn-close-receipt');
    const doneBtn = this.modalEl.querySelector('#btn-done-receipt');
    if (closeBtn) closeBtn.onclick = () => this.close();
    if (doneBtn) doneBtn.onclick = () => this.close();

    const printBtn = this.modalEl.querySelector('#btn-trigger-print');
    if (printBtn) {
      printBtn.onclick = () => {
        window.print();
      };
    }
  }
}
