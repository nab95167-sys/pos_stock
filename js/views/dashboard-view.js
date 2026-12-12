/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - OPERATIONS DASHBOARD VIEW
   Real-time shop KPIs, 7-day sales trend, stock alerts, and quick actions.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { InventoryEngine } from '../domain/inventory-engine.js';
import { AuthService } from '../services/auth-service.js';

export class DashboardView {
  constructor(containerId, onNavigate) {
    this.container = document.getElementById(containerId);
    this.onNavigate = onNavigate;
    this.init();
  }

  init() {
    store.on('sale:completed', () => this.render());
    store.on('inventory:updated', () => this.render());
    store.on('payment:recorded', () => this.render());
    store.on('permissions:updated', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  render() {
    if (!this.container) return;

    const invoices = store.invoices;
    const materials = store.materials;
    const exchangeRate = store.settings.exchange_rate_khr || 4100;
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    const yesterday = new Date(now.getTime() - 86400000);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    // Today's Sales Calculations
    const todayInvoices = invoices.filter(inv => inv.created_at && inv.created_at.startsWith(todayStr));
    const todaySalesUSD = todayInvoices.reduce((sum, inv) => sum + (inv.grand_total_usd || 0), 0);
    const todayInvoicesCount = todayInvoices.length;

    // Yesterday's Sales
    const yesterdayInvoices = invoices.filter(inv => inv.created_at && inv.created_at.startsWith(yesterdayStr));
    const yesterdaySalesUSD = yesterdayInvoices.reduce((sum, inv) => sum + (inv.grand_total_usd || 0), 0);

    // Growth calculation
    let growthPercent = 0;
    if (yesterdaySalesUSD > 0) {
      growthPercent = Math.round(((todaySalesUSD - yesterdaySalesUSD) / yesterdaySalesUSD) * 100);
    } else if (todaySalesUSD > 0) {
      growthPercent = 100;
    }

    // Outstanding Debt
    const debtInvoices = invoices.filter(inv => (inv.balance_due_usd || 0) > 0);
    const totalDebtUSD = debtInvoices.reduce((sum, inv) => sum + (inv.balance_due_usd || 0), 0);

    // Stock Health
    const stockHealth = InventoryEngine.evaluateStockHealth(materials);
    const lowStockCount = stockHealth.lowStock.length;
    const outOfStockCount = stockHealth.outOfStock.length;

    // 7-Day Trend data
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 86400000);
      const ds = d.toISOString().split('T')[0];
      const daySales = invoices
        .filter(inv => inv.created_at && inv.created_at.startsWith(ds))
        .reduce((sum, inv) => sum + (inv.grand_total_usd || 0), 0);
      last7Days.push({
        date: ds,
        label: d.toLocaleDateString([], { weekday: 'short' }),
        sales: daySales
      });
    }

    const maxSale = Math.max(...last7Days.map(d => d.sales), 100);

    // Render Markup
    this.container.innerHTML = `
      <div style="padding: 24px; display: flex; flex-direction: column; gap: 24px;">
        <!-- Top Operational Banner -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('menu_dashboard')}</h1>
            <p class="text-muted" style="font-size: 13px;">${i18n.t('shop_subtitle')}</p>
          </div>

          <!-- Quick Launch Actions -->
          <div style="display: flex; gap: 10px;">
            ${AuthService.canAccessView('pos') ? `
              <button class="btn btn-primary btn-lg" id="dash-btn-pos">
                <span>🛒</span>
                <span>${i18n.t('dash_new_sale')}</span>
              </button>
            ` : ''}
            ${AuthService.canAccessView('inventory') ? `
              <button class="btn btn-secondary" id="dash-btn-inventory">
                <span>📦</span>
                <span>${i18n.t('dash_new_material')}</span>
              </button>
            ` : ''}
          </div>
        </div>

        <!-- 7 KPI Metric Cards -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
          <!-- 1. Today Sales -->
          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('dash_today_sales')}</span>
              <div class="kpi-icon" style="background: rgba(79, 70, 229, 0.1); color: var(--primary-500);">💵</div>
            </div>
            <div class="kpi-value">$${todaySalesUSD.toFixed(2)}</div>
            <div class="kpi-subtext text-muted">
              <span>≈ ${i18n.formatKHR(todaySalesUSD, exchangeRate)}</span>
            </div>
          </div>

          <!-- 2. Yesterday Sales -->
          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('dash_yesterday_sales')}</span>
              <div class="kpi-icon" style="background: rgba(13, 148, 136, 0.1); color: var(--accent-teal);">📅</div>
            </div>
            <div class="kpi-value">$${yesterdaySalesUSD.toFixed(2)}</div>
            <div class="kpi-subtext text-muted">
              <span>≈ ${i18n.formatKHR(yesterdaySalesUSD, exchangeRate)}</span>
            </div>
          </div>

          <!-- 3. Sales Growth -->
          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('dash_growth')}</span>
              <div class="kpi-icon" style="background: ${growthPercent >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}; color: ${growthPercent >= 0 ? 'var(--success)' : 'var(--danger)'};">
                ${growthPercent >= 0 ? '📈' : '📉'}
              </div>
            </div>
            <div class="kpi-value" style="color: ${growthPercent >= 0 ? 'var(--success)' : 'var(--danger)'};">
              ${growthPercent >= 0 ? '+' : ''}${growthPercent}%
            </div>
            <div class="kpi-subtext text-muted">
              <span>vs yesterday</span>
            </div>
          </div>

          <!-- 4. Today Invoices Count -->
          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('dash_invoices_count')}</span>
              <div class="kpi-icon" style="background: rgba(2, 132, 199, 0.1); color: var(--info);">🧾</div>
            </div>
            <div class="kpi-value">${todayInvoicesCount}</div>
            <div class="kpi-subtext text-muted">
              <span>Transactions</span>
            </div>
          </div>

          <!-- 5. Outstanding Debt -->
          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('dash_debt_total')}</span>
              <div class="kpi-icon" style="background: rgba(239, 68, 68, 0.1); color: var(--danger);">⏳</div>
            </div>
            <div class="kpi-value text-danger">$${totalDebtUSD.toFixed(2)}</div>
            <div class="kpi-subtext text-muted">
              <span>${debtInvoices.length} debtor customer(s)</span>
            </div>
          </div>

          <!-- 6. Low Stock Alert -->
          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('dash_low_stock')}</span>
              <div class="kpi-icon" style="background: rgba(245, 158, 11, 0.1); color: var(--warning);">⚠️</div>
            </div>
            <div class="kpi-value ${lowStockCount > 0 ? 'text-warning' : ''}">${lowStockCount}</div>
            <div class="kpi-subtext text-muted">
              <span>materials below threshold</span>
            </div>
          </div>

          <!-- 7. Out of Stock -->
          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${i18n.t('dash_out_of_stock')}</span>
              <div class="kpi-icon" style="background: rgba(239, 68, 68, 0.1); color: var(--danger);">🚫</div>
            </div>
            <div class="kpi-value ${outOfStockCount > 0 ? 'text-danger' : ''}">${outOfStockCount}</div>
            <div class="kpi-subtext text-muted">
              <span>Zero balance materials</span>
            </div>
          </div>
        </div>

        <!-- Middle Row: 7-Day Trend Chart & Low-Stock Alerts -->
        <div style="display: grid; grid-template-columns: 1.6fr 1fr; gap: 20px;">
          <!-- 7-Day Sales Trend -->
          <div class="card">
            <div class="card-header">
              <div class="card-title">📊 ${i18n.t('dash_sales_trend')}</div>
              <span class="text-sm text-muted">Past 7 Days</span>
            </div>
            <div class="card-body" style="height: 240px; display: flex; align-items: flex-end; gap: 18px; padding-top: 30px;">
              ${last7Days.map(day => {
                const heightPct = Math.max(10, Math.round((day.sales / maxSale) * 100));
                return `
                  <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; height: 100%;">
                    <div style="font-size: 11px; font-weight: 700; color: var(--text-muted);">$${day.sales.toFixed(0)}</div>
                    <div style="flex: 1; width: 100%; display: flex; align-items: flex-end;">
                      <div style="width: 100%; height: ${heightPct}%; background: linear-gradient(180deg, var(--primary-500), var(--primary-700)); border-radius: var(--radius-md) var(--radius-md) 0 0; transition: height 0.3s ease;"></div>
                    </div>
                    <div style="font-size: 11.5px; font-weight: 600; color: var(--text-muted);">${day.label}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Critical Stock Alerts Card -->
          <div class="card">
            <div class="card-header">
              <div class="card-title">⚠️ ${i18n.t('dash_stock_alerts')}</div>
              <button class="btn btn-sm btn-ghost" id="dash-btn-view-inventory">View All</button>
            </div>
            <div class="card-body" style="padding: 12px; max-height: 240px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px;">
              ${[...stockHealth.outOfStock, ...stockHealth.lowStock].length === 0 ? `
                <div class="text-muted text-center" style="padding: 30px 0;">All inventory stocks are healthy ✓</div>
              ` : [...stockHealth.outOfStock, ...stockHealth.lowStock].map(mat => `
                <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background-color: var(--bg-surface-alt); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                  <div>
                    <div style="font-weight: 600; font-size: 13px;">${i18n.getLanguage() === 'kh' ? mat.name_kh : mat.name_en}</div>
                    <div style="font-size: 11px; color: var(--text-muted);">Threshold: ${mat.low_stock_threshold} ${mat.unit}</div>
                  </div>
                  <div style="text-align: right;">
                    <div style="font-size: 13px; font-weight: 800; color: ${mat.current_stock <= 0 ? 'var(--danger)' : 'var(--warning)'};">
                      ${mat.current_stock} ${mat.unit}
                    </div>
                    <span class="badge ${mat.current_stock <= 0 ? 'badge-danger' : 'badge-warning'}">
                      ${mat.current_stock <= 0 ? 'OUT' : 'LOW'}
                    </span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Bottom Row: Recent Invoices Table -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🧾 ${i18n.t('dash_recent_invoices')}</div>
            <button class="btn btn-sm btn-secondary" id="dash-btn-all-invoices">View All Invoices</button>
          </div>
          <div class="table-container" style="border: none; border-radius: 0;">
            <table class="app-table">
              <thead>
                <tr>
                  <th>${i18n.t('inv_number')}</th>
                  <th>${i18n.t('inv_date')}</th>
                  <th>${i18n.t('inv_customer')}</th>
                  <th>${i18n.t('pos_grand_total')}</th>
                  <th>${i18n.t('pos_deposit')}</th>
                  <th>${i18n.t('pos_balance_due')}</th>
                  <th>${i18n.t('inv_status')}</th>
                </tr>
              </thead>
              <tbody>
                ${invoices.slice(0, 5).map(inv => {
                  let statusBadge = 'badge-success';
                  if (inv.payment_status === 'PARTIAL') statusBadge = 'badge-warning';
                  if (inv.payment_status === 'UNPAID') statusBadge = 'badge-danger';

                  return `
                    <tr>
                      <td class="font-bold">${inv.id}</td>
                      <td>${new Date(inv.created_at).toLocaleDateString()} ${new Date(inv.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                      <td>${inv.customer_name}</td>
                      <td class="font-bold text-primary">$${inv.grand_total_usd.toFixed(2)}</td>
                      <td>$${inv.paid_amount_usd.toFixed(2)}</td>
                      <td class="${inv.balance_due_usd > 0 ? 'text-danger font-bold' : ''}">$${inv.balance_due_usd.toFixed(2)}</td>
                      <td><span class="badge ${statusBadge}">${i18n.t(`inv_status_${inv.payment_status.toLowerCase()}`)}</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const btnPos = this.container.querySelector('#dash-btn-pos');
    if (btnPos) btnPos.onclick = () => this.onNavigate('pos');

    const btnInv = this.container.querySelector('#dash-btn-inventory');
    if (btnInv) btnInv.onclick = () => this.onNavigate('inventory');

    const btnViewInv = this.container.querySelector('#dash-btn-view-inventory');
    if (btnViewInv) btnViewInv.onclick = () => this.onNavigate('inventory');

    const btnAllInv = this.container.querySelector('#dash-btn-all-invoices');
    if (btnAllInv) btnAllInv.onclick = () => this.onNavigate('invoices');
  }
}
