/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - APPLICATION BOOTSTRAP & ROUTER
   Secured with RBAC navigation guards, terminal lock screen, and inactivity timer.
   ========================================================================== */

import { store } from './state/store.js';
import { i18n } from './i18n/i18n.js';
import { AuthService } from './services/auth-service.js';

import { AppHeader } from './components/header.js';
import { AppSidebar } from './components/sidebar.js';
import { UserSwitchModal } from './components/user-switch-modal.js';
import { StockDialog } from './components/stock-dialog.js';
import { LockScreen } from './components/lock-screen.js';

import { DashboardView } from './views/dashboard-view.js';
import { PosView } from './views/pos-view.js';
import { InventoryView } from './views/inventory-view.js';
import { InvoicesView } from './views/invoices-view.js';
import { DebtorsView } from './views/debtors-view.js';
import { ProductsView } from './views/products-view.js';
import { CategoriesView } from './views/categories-view.js';
import { ReportsView } from './views/reports-view.js';
import { AdjustmentsView } from './views/adjustments-view.js';
import { SettingsView } from './views/settings-view.js';

class Application {
  constructor() {
    this.currentViewId = 'pos';
    this.views = {};
    this.init();
  }

  init() {
    // 1. Initialize Components
    this.header = new AppHeader('app-header');
    this.sidebar = new AppSidebar('app-sidebar', (viewId) => this.navigateTo(viewId));
    this.userSwitchModal = new UserSwitchModal();
    this.stockDialog = new StockDialog();
    this.lockScreen = new LockScreen();

    // 2. Initialize Views
    const vpId = 'app-viewport';
    this.views = {
      dashboard: new DashboardView(vpId, (target) => this.navigateTo(target)),
      pos: new PosView(vpId),
      inventory: new InventoryView(vpId),
      invoices: new InvoicesView(vpId),
      debtors: new DebtorsView(vpId),
      products: new ProductsView(vpId),
      categories: new CategoriesView(vpId),
      reports: new ReportsView(vpId),
      adjustments: new AdjustmentsView(vpId),
      settings: new SettingsView(vpId)
    };

    // 3. Listen to Notifications
    this.setupToastContainer();
    window.addEventListener('printpro:notify', (e) => {
      this.showToast(e.detail.message, e.detail.type || 'info');
    });

    // 4. Handle Terminal Lock & Unlock
    window.addEventListener('printpro:terminal-unlocked', (e) => {
      this.showToast(`Terminal Unlocked: Welcome back, ${e.detail.user.name.split('/')[0]}`, 'success');
      this.navigateTo(this.currentViewId);
    });

    // 4b. Listen for Role Permissions Matrix updates
    store.on('permissions:updated', () => {
      if (!AuthService.canAccessView(this.currentViewId)) {
        this.navigateTo(this.currentViewId);
      }
    });

    // 5. Inactivity Watcher
    AuthService.initInactivityWatcher();

    // 6. Handle Hash Navigation
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.replace('#', '') || 'pos';
      this.navigateTo(hash);
    });

    // 7. Initial Navigation
    const initialHash = window.location.hash.replace('#', '') || 'pos';
    this.navigateTo(initialHash);

    // Initial translation pass
    i18n.applyTranslations();
  }

  navigateTo(viewId) {
    if (!this.views[viewId]) {
      viewId = 'pos';
    }

    // Role-Based Authorization Guard
    if (!AuthService.canAccessView(viewId)) {
      this.showToast(i18n.t('val_unauthorized'), 'danger');
      if (AuthService.canAccessView('dashboard')) {
        viewId = 'dashboard';
      } else if (AuthService.canAccessView('pos')) {
        viewId = 'pos';
      } else {
        const firstView = ['inventory', 'invoices', 'products', 'reports', 'debtors', 'categories'].find(v => AuthService.canAccessView(v));
        viewId = firstView || 'dashboard';
      }
    }

    this.currentViewId = viewId;
    window.location.hash = `#${viewId}`;
    this.sidebar.setActive(viewId);

    // Render Target View
    const targetView = this.views[viewId];
    if (targetView && typeof targetView.render === 'function') {
      targetView.render();
    }

    // Scroll viewport to top
    const vp = document.getElementById('app-viewport');
    if (vp) vp.scrollTop = 0;
  }

  setupToastContainer() {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container); 
    }
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = 'ℹ️';
    if (type === 'success') icon = '✓';
    if (type === 'danger') icon = '⚠️';
    if (type === 'warning') icon = '🔔';

    toast.innerHTML = `
      <span style="font-size: 16px;">${icon}</span>
      <span style="flex: 1;">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

// Bootstrap once DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
  window.app = new Application();
});
