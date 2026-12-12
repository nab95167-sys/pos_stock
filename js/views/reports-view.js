/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - FINANCIAL & OPERATIONS REPORTS VIEW
   Revenue aggregations, category breakdowns, top items, and CSV export.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';

export class ReportsView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.rangeFilter = 'MONTH'; // 'TODAY' | 'MONTH' | 'YEAR' | 'ALL'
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
    const exchangeRate = store.settings.exchange_rate_khr || 4100;
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const monthPrefix = todayStr.substring(0, 7); // YYYY-MM
    const yearPrefix = todayStr.substring(0, 4); // YYYY

    // Filter invoices by selected date range
    let filteredInvoices = [...invoices];
    if (this.rangeFilter === 'TODAY') {
      filteredInvoices = invoices.filter(i => i.created_at && i.created_at.startsWith(todayStr));
    } else if (this.rangeFilter === 'MONTH') {
      filteredInvoices = invoices.filter(i => i.created_at && i.created_at.startsWith(monthPrefix));
    } else if (this.rangeFilter === 'YEAR') {
      filteredInvoices = invoices.filter(i => i.created_at && i.created_at.startsWith(yearPrefix));
    }

    // Totals
    const totalRevenue = filteredInvoices.reduce((sum, inv) => sum + (inv.grand_total_usd || 0), 0);
    const totalCollected = filteredInvoices.reduce((sum, inv) => sum + (inv.paid_amount_usd || 0), 0);
    const totalDiscounts = filteredInvoices.reduce((sum, inv) => sum + (inv.discount_usd || 0), 0);
    const totalDebt = filteredInvoices.reduce((sum, inv) => sum + (inv.balance_due_usd || 0), 0);

    // Top Selling Products Breakdown
    const productStats = new Map();
    filteredInvoices.forEach(inv => {
      if (inv.items) {
        inv.items.forEach(it => {
          const key = it.product_id || it.product_name_en;
          const current = productStats.get(key) || {
            name_en: it.product_name_en,
            name_kh: it.product_name_kh,
            qty: 0,
            revenue: 0
          };
          current.qty += (it.quantity || 1);
          current.revenue += (it.subtotal_usd || 0);
          productStats.set(key, current);
        });
      }
    });

    const topProducts = Array.from(productStats.values()).sort((a, b) => b.revenue - a.revenue);

    this.container.innerHTML = `
      <div style="padding: 24px; display: flex; flex-direction: column; gap: 24px;">
        <!-- Header -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('rep_title')}</h1>
            <p class="text-muted" style="font-size: 13px;">Business analytics, category distribution, and revenue tracking</p>
          </div>

          <div style="display: flex; gap: 10px;">
            <button class="btn btn-secondary" id="btn-export-report-csv">
              <span>📥</span>
              <span>${i18n.t('rep_export_csv')}</span>
            </button>
          </div>
        </div>

        <!-- Date Range Filter Tabs -->
        <div style="display: flex; gap: 8px;">
          ${['TODAY', 'MONTH', 'YEAR', 'ALL'].map(r => `
            <button class="btn btn-sm ${this.rangeFilter === r ? 'btn-primary' : 'btn-secondary'}" data-rep-range="${r}">
              ${i18n.t(`rep_filter_${r.toLowerCase()}`)}
            </button>
          `).join('')}
        </div>

        <!-- 4 Primary KPI Summary Cards -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('rep_revenue')}</span>
              <div class="kpi-icon" style="background: rgba(79, 70, 229, 0.1); color: var(--primary-500);">💵</div>
            </div>
            <div class="kpi-value text-primary">$${totalRevenue.toFixed(2)}</div>
            <div class="kpi-subtext text-muted">
              <span>≈ ${i18n.formatKHR(totalRevenue, exchangeRate)}</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Invoices Count</span>
              <div class="kpi-icon" style="background: rgba(2, 132, 199, 0.1); color: var(--info);">🧾</div>
            </div>
            <div class="kpi-value">${filteredInvoices.length}</div>
            <div class="kpi-subtext text-muted">
              <span>Completed sales</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Cash Collected</span>
              <div class="kpi-icon" style="background: rgba(16, 185, 129, 0.1); color: var(--success);">✓</div>
            </div>
            <div class="kpi-value text-success">$${totalCollected.toFixed(2)}</div>
            <div class="kpi-subtext text-muted">
              <span>In-hand cash & transfers</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('pos_balance_due')} (Debt)</span>
              <div class="kpi-icon" style="background: rgba(239, 68, 68, 0.1); color: var(--danger);">⏳</div>
            </div>
            <div class="kpi-value text-danger">$${totalDebt.toFixed(2)}</div>
            <div class="kpi-subtext text-muted">
              <span>Uncollected balance</span>
            </div>
          </div>
        </div>

        <!-- Top Products Table -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🏆 ${i18n.t('rep_top_products')}</div>
          </div>
          <div class="table-container" style="border: none; border-radius: 0;">
            <table class="app-table">
              <thead>
                <tr>
                  <th>Product / Service</th>
                  <th>Quantity Sold</th>
                  <th>Total Revenue ($)</th>
                  <th>Total in Riel (KHR)</th>
                </tr>
              </thead>
              <tbody>
                ${topProducts.length === 0 ? `
                  <tr><td colspan="4" class="text-center text-muted" style="padding: 24px;">No sales recorded for this period.</td></tr>
                ` : topProducts.map(p => `
                  <tr>
                    <td class="font-bold">
                      <div>${p.name_kh}</div>
                      <div class="text-xs text-muted">${p.name_en}</div>
                    </td>
                    <td><span class="badge badge-neutral">${p.qty}</span></td>
                    <td class="font-bold text-primary">$${p.revenue.toFixed(2)}</td>
                    <td class="text-muted">≈ ${i18n.formatKHR(p.revenue, exchangeRate)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(filteredInvoices);
  }

  bindEvents(invoices) {
    this.container.querySelectorAll('[data-rep-range]').forEach(btn => {
      btn.onclick = () => {
        this.rangeFilter = btn.getAttribute('data-rep-range');
        this.render();
      };
    });

    const exportBtn = this.container.querySelector('#btn-export-report-csv');
    if (exportBtn) {
      exportBtn.onclick = () => this.exportCsv(invoices);
    }
  }

  exportCsv(invoices) {
    let csv = 'InvoiceID,Date,Customer,Phone,Cashier,Subtotal,Discount,GrandTotal,Paid,Balance,Status\n';
    invoices.forEach(inv => {
      csv += `"${inv.id}","${inv.created_at}","${inv.customer_name}","${inv.customer_phone || ''}","${inv.cashier_name || ''}",${inv.subtotal_usd},${inv.discount_usd},${inv.grand_total_usd},${inv.paid_amount_usd},${inv.balance_due_usd},"${inv.payment_status}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `printpro_report_${this.rangeFilter.toLowerCase()}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
