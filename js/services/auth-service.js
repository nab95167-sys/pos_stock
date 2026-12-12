/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - ROLE-BASED ACCESS CONTROL (RBAC) & SECURITY
   Guards navigation, view access, functional mutations, and terminal locking.
   ========================================================================== */

import { store } from '../state/store.js';
import { SecurityUtil } from '../utils/crypto.js';

export const ROLE_DEFINITIONS = {
  SUPER_ADMIN: {
    id: 'SUPER_ADMIN',
    icon: '👑',
    name_en: 'Super Admin',
    name_kh: 'អភិបាលកំពូល (Super Admin)',
    desc_en: 'Full access to all system features, financial reports, settings, staff users, and factory reset.',
    desc_kh: 'សិទ្ធិពេញលេញលើគ្រប់មុខងារ ប្រព័ន្ធហិរញ្ញវត្ថុ ការកំណត់ គណនីបុគ្គលិក និងការកំណត់ប្រព័ន្ធឡើងវិញ។',
    badgeClass: 'badge-primary',
    views: ['dashboard', 'pos', 'inventory', 'invoices', 'debtors', 'products', 'categories', 'reports', 'adjustments', 'settings'],
    actions: ['MANAGE_USERS', 'EDIT_USER_ROLE', 'FACTORY_RESET', 'VOID_INVOICE', 'MANAGE_PRODUCTS', 'MANAGE_INVENTORY', 'ADJUST_STOCK', 'RECORD_ADJUSTMENT', 'CHANGE_SETTINGS', 'RECORD_PAYMENT', 'APPLY_DISCOUNT']
  },
  ADMIN: {
    id: 'ADMIN',
    icon: '🛡️',
    name_en: 'Admin',
    name_kh: 'អភិបាល (Admin)',
    desc_en: 'Shop operations, inventory management, invoice adjustments, debtor settlements, and reports.',
    desc_kh: 'គ្រប់គ្រងប្រតិបត្តិការហាង ឃ្លាំងស្តុក ការលុបវិក្កយបត្រខុស ការទូទាត់បំណុល និងរបាយការណ៍។',
    badgeClass: 'badge-info',
    views: ['dashboard', 'pos', 'inventory', 'invoices', 'debtors', 'products', 'categories', 'reports', 'adjustments', 'settings'],
    actions: ['VOID_INVOICE', 'MANAGE_PRODUCTS', 'MANAGE_INVENTORY', 'ADJUST_STOCK', 'RECORD_ADJUSTMENT', 'CHANGE_SETTINGS', 'RECORD_PAYMENT', 'APPLY_DISCOUNT']
  },
  CASHIER: {
    id: 'CASHIER',
    icon: '💳',
    name_en: 'Cashier',
    name_kh: 'អ្នកគិតលុយ (Cashier)',
    desc_en: 'Front-counter POS register, Print & Frame estimator, customer invoices, and debtor balance collection.',
    desc_kh: 'បញ្ជរលក់ POS មុខហាង ការគណនាទំហំបោះពុម្ព & ស៊ុមរូប ការចេញវិក្កយបត្រ និងទូទាត់បំណុល។',
    badgeClass: 'badge-success',
    views: ['dashboard', 'pos', 'invoices', 'debtors', 'reports'],
    actions: ['RECORD_PAYMENT', 'APPLY_DISCOUNT']
  },
  STOCK_MANAGER: {
    id: 'STOCK_MANAGER',
    icon: '📦',
    name_en: 'Stock Manager',
    name_kh: 'អ្នកគ្រប់គ្រងស្តុក (Stock Manager)',
    desc_en: 'Inventory tracking, stock receipts (in), material reductions (out), and catalog products.',
    desc_kh: 'គ្រប់គ្រងស្តុកទំនិញ ទទួលទំនិញចូល (Stock In) ដកទំនិញចេញ (Stock Out) និងកាតាឡុកទំនិញ។',
    badgeClass: 'badge-warning',
    views: ['dashboard', 'inventory', 'products', 'categories', 'reports'],
    actions: ['MANAGE_PRODUCTS', 'MANAGE_INVENTORY', 'ADJUST_STOCK']
  }
};

export const ROLE_PERMISSIONS = {
  SUPER_ADMIN: [...ROLE_DEFINITIONS.SUPER_ADMIN.views, ...ROLE_DEFINITIONS.SUPER_ADMIN.actions],
  ADMIN: [...ROLE_DEFINITIONS.ADMIN.views, ...ROLE_DEFINITIONS.ADMIN.actions],
  CASHIER: [...ROLE_DEFINITIONS.CASHIER.views, ...ROLE_DEFINITIONS.CASHIER.actions],
  STOCK_MANAGER: [...ROLE_DEFINITIONS.STOCK_MANAGER.views, ...ROLE_DEFINITIONS.STOCK_MANAGER.actions]
};

