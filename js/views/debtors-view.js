/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - DEBTORS & ACCOUNTS RECEIVABLE VIEW
   Tracks unpaid customer balances, records partial/full payments, and payment history.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { ReceiptModal } from '../components/receipt-modal.js';

export class DebtorsView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.searchQuery = '';
    this.receiptModal = new ReceiptModal();
    this.init();
  }

  init() {
    store.on('sale:completed', () => this.render());
    store.on('payment:recorded', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  render() {
    if (!this.container) return;

    const invoices = store.invoices;
    const debtorInvoices = invoices.filter(inv => (inv.balance_due_usd || 0) > 0);
    const totalDebtUSD = debtorInvoices.reduce((sum, inv) => sum + inv.balance_due_usd, 0);
    const exchangeRate = store.settings.exchange_rate_khr || 4100;

    // Unique customer count
    const uniqueCustomers = new Set(debtorInvoices.map(inv => inv.customer_phone || inv.customer_name)).size;

    this.container.innerHTML = `
      <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
        <!-- Header -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('deb_title')}</h1>
            <p class="text-muted" style="font-size: 13px;">Manage outstanding balances, customer credit, and debt settlement collections</p>
          </div>
        </div>

        <!-- Debt Overview KPI Cards -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px;">
          <div class="kpi-card" style="border-left: 4px solid var(--danger);">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('deb_total_receivable')}</span>
              <div class="kpi-icon" style="background: rgba(239, 68, 68, 0.1); color: var(--danger);">💰</div>
            </div>
            <div class="kpi-value text-danger">$${totalDebtUSD.toFixed(2)}</div>
            <div class="kpi-subtext text-muted">
              <span>≈ ${i18n.formatKHR(totalDebtUSD, exchangeRate)}</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('deb_customer_count')}</span>
              <div class="kpi-icon" style="background: rgba(79, 70, 229, 0.1); color: var(--primary-500);">👥</div>
            </div>
            <div class="kpi-value">${uniqueCustomers}</div>
            <div class="kpi-subtext text-muted">
              <span>Customers with pending balances</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Open Debt Invoices</span>
              <div class="kpi-icon" style="background: rgba(245, 158, 11, 0.1); color: var(--warning);">🧾</div>
            </div>
            <div class="kpi-value">${debtorInvoices.length}</div>
            <div class="kpi-subtext text-muted">
              <span>Awaiting payment completion</span>
            </div>
          </div>
        </div>

        <!-- Search Bar -->
        <div style="display: flex; justify-content: flex-end;">
          <div style="width: 320px;">
            <input type="text" class="form-input" id="debtors-search" placeholder="Search customer, phone, invoice..." value="${this.searchQuery}">
          </div>
        </div>

        <!-- Debtors Table -->
        <div class="table-container" id="debtors-table-container">
          ${this.renderDebtorsTable()}
        </div>
      </div>
    `;

    this.bindEvents();
  }

  renderDebtorsTable() {
    const exchangeRate = store.settings.exchange_rate_khr || 4100;
    const query = this.searchQuery.toLowerCase().trim();

    let list = store.invoices.filter(inv => (inv.balance_due_usd || 0) > 0);
    if (query) {
      list = list.filter(inv => 
        (inv.customer_name && inv.customer_name.toLowerCase().includes(query)) ||
        (inv.customer_phone && inv.customer_phone.includes(query)) ||
        (inv.id && inv.id.toLowerCase().includes(query))
      );
    }

    if (list.length === 0) {
      return `
        <div class="card" style="padding: 40px; text-align: center; color: var(--text-muted);">
          <div style="font-size: 32px; margin-bottom: 8px;">🎉</div>
          <div style="font-weight: 600; font-size: 15px;">No outstanding customer debts!</div>
          <div style="font-size: 12px;">All customer accounts and invoices are fully settled.</div>
        </div>
      `;
    }

    return `
      <table class="app-table">
        <thead>
          <tr>
            <th>${i18n.t('pos_customer_name')}</th>
            <th>${i18n.t('pos_customer_phone')}</th>
            <th>${i18n.t('inv_number')}</th>
            <th>${i18n.t('inv_date')}</th>
            <th>${i18n.t('pos_grand_total')}</th>
            <th>Paid so far</th>
            <th>${i18n.t('deb_remaining')}</th>
            <th>Status</th>
            <th style="text-align: right;">${i18n.t('inv_action')}</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(inv => {
            const isPartial = inv.payment_status === 'PARTIAL';
            return `
              <tr>
                <td class="font-bold">${inv.customer_name}</td>
                <td>${inv.customer_phone || '-'}</td>
                <td class="font-bold text-primary">${inv.id}</td>
                <td style="font-size: 11.5px; color: var(--text-muted);">${new Date(inv.created_at).toLocaleDateString()}</td>
                <td>$${inv.grand_total_usd.toFixed(2)}</td>
                <td style="color: var(--success); font-weight: 600;">$${inv.paid_amount_usd.toFixed(2)}</td>
                <td>
                  <div class="text-danger font-bold" style="font-size: 14px;">$${inv.balance_due_usd.toFixed(2)}</div>
                  <div class="text-xs text-muted">≈ ${i18n.formatKHR(inv.balance_due_usd, exchangeRate)}</div>
                </td>
                <td>
                  <span class="badge ${isPartial ? 'badge-warning' : 'badge-danger'}">
                    ${isPartial ? i18n.t('inv_status_partial') : i18n.t('inv_status_unpaid')}
                  </span>
                </td>
                <td style="text-align: right;">
                  <button class="btn btn-sm btn-success" data-settle-id="${inv.id}">
                    💵 ${i18n.t('deb_record_payment')}
                  </button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;
  }

  bindEvents() {
    const searchInput = this.container.querySelector('#debtors-search');
    if (searchInput) {
      searchInput.oninput = (e) => {
        this.searchQuery = e.target.value;
        const container = this.container.querySelector('#debtors-table-container');
        if (container) {
          container.innerHTML = this.renderDebtorsTable();
          this.bindSettleButtons();
        }
      };
    }

    this.bindSettleButtons();
  }

  bindSettleButtons() {
    this.container.querySelectorAll('[data-settle-id]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-settle-id');
        const inv = store.invoices.find(i => i.id === id);
        if (inv) this.openSettleModal(inv);
      };
    });
  }

  openSettleModal(invoice) {
    const exchangeRate = store.settings.exchange_rate_khr || 4100;
    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog sm">
        <div class="modal-header">
          <div class="modal-title">💵 Record Debt Settlement</div>
          <button class="modal-close-btn" id="btn-close-settle">✕</button>
        </div>
        <div class="modal-body">
          <div style="background-color: var(--bg-surface-alt); padding: 12px; border-radius: var(--radius-md); margin-bottom: 14px;">
            <div style="font-size: 13px;">Customer: <strong>${invoice.customer_name}</strong></div>
            <div style="font-size: 12px; color: var(--text-muted);">Invoice: ${invoice.id}</div>
            <div style="margin-top: 8px; font-size: 15px; font-weight: 800; color: var(--danger);">
              Remaining Debt: $${invoice.balance_due_usd.toFixed(2)} (≈ ${i18n.formatKHR(invoice.balance_due_usd, exchangeRate)})
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Settlement Amount ($)</label>
            <input type="number" step="0.5" min="0.1" max="${invoice.balance_due_usd}" class="form-input font-bold text-xl" id="settle-amount-input" value="${invoice.balance_due_usd}">
          </div>

          <div style="display: flex; gap: 8px; margin-bottom: 14px;">
            <button type="button" class="btn btn-sm btn-secondary w-full" id="btn-full-settle">Pay Full ($${invoice.balance_due_usd.toFixed(2)})</button>
          </div>

          <div class="form-group">
            <label class="form-label">Payment Method</label>
            <select class="form-select" id="settle-method-select">
              <option value="CASH">Cash (សាច់ប្រាក់)</option>
              <option value="KHQR_TRANSFER">KHQR Bank Transfer</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Note / Remark</label>
            <input type="text" class="form-input" id="settle-note-input" placeholder="e.g. Cleared remaining balance">
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-settle">${i18n.t('btn_cancel')}</button>
          <button class="btn btn-success" id="btn-confirm-settle">Confirm Payment</button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-settle').onclick = close;
    dialog.querySelector('#btn-cancel-settle').onclick = close;

    const amountInput = dialog.querySelector('#settle-amount-input');
    dialog.querySelector('#btn-full-settle').onclick = () => {
      amountInput.value = invoice.balance_due_usd;
    };

    dialog.querySelector('#btn-confirm-settle').onclick = () => {
      const amount = parseFloat(amountInput.value) || 0;
      const method = dialog.querySelector('#settle-method-select').value;
      const note = dialog.querySelector('#settle-note-input').value;

      if (amount <= 0 || amount > invoice.balance_due_usd) {
        alert('Invalid settlement amount.');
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
