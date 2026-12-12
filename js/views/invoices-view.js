/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - INVOICES VIEW
   Search, filter, view details, reprint receipts, and void/cancel with stock return.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { ReceiptModal } from '../components/receipt-modal.js';
import { AuthService } from '../services/auth-service.js';

export class InvoicesView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.searchQuery = '';
    this.statusFilter = 'ALL';
    this.receiptModal = new ReceiptModal();
    this.init();
  }

  init() {
    store.on('sale:completed', () => this.render());
    store.on('payment:recorded', () => this.render());
    store.on('invoices:updated', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  render() {
    if (!this.container) return;

    this.container.innerHTML = `
      <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('inv_title')}</h1>
            <p class="text-muted" style="font-size: 13px;">Historical sales invoices, receipts, and payment records</p>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${['ALL', 'PAID', 'PARTIAL', 'UNPAID', 'CANCELLED'].map(st => `
              <button class="btn btn-sm ${this.statusFilter === st ? 'btn-primary' : 'btn-secondary'}" data-filter-status="${st}">
                ${st === 'ALL' ? 'All Invoices' : i18n.t(`inv_status_${st.toLowerCase()}`)}
              </button>
            `).join('')}
          </div>

          <div style="width: 320px;">
            <input type="text" class="form-input" id="invoices-search" placeholder="${i18n.t('inv_search_placeholder')}" value="${this.searchQuery}">
          </div>
        </div>

        <!-- Invoices Table -->
        <div class="table-container" id="invoices-table-container">
          ${this.renderTableContent()}
        </div>
      </div>
    `;

    this.bindEvents();
  }

  renderTableContent() {
    let list = [...store.invoices];
    const query = this.searchQuery.toLowerCase().trim();

    if (this.statusFilter !== 'ALL') {
      list = list.filter(inv => inv.payment_status === this.statusFilter || inv.status === this.statusFilter);
    }

    if (query) {
      list = list.filter(inv =>
        (inv.id && inv.id.toLowerCase().includes(query)) ||
        (inv.customer_name && inv.customer_name.toLowerCase().includes(query)) ||
        (inv.customer_phone && inv.customer_phone.includes(query))
      );
    }

    if (list.length === 0) {
      return `
        <div style="padding: 40px; text-align: center; color: var(--text-muted);">
          No invoices found matching current criteria.
        </div>
      `;
    }

    const exchangeRate = store.settings.exchange_rate_khr || 4100;

    return `
      <table class="app-table">
        <thead>
          <tr>
            <th>${i18n.t('inv_number')}</th>
            <th>${i18n.t('inv_date')}</th>
            <th>${i18n.t('inv_customer')}</th>
            <th>${i18n.t('inv_cashier')}</th>
            <th>${i18n.t('pos_grand_total')}</th>
            <th>Paid</th>
            <th>${i18n.t('pos_balance_due')}</th>
            <th>${i18n.t('inv_status')}</th>
            <th style="text-align: right;">${i18n.t('inv_action')}</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(inv => {
            const isCancelled = inv.status === 'CANCELLED';
            let statusBadge = 'badge-success';
            if (isCancelled) statusBadge = 'badge-neutral';
            else if (inv.payment_status === 'PARTIAL') statusBadge = 'badge-warning';
            else if (inv.payment_status === 'UNPAID') statusBadge = 'badge-danger';

            return `
              <tr style="${isCancelled ? 'opacity: 0.6; text-decoration: line-through;' : ''}">
                <td class="font-bold text-primary">${inv.id}</td>
                <td style="font-size: 11.5px; color: var(--text-muted);">${new Date(inv.created_at).toLocaleDateString()} ${new Date(inv.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                <td>
                  <div class="font-semibold">${inv.customer_name}</div>
                  <div style="font-size: 11px; color: var(--text-muted);">${inv.customer_phone || '-'}</div>
                </td>
                <td>${inv.cashier_name ? inv.cashier_name.split('/')[0].trim() : '-'}</td>
                <td>
                  <div class="font-bold">$${inv.grand_total_usd.toFixed(2)}</div>
                  <div class="text-xs text-muted">≈ ${i18n.formatKHR(inv.grand_total_usd, exchangeRate)}</div>
                </td>
                <td style="color: var(--success); font-weight: 600;">$${inv.paid_amount_usd.toFixed(2)}</td>
                <td class="${inv.balance_due_usd > 0 ? 'text-danger font-bold' : 'text-muted'}">
                  $${inv.balance_due_usd.toFixed(2)}
                </td>
                <td><span class="badge ${statusBadge}">${isCancelled ? i18n.t('inv_status_cancelled') : i18n.t(`inv_status_${inv.payment_status.toLowerCase()}`)}</span></td>
                <td style="text-align: right; text-decoration: none;">
                  <div style="display: inline-flex; gap: 4px;">
                    <button class="btn btn-sm btn-secondary" data-details-id="${inv.id}" title="View Details">👁️</button>
                    <button class="btn btn-sm btn-secondary" data-reprint-id="${inv.id}" title="Reprint">🖨️</button>
                    ${!isCancelled && inv.balance_due_usd > 0 ? `
                      <button class="btn btn-sm btn-primary" data-pay-id="${inv.id}" title="Pay Balance">💵</button>
                    ` : ''}
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;
  }

  bindEvents() {
    this.container.querySelectorAll('[data-filter-status]').forEach(btn => {
      btn.onclick = () => {
        this.statusFilter = btn.getAttribute('data-filter-status');
        this.render();
      };
    });

    const searchInput = this.container.querySelector('#invoices-search');
    if (searchInput) {
      searchInput.oninput = (e) => {
        this.searchQuery = e.target.value;
        const tc = this.container.querySelector('#invoices-table-container');
        if (tc) {
          tc.innerHTML = this.renderTableContent();
          this.bindRowActions();
        }
      };
    }

    this.bindRowActions();
  }

  bindRowActions() {
    this.container.querySelectorAll('[data-details-id]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-details-id');
        const inv = store.invoices.find(i => i.id === id);
        if (inv) this.showInvoiceDetailsModal(inv);
      };
    });

    this.container.querySelectorAll('[data-reprint-id]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-reprint-id');
        const inv = store.invoices.find(i => i.id === id);
        if (inv) this.receiptModal.open(inv);
      };
    });

    this.container.querySelectorAll('[data-pay-id]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-pay-id');
        const inv = store.invoices.find(i => i.id === id);
        if (inv) this.showDebtPaymentDialog(inv);
      };
    });
  }

  showInvoiceDetailsModal(inv) {
    const isKhmer = i18n.getLanguage() === 'kh';
    const exchangeRate = inv.exchange_rate || store.settings.exchange_rate_khr || 4100;
    const canVoid = AuthService.hasPermission('VOID_INVOICE') && inv.status !== 'CANCELLED';

    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog lg">
        <div class="modal-header">
          <div class="modal-title">🧾 ${i18n.t('inv_details_title')} - ${inv.id}</div>
          <button class="modal-close-btn" id="btn-close-invdet">✕</button>
        </div>
        <div class="modal-body" style="display: flex; flex-direction: column; gap: 16px;">
          <!-- Meta Grid -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; background-color: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md);">
            <div>
              <div class="text-xs text-muted">Customer</div>
              <div class="font-bold">${inv.customer_name}</div>
              <div class="text-xs text-muted">${inv.customer_phone || 'No phone'}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Date & Time</div>
              <div class="font-semibold">${new Date(inv.created_at).toLocaleString()}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Cashier</div>
              <div class="font-semibold">${inv.cashier_name}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Payment Status</div>
              <div><span class="badge ${inv.status === 'CANCELLED' ? 'badge-neutral' : 'badge-success'}">${inv.status === 'CANCELLED' ? 'CANCELLED / VOID' : inv.payment_status}</span></div>
            </div>
          </div>

          <!-- Items Table -->
          <div class="table-container" style="border: none;">
            <table class="app-table">
              <thead>
                <tr>
                  <th>Product / Service</th>
                  <th>Dimensions (m²)</th>
                  <th>Quantity</th>
                  <th>Unit Price ($)</th>
                  <th>Subtotal ($)</th>
                </tr>
              </thead>
              <tbody>
                ${inv.items.map(it => `
                  <tr>
                    <td>
                      <div class="font-bold">${isKhmer ? it.product_name_kh : it.product_name_en}</div>
                      <div class="text-xs text-muted">${isKhmer ? it.product_name_en : it.product_name_kh}</div>
                    </td>
                    <td>
                      ${it.pricing_type === 'AREA_BASED' && it.width_meters && it.height_meters ? `
                        <span class="badge badge-info">
                          ${it.width_meters}m × ${it.height_meters}m = ${it.area_sqm} m² (@ $${it.rate_usd}/m²)
                        </span>
                      ` : '<span class="text-muted">—</span>'}
                    </td>
                    <td class="font-semibold">${it.quantity}</td>
                    <td>$${it.unit_price_usd.toFixed(2)}</td>
                    <td class="font-bold text-primary">$${it.subtotal_usd.toFixed(2)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Financial Summary -->
          <div style="border-top: 1px dashed var(--border-color); padding-top: 12px; display: flex; justify-content: flex-end;">
            <div style="width: 260px; display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
              <div style="display: flex; justify-content: space-between;">
                <span class="text-muted">Subtotal:</span>
                <span>$${inv.subtotal_usd.toFixed(2)}</span>
              </div>
              ${inv.discount_usd > 0 ? `
                <div style="display: flex; justify-content: space-between; color: var(--danger);">
                  <span>Discount:</span>
                  <span>-$${inv.discount_usd.toFixed(2)}</span>
                </div>
              ` : ''}
              <div style="display: flex; justify-content: space-between; font-weight: 800; font-size: 15px; border-top: 1px solid var(--border-color); padding-top: 4px;">
                <span>Grand Total:</span>
                <span>$${inv.grand_total_usd.toFixed(2)}</span>
              </div>
              <div style="text-align: right; font-size: 11px; color: var(--text-muted);">
                ≈ ${i18n.formatKHR(inv.grand_total_usd, exchangeRate)}
              </div>
              <div style="display: flex; justify-content: space-between; color: var(--success); font-weight: 600;">
                <span>Paid Amount:</span>
                <span>$${inv.paid_amount_usd.toFixed(2)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-weight: 700; color: ${inv.balance_due_usd > 0 ? 'var(--danger)' : 'var(--text-muted)'};">
                <span>Balance Due:</span>
                <span>$${inv.balance_due_usd.toFixed(2)}</span>
              </div>
            </div>
          </div>

          ${inv.notes ? `
            <div style="font-size: 12px; color: var(--text-muted); background: var(--bg-surface-alt); padding: 8px 12px; border-radius: var(--radius-sm);">
              <strong>Notes:</strong> ${inv.notes}
            </div>
          ` : ''}
        </div>
        <div class="modal-footer" style="justify-content: space-between;">
          <div style="display: flex; gap: 8px;">
            ${canVoid ? `
              <button class="btn btn-warning btn-sm" id="btn-void-this-invoice">
                ⚠️ ${i18n.t('inv_void')}
              </button>
            ` : ''}
            ${AuthService.getRole() === 'SUPER_ADMIN' ? `
              <button class="btn btn-danger btn-sm" id="btn-delete-this-invoice" title="Completely remove invoice and related items from POS and Google Sheets">
                🗑️ Delete Permanently
              </button>
            ` : ''}
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary" id="btn-close-invdet-foot">${i18n.t('btn_close')}</button>
            <button class="btn btn-primary" id="btn-reprint-from-det">🖨️ ${i18n.t('inv_reprint')}</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-invdet').onclick = close;
    dialog.querySelector('#btn-close-invdet-foot').onclick = close;

    dialog.querySelector('#btn-reprint-from-det').onclick = () => {
      close();
      this.receiptModal.open(inv);
    };

    const voidBtn = dialog.querySelector('#btn-void-this-invoice');
    if (voidBtn) {
      voidBtn.onclick = () => {
        const reason = prompt(i18n.t('inv_void_reason') + ':');
        if (!reason || reason.trim() === '') {
          alert('Voiding cancelled: mandatory reason is required.');
          return;
        }

        if (confirm(i18n.t('inv_void_confirm'))) {
          const res = store.voidInvoice(inv.id, reason.trim());
          if (res.success) {
            close();
            this.render();
            alert(`Invoice #${inv.id} has been voided. All linked materials have been returned to inventory and updated in Google Sheets.`);
          } else {
            alert('Failed to void invoice: ' + res.reason);
          }
        }
      };
    }

    const delBtn = dialog.querySelector('#btn-delete-this-invoice');
    if (delBtn) {
      delBtn.onclick = () => {
        const reason = prompt('Permanently delete invoice? Enter audit reason:') || 'Administrative purge';
        if (confirm(`Are you sure you want to permanently delete Invoice #${inv.id}?\nIt will be completely removed from POS and Google Sheets, including its line items and payment records.`)) {
          const res = store.deleteInvoice(inv.id, reason);
          if (res.success) {
            close();
            this.render();
            alert(`Invoice #${inv.id} has been completely removed from POS and Google Sheets.`);
          }
        }
      };
    }
  }

  showDebtPaymentDialog(invoice) {
    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog sm">
        <div class="modal-header">
          <div class="modal-title">💵 ${i18n.t('deb_record_payment')}</div>
          <button class="modal-close-btn" id="btn-close-paydeb">✕</button>
        </div>
        <div class="modal-body">
          <div style="background-color: var(--bg-surface-alt); padding: 12px; border-radius: var(--radius-md); margin-bottom: 12px;">
            <div>Invoice: <strong>${invoice.id}</strong></div>
            <div>Customer: <strong>${invoice.customer_name}</strong></div>
            <div style="color: var(--danger); font-weight: 700; margin-top: 4px;">
              Outstanding Balance: $${invoice.balance_due_usd.toFixed(2)}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('deb_payment_amount')} ($)</label>
            <input type="number" step="0.5" min="0.1" max="${invoice.balance_due_usd}" class="form-input font-bold text-lg" id="debt-pay-amount" value="${invoice.balance_due_usd}">
          </div>

          <div class="form-group">
            <label class="form-label">Method</label>
            <select class="form-select" id="debt-pay-method">
              <option value="CASH">Cash (សាច់ប្រាក់)</option>
              <option value="KHQR_TRANSFER">KHQR Bank Transfer</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Note / Remark</label>
            <input type="text" class="form-input" id="debt-pay-note" placeholder="e.g. Settle remaining balance">
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-paydeb">${i18n.t('btn_cancel')}</button>
          <button class="btn btn-success" id="btn-confirm-paydeb">Save Payment</button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-paydeb').onclick = close;
    dialog.querySelector('#btn-cancel-paydeb').onclick = close;

    dialog.querySelector('#btn-confirm-paydeb').onclick = () => {
      const amount = parseFloat(dialog.querySelector('#debt-pay-amount').value) || 0;
      const method = dialog.querySelector('#debt-pay-method').value;
      const note = dialog.querySelector('#debt-pay-note').value;

      if (amount <= 0 || amount > invoice.balance_due_usd) {
        alert('Please enter a valid amount between $0.01 and $' + invoice.balance_due_usd);
        return;
      }

      const res = store.recordSettlementPayment(invoice.id, amount, method, note);
      if (res.success) {
        close();
        this.render();
      } else {
        alert(res.message);
      }
    };
  }
}