export const SYSTEM_FEATURES = [
  {
    key: 'dashboard',
    name_en: 'Dashboard & Live KPIs',
    name_kh: 'ទំព័រដើម & សូចនាករហាង',
    desc_en: 'Live sales metrics, charts, low stock alerts',
    desc_kh: 'ទិន្នន័យលក់បច្ចុប្បន្ន ក្រាហ្វិក ការជូនដំណឹងស្តុក',
    icon: '📊'
  },
  {
    key: 'pos',
    name_en: 'POS Register & Sale',
    name_kh: 'បញ្ជរលក់ POS & គិតលុយ',
    desc_en: 'Front counter sales checkout, product catalog, cart',
    desc_kh: 'បញ្ជរលក់ទំនិញមុខហាង កាតាឡុកទំនិញ និងកន្ត្រកទំនិញ',
    icon: '🛒'
  },
  {
    key: 'inventory',
    name_en: 'Inventory & Stock Viewing',
    name_kh: 'ពិនិត្យស្តុកទំនិញ',
    desc_en: 'Material list, stock balances, threshold indicators',
    desc_kh: 'បញ្ជីសម្ភារៈ ចំនួនស្តុកនៅសល់ និងកម្រិតព្រមានស្តុក',
    icon: '📦'
  },
  {
    key: 'ADJUST_STOCK',
    name_en: 'Stock In & Stock Out Movements',
    name_kh: 'នាំចូល & ដកស្តុកចេញ (Stock In/Out)',
    desc_en: 'Manual stock receipts, adjustments, damage write-offs',
    desc_kh: 'ទទួលទំនិញចូល ដកទំនិញចេញ និងកែសម្រួលស្តុកដោយដៃ',
    icon: '📥'
  },
  {
    key: 'invoices',
    name_en: 'Invoices & Receipt Printing',
    name_kh: 'វិក្កយបត្រ & បោះពុម្ពវិក្កយបត្រ',
    desc_en: 'Historical invoices, customer lookup, reprint receipts',
    desc_kh: 'ប្រវត្តិវិក្កយបត្រ ស្វែងរកអតិថិជន បោះពុម្ពឡើងវិញ',
    icon: '🧾'
  },
  {
    key: 'debtors',
    name_en: 'Debtors & Credit Collection',
    name_kh: 'បញ្ជីជំពាក់ & ទទួលប្រាក់ទូទាត់',
    desc_en: 'Customer outstanding debt tracking & balance payments',
    desc_kh: 'តាមដានបំណុលអតិថិជន និងកត់ត្រាការទូទាត់ប្រាក់នៅខ្វះ',
    icon: '💰'
  },
  {
    key: 'VOID_INVOICE',
    name_en: 'Void / Cancel Invoice (Restock)',
    name_kh: 'លុបវិក្កយបត្រ & សងស្តុកវិញ',
    desc_en: 'Cancel mistaken orders, zero balance, return stock',
    desc_kh: 'លុបវិក្កយបត្រចេញខុស កាត់បំណុលចោល និងសងស្តុកចូលវិញ',
    icon: '⚠️'
  },
  {
    key: 'products',
    name_en: 'Products & Pricing Catalog',
    name_kh: 'គ្រប់គ្រងទំនិញ & តម្លៃលក់',
    desc_en: 'Product CRUD, fixed & area rates, stock linkage',
    desc_kh: 'បង្កើត/កែប្រែទំនិញ តម្លៃថេរ & តាមទំហំ និងភ្ជាប់ស្តុក',
    icon: '🏷️'
  },
  {
    key: 'categories',
    name_en: 'Product Categories',
    name_kh: 'ប្រភេទទំនិញ',
    desc_en: 'Organize catalog categories and POS ordering',
    desc_kh: 'រៀបចំប្រភេទកាតាឡុក និងលំដាប់បង្ហាញលើបញ្ជរ POS',
    icon: '📂'
  },
  {
    key: 'reports',
    name_en: 'Financial Reports & Analytics',
    name_kh: 'របាយការណ៍ហិរញ្ញវត្ថុ & ការលក់',
    desc_en: 'Daily/monthly sales, product breakdown, CSV export',
    desc_kh: 'របាយការណ៍លក់ប្រចាំថ្ងៃ/ខែ ចំណូល និងទាញយក CSV',
    icon: '📈'
  },
  {
    key: 'adjustments',
    name_en: 'Item Adjustments & Audit Records',
    name_kh: 'កែសម្រួលទិន្នន័យ & កំណត់ហេតុ',
    desc_en: 'Audit corrections with mandatory reasons & before/after log',
    desc_kh: 'កំណត់ត្រាសវនកម្មការកែសម្រួលទិន្នន័យ និងមូលហេតុច្បាស់លាស់',
    icon: '⚖️'
  },
  {
    key: 'settings',
    name_en: 'Shop Profile & Currency Settings',
    name_kh: 'ការកំណត់ហាង & អត្រាប្តូរប្រាក់',
    desc_en: 'Shop name, contact, USD/KHR exchange rate, Google Sheets',
    desc_kh: 'ឈ្មោះហាង ទំនាក់ទំនង អត្រាប្តូរប្រាក់រៀល និង Google Sheets',
    icon: '⚙️'
  },
  {
    key: 'MANAGE_USERS',
    name_en: 'Staff Accounts & Role Management',
    name_kh: 'គ្រប់គ្រងបុគ្គលិក & កែប្រែតួនាទី',
    desc_en: 'Add/edit staff accounts, reset PINs, configure role access',
    desc_kh: 'បង្កើត/កែប្រែគណនីបុគ្គលិក កំណត់ PIN និងកំណត់សិទ្ធិតួនាទី',
    icon: '👥'
  },
  {
    key: 'FACTORY_RESET',
    name_en: 'Factory Reset & Data Purge',
    name_kh: 'កំណត់ប្រព័ន្ធឡើងវិញ (Factory Reset)',
    desc_en: 'Wipe operational data to clean state (Super Admin only)',
    desc_kh: 'សម្អាតទិន្នន័យទាំងអស់ទៅជាលំនាំដើម (Super Admin ប៉ុណ្ណោះ)',
    icon: '🗑️'
  }
];

