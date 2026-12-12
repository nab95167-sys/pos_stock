/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - APP HEADER COMPONENT
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { AuthService } from '../services/auth-service.js';

export class AppHeader {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentViewId = 'pos';
    this.init();
  }

  setView(viewId) {
    this.currentViewId = viewId;
    this.render();
  }

  init() {
    this.render();
    this.bindEvents();

    // Listen to store updates
    store.on('user:changed', () => this.render());
    store.on('theme:changed', () => this.render());
    store.on('sync:status', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  getModuleMeta(viewId) {
    const modules = {
      dashboard: { icon: '📊', name_kh: 'ផ្ទាំងគ្រប់គ្រងទូទៅ', name_en: 'Dashboard Overview', desc_kh: 'សង្ខេបចំណូល ការលក់ និងស្តុក', desc_en: 'Sales, Revenue & Stock' },
      pos: { icon: '🛒', name_kh: 'បញ្ជរលក់ POS', name_en: 'POS Cashier Register', desc_kh: 'គិតប្រាក់ ព្រីនវិក្កយបត្រ & គណនាបដា', desc_en: 'Fast Checkout & Printing' },
      inventory: { icon: '📦', name_kh: 'គ្រប់គ្រងស្តុកវត្ថុធាតុដើម', name_en: 'Material Inventory', desc_kh: 'ផ្ទាំងបដា ស្ទីគ័រ ស៊ុមរូប & ចេញ-ចូល', desc_en: 'Vinyl, Stickers & Stock Movements' },
      invoices: { icon: '🧾', name_kh: 'បញ្ជីវិក្កយបត្រ', name_en: 'Sales Invoices', desc_kh: 'ប្រវត្តិវិក្កយបត្រ បោះពុម្ព & មោឃភាព', desc_en: 'Invoice History & Reprint' },
      debtors: { icon: '💰', name_kh: 'គណនីជំពាក់', name_en: 'Accounts Receivable', desc_kh: 'តាមដានបំណុល & កត់ត្រាទូទាត់', desc_en: 'Debtor Balances & Settlements' },
      products: { icon: '🏷️', name_kh: 'កាតាឡុកទំនិញ', name_en: 'Product Catalog', desc_kh: 'គ្រប់គ្រងតម្លៃ m² និងតម្លៃថេរ', desc_en: 'Fixed & Area-Based Items' },
      categories: { icon: '📂', name_kh: 'ប្រភេទទំនិញ', name_en: 'Categories Management', desc_kh: 'រៀបចំជំពូកទំនិញ និងសេវាកម្ម', desc_en: 'Catalog Product Groups' },
      reports: { icon: '📈', name_kh: 'របាយការណ៍ហិរញ្ញវត្ថុ', name_en: 'Financial Reports', desc_kh: 'ស្ថិតិចំណូល ការលក់ និងផលចំណេញ', desc_en: 'Revenue, Profit & Analysis' },
      adjustments: { icon: '⚖️', name_kh: 'កំណត់ត្រាកែតម្រូវ', name_en: 'Item Adjustments', desc_kh: 'ប្រវត្តិត្រួតពិនិត្យ និងកែប្រែទិន្នន័យ', desc_en: 'Audit Trail & Manual Adjustments' },
      settings: { icon: '⚙️', name_kh: 'ការកំណត់ប្រព័ន្ធ', name_en: 'System Settings', desc_kh: 'ព័ត៌មានហាង រូបិយប័ណ្ណ & Sheets', desc_en: 'Shop Profile & Sync Config' }
    };
    return modules[viewId] || modules.pos;
  }

  render() {
    if (!this.container) return;
    const user = AuthService.getCurrentUser();
    const currentLang = i18n.getLanguage();
    const isDark = store.theme === 'dark';
    const syncStatus = store.syncStatus;
    const isKh = currentLang === 'kh';
    const module = this.getModuleMeta(this.currentViewId);

    let syncLabel = i18n.t('sync_local');
    let syncClass = 'local';
    let pulseClass = '';

    if (syncStatus === 'synced') {
      syncLabel = i18n.t('sync_synced');
      syncClass = 'synced';
    } else if (syncStatus === 'syncing') {
      syncLabel = i18n.t('sync_syncing');
      syncClass = 'syncing';
      pulseClass = 'pulse';
    }

    const roleName = user ? i18n.t(`role_${user.role}`) : '';

    this.container.innerHTML = `
      <div class="header-left">
        <button class="mobile-menu-btn" id="btn-toggle-sidebar" title="Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        
        <div class="header-breadcrumb">
          <div class="header-module-icon">${module.icon}</div>
          <div class="header-title-container">
            <div class="header-title">
              <span>${isKh ? module.name_kh : module.name_en}</span>
              <span class="header-title-en">/ ${isKh ? module.name_en : module.name_kh}</span>
            </div>
            <div class="header-subtitle">
              <span class="terminal-status-pill">
                <span class="terminal-status-dot"></span>
                <span>POS Terminal Online</span>
              </span>
              <span>${isKh ? module.desc_kh : module.desc_en}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="header-right">
        <!-- Google Sheets Sync Status Pill -->
        <button class="sync-badge ${syncClass}" id="btn-header-sync" title="Google Sheets Sync Status">
          <span class="sync-dot ${pulseClass}"></span>
          <span class="text">${syncLabel}</span>
        </button>

        <!-- Language Switcher Pill -->
        <button class="header-pill-btn" id="btn-toggle-lang" title="Switch Language">
          <span>🌐</span>
          <span>${currentLang === 'kh' ? 'ខ្មែរ (KH)' : 'English (EN)'}</span>
        </button>

        <!-- Light / Dark Mode Toggle -->
        <button class="header-pill-btn btn-icon" id="btn-toggle-theme" title="Toggle Light/Dark Theme">
          ${isDark ? '☀️' : '🌙'}
        </button>

        <!-- Lock Terminal Button -->
        <button class="header-pill-btn text-danger" id="btn-lock-terminal" title="${i18n.t('lock_terminal')}">
          <span>🔒</span>
          <span class="text">${i18n.t('lock_terminal')}</span>
        </button>

        <!-- User Profile & Switcher -->
        <button class="user-profile-btn" id="btn-switch-user" title="${i18n.t('switch_user')}">
          <div class="user-avatar">${user ? user.name.charAt(0) : 'U'}</div>
          <div class="user-info">
            <span class="user-name">${user ? user.name.split('/')[0].trim() : 'Guest'}</span>
            <span class="user-role-badge">${roleName}</span>
          </div>
          <span style="font-size: 11px; margin-left: 2px; color: var(--text-muted);">▼</span>
        </button>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const toggleSidebar = this.container.querySelector('#btn-toggle-sidebar');
    if (toggleSidebar) {
      toggleSidebar.onclick = () => {
        const sidebar = document.getElementById('app-sidebar');
        const overlay = document.querySelector('.mobile-overlay');
        if (sidebar) sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('active');
      };
    }

    const overlay = document.querySelector('.mobile-overlay');
    if (overlay && !overlay._boundDrawerClose) {
      overlay._boundDrawerClose = true;
      overlay.addEventListener('click', () => {
        const sidebar = document.getElementById('app-sidebar');
        const cartSection = document.getElementById('pos-cart-section');
        if (sidebar) sidebar.classList.remove('open');
        if (cartSection) cartSection.classList.remove('mobile-open');
        overlay.classList.remove('active');
      });
    }

    const syncBtn = this.container.querySelector('#btn-header-sync');
    if (syncBtn) {
      syncBtn.onclick = () => {
        store.triggerAutoSync();
      };
    }

    const langBtn = this.container.querySelector('#btn-toggle-lang');
    if (langBtn) {
      langBtn.onclick = () => {
        const nextLang = i18n.getLanguage() === 'kh' ? 'en' : 'kh';
        i18n.setLanguage(nextLang);
      };
    }

    const themeBtn = this.container.querySelector('#btn-toggle-theme');
    if (themeBtn) {
      themeBtn.onclick = () => {
        store.toggleTheme();
      };
    }

    const lockBtn = this.container.querySelector('#btn-lock-terminal');
    if (lockBtn) {
      lockBtn.onclick = () => {
        AuthService.lockTerminal();
      };
    }

    const userBtn = this.container.querySelector('#btn-switch-user');
    if (userBtn) {
      userBtn.onclick = () => {
        window.dispatchEvent(new CustomEvent('printpro:open-user-switch'));
      };
    }
  }
}
