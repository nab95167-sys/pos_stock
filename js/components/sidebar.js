/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - SIDEBAR NAVIGATION COMPONENT
   Role-aware navigation menu matching shop operational workflows.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { AuthService } from '../services/auth-service.js';

export class AppSidebar {
  constructor(containerId, onNavigate) {
    this.container = document.getElementById(containerId);
    this.onNavigate = onNavigate;
    this.activeView = 'dashboard';
    this.init();
  }

  init() {
    this.render();
    store.on('user:changed', () => this.render());
    store.on('inventory:updated', () => this.render());
    store.on('permissions:updated', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  setActive(viewName) {
    this.activeView = viewName;
    const items = this.container.querySelectorAll('.nav-item');
    items.forEach(item => {
      if (item.getAttribute('data-view') === viewName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Close mobile sidebar if open
    const sidebar = document.getElementById('app-sidebar');
    const overlay = document.querySelector('.mobile-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
  }

  render() {
    if (!this.container) return;

    // Check low stock count for badge
    const lowStockCount = store.materials.filter(
      m => m.active && m.current_stock <= (m.low_stock_threshold || 5)
    ).length;

    // Check debtor count
    const debtorInvoicesCount = store.invoices.filter(
      inv => inv.balance_due_usd > 0
    ).length;

    const sections = [
      {
        titleKey: 'nav_overview',
        items: [
          { id: 'dashboard', labelKey: 'menu_dashboard', icon: '📊', permission: 'dashboard' }
        ]
      },
      {
        titleKey: 'nav_operations',
        items: [
          { id: 'pos', labelKey: 'menu_pos', icon: '🛒', permission: 'pos' },
          { id: 'inventory', labelKey: 'menu_inventory', icon: '📦', permission: 'inventory', badge: lowStockCount > 0 ? lowStockCount : null },
          { id: 'invoices', labelKey: 'menu_invoices', icon: '🧾', permission: 'invoices' },
          { id: 'debtors', labelKey: 'menu_debtors', icon: '💰', permission: 'debtors', badge: debtorInvoicesCount > 0 ? debtorInvoicesCount : null }
        ]
      },
      {
        titleKey: 'nav_catalog',
        items: [
          { id: 'products', labelKey: 'menu_products', icon: '🏷️', permission: 'products' },
          { id: 'categories', labelKey: 'menu_categories', icon: '📂', permission: 'categories' }
        ]
      },
      {
        titleKey: 'nav_finance',
        items: [
          { id: 'reports', labelKey: 'menu_reports', icon: '📈', permission: 'reports' },
          { id: 'adjustments', labelKey: 'menu_adjustments', icon: '⚖️', permission: 'adjustments' }
        ]
      },
      {
        titleKey: 'nav_system',
        items: [
          { id: 'settings', labelKey: 'menu_settings', icon: '⚙️', permission: 'settings' }
        ]
      }
    ];

    let html = `
      <div class="sidebar-header">
        <div class="shop-logo-badge">PF</div>
        <div class="shop-brand-info">
          <div class="shop-brand-name">PRINT & FRAME PRO</div>
          <div class="shop-brand-tagline">POS & ERP SYSTEM</div>
        </div>
      </div>

      <nav class="sidebar-nav">
    `;

    sections.forEach(section => {
      // Filter items by role permissions
      const visibleItems = section.items.filter(item => AuthService.canAccessView(item.permission));
      if (visibleItems.length === 0) return;

      html += `
        <div class="nav-section">
          <div class="nav-section-title">${i18n.t(section.titleKey)}</div>
          <div class="nav-menu">
      `;

      visibleItems.forEach(item => {
        const isActive = this.activeView === item.id ? 'active' : '';
        html += `
          <a class="nav-item ${isActive}" href="#${item.id}" data-view="${item.id}">
            <span class="nav-icon">${item.icon}</span>
            <span>${i18n.t(item.labelKey)}</span>
            ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
          </a>
        `;
      });

      html += `
          </div>
        </div>
      `;
    });

    html += `
      </nav>
      <div class="sidebar-footer">
        <div class="version-info">PrintPro v2.0 • Cambodia</div>
        <div class="version-info">KHR: ${store.settings.exchange_rate_khr || 4100}៛</div>
      </div>
    `;

    this.container.innerHTML = html;

    // Attach click handlers
    this.container.querySelectorAll('.nav-item').forEach(el => {
      el.onclick = (e) => {
        e.preventDefault();
        const view = el.getAttribute('data-view');
        if (this.onNavigate) {
          this.onNavigate(view);
        }
      };
    });
  }
}