export class AuthService {
  static isLocked = false;
  static inactivityTimeout = null;

  static initInactivityWatcher() {
    const resetTimer = () => {
      if (this.isLocked) return;
      if (this.inactivityTimeout) clearTimeout(this.inactivityTimeout);

      const autoLockSetting = store.settings.auto_lock_inactivity || 'never';
      let durationMs = 0;
      if (autoLockSetting === '2m') durationMs = 2 * 60 * 1000;
      else if (autoLockSetting === '5m') durationMs = 5 * 60 * 1000;
      else if (autoLockSetting === '15m') durationMs = 15 * 60 * 1000;

      if (durationMs > 0) {
        this.inactivityTimeout = setTimeout(() => {
          this.lockTerminal();
        }, durationMs);
      }
    };

    ['mousedown', 'mousemove', 'keydown', 'touchstart', 'scroll'].forEach(evt => {
      window.addEventListener(evt, resetTimer, { passive: true });
    });

    resetTimer();
  }

  static getCurrentUser() {
    return store.currentUser;
  }

  static getRole() {
    const user = store.currentUser;
    return user ? user.role : null;
  }

  static hasPermission(permissionKey) {
    if (this.isLocked) return false;
    const role = this.getRole();
    if (!role) return false;
    if (role === 'SUPER_ADMIN') return true;

    const permissions = (store && typeof store.getPermissionsForRole === 'function')
      ? store.getPermissionsForRole(role)
      : (ROLE_PERMISSIONS[role] || []);

    if (permissions.includes(permissionKey)) return true;

    const ALIASES = {
      'MANAGE_INVENTORY': ['inventory', 'inventory_manage', 'ADJUST_STOCK'],
      'inventory': ['MANAGE_INVENTORY'],
      'MANAGE_PRODUCTS': ['products', 'products_manage'],
      'products': ['MANAGE_PRODUCTS'],
      'CHANGE_SETTINGS': ['settings', 'settings_manage'],
      'settings': ['CHANGE_SETTINGS'],
      'RECORD_PAYMENT': ['debtors', 'debtors_manage'],
      'debtors': ['RECORD_PAYMENT'],
      'RECORD_ADJUSTMENT': ['adjustments', 'adjustments_manage'],
      'adjustments': ['RECORD_ADJUSTMENT'],
      'MANAGE_USERS': ['settings', 'users', 'MANAGE_USERS'],
      'EDIT_USER_ROLE': ['settings', 'MANAGE_USERS']
    };

    const mapped = ALIASES[permissionKey] || [];
    return mapped.some(alias => permissions.includes(alias));
  }

  static canAccessView(viewName) {
    return this.hasPermission(viewName);
  }

  /**
   * Check if a user is the only active Super Admin in the system
   */
  static isLastSuperAdmin(userId) {
    const superAdmins = store.users.filter(u => u.active && u.role === 'SUPER_ADMIN');
    return superAdmins.length <= 1 && superAdmins.some(u => u.id === userId);
  }

  /**
   * Terminal Lock & Unlock
   */
  static lockTerminal() {
    this.isLocked = true;
    window.dispatchEvent(new CustomEvent('printpro:terminal-locked'));
  }

  static async unlockTerminal(pin) {
    const res = await store.verifyAndSwitchUser(pin);
    if (res.success) {
      this.isLocked = false;
      this.initInactivityWatcher();
      window.dispatchEvent(new CustomEvent('printpro:terminal-unlocked', { detail: { user: res.user } }));
      return { success: true, user: res.user };
    }
    return { success: false, message: res.message };
  }
}
