/**
 * Cambodia Print & Frame Pro POS — Centralized Deny-by-Default RBAC Permission Service
 *
 * Roles supported:
 *   SUPER_ADMIN, ADMIN, MANAGER, CASHIER, ACCOUNTANT, INVENTORY_STAFF
 * Legacy role compatibility:
 *   STOCK_MANAGER -> normalized transparently to INVENTORY_STAFF
 *
 * Architectural limitation:
 *   Browser-side authorization enforces workflow hygiene and offline access separation,
 *   but must be mirrored by backend API permission checks (see backend/pos_api/permissions.py)
 *   for authoritative enforcement in multi-user production deployments.
 */
(function (root) {
  'use strict';

  const ROLES = Object.freeze({
    SUPER_ADMIN: 'SUPER_ADMIN',
    ADMIN: 'ADMIN',
    MANAGER: 'MANAGER',
    CASHIER: 'CASHIER',
    ACCOUNTANT: 'ACCOUNTANT',
    INVENTORY_STAFF: 'INVENTORY_STAFF'
  });

  const ROLE_DISCOUNT_CAPS_PERCENT = Object.freeze({
    SUPER_ADMIN: 100,
    ADMIN: 100,
    MANAGER: 20,
    CASHIER: 5,
    ACCOUNTANT: 0,
    INVENTORY_STAFF: 0
  });

  // Strict deny-by-default baseline permission map per role (no privilege-widening aliases)
  const DEFAULT_ROLE_PERMISSIONS = Object.freeze({
    SUPER_ADMIN: ['*'],
    ADMIN: [
      'dashboard', 'pos', 'production', 'quotations', 'customers', 'shift',
      'inventory', 'suppliers', 'invoices', 'debtors', 'products', 'categories',
      'reports', 'expenses', 'adjustments', 'settings',
      'POS_SELL', 'DISCOUNT_SMALL', 'DISCOUNT_RESTRICTED',
      'PRODUCT_CREATE_EDIT', 'PRODUCT_ARCHIVE', 'PRODUCT_CHANGE_PRICE',
      'INVENTORY_ADJUST', 'VOID_INVOICE', 'REFUND_INVOICE',
      'RECORD_DELETE_ARCHIVE', 'MANAGE_USERS', 'CHANGE_SETTINGS',
      'EXPORT_REPORTS', 'BACKUP_RESTORE', 'AUDIT_VIEW', 'TELEGRAM_ALERTS'
    ],
    MANAGER: [
      'dashboard', 'pos', 'production', 'quotations', 'customers', 'shift',
      'inventory', 'suppliers', 'invoices', 'debtors', 'products', 'categories',
      'reports', 'expenses', 'adjustments',
      'POS_SELL', 'DISCOUNT_SMALL', 'DISCOUNT_RESTRICTED',
      'INVENTORY_ADJUST', 'VOID_INVOICE', 'REFUND_INVOICE',
      'EXPORT_REPORTS', 'AUDIT_VIEW', 'TELEGRAM_ALERTS'
    ],
    CASHIER: [
      'pos', 'production', 'quotations', 'customers', 'shift',
      'invoices', 'debtors',
      'POS_SELL', 'DISCOUNT_SMALL', 'TELEGRAM_ALERTS'
    ],
    ACCOUNTANT: [
      'dashboard', 'invoices', 'debtors', 'reports', 'expenses', 'adjustments',
      'EXPORT_REPORTS', 'AUDIT_VIEW'
    ],
    INVENTORY_STAFF: [
      'dashboard', 'production', 'inventory', 'suppliers', 'products', 'categories', 'adjustments',
      'INVENTORY_ADJUST'
    ]
  });

  // Explicit view/action equivalence ONLY where strictly identical (NEVER widening settings -> MANAGE_USERS)
  const SAFE_ACTION_SYNONYMS = Object.freeze({
    POS_SELL: ['pos'],
    MANAGE_INVENTORY: ['INVENTORY_ADJUST', 'inventory'],
    ADJUST_STOCK: ['INVENTORY_ADJUST'],
    MANAGE_PRODUCTS: ['PRODUCT_CREATE_EDIT', 'products'],
    PRODUCT_CREATE_EDIT: ['products'],
    CHANGE_SETTINGS: ['settings'],
    EXPORT_REPORTS: ['reports'],
    RECORD_PAYMENT: ['debtors'],
    RECORD_ADJUSTMENT: ['adjustments'],
    SHIFT_MANAGE: ['shift'],
    CUSTOMERS_VIEW: ['customers']
  });

  class PermissionService {
    static normalizeRole(role) {
      if (!role) return null;
      const r = String(role).trim().toUpperCase();
      if (r === 'STOCK_MANAGER') return ROLES.INVENTORY_STAFF;
      if (r === 'STORE_MANAGER') return ROLES.MANAGER;
      if (r === 'ADMINISTRATOR') return ROLES.ADMIN;
      return ROLES[r] ? r : null;
    }

    static getAllRoles() {
      return Object.values(ROLES);
    }

    static getDefaultPermissions(role) {
      const norm = this.normalizeRole(role);
      if (!norm) return [];
      return [...(DEFAULT_ROLE_PERMISSIONS[norm] || [])];
    }

    /**
     * Deny-by-default authorization check
     */
    static hasPermission(user, permissionKey, customRoleMatrix = null) {
      if (!user || !user.active) return false;
      const role = this.normalizeRole(user.role);
      if (!role || !permissionKey) return false;

      if (role === ROLES.SUPER_ADMIN) return true;

      // Factory reset is strictly Super Admin only
      if (permissionKey === 'FACTORY_RESET') return false;

      // Effective permission set: custom override if valid array, else baseline
      let perms = DEFAULT_ROLE_PERMISSIONS[role] || [];
      if (customRoleMatrix && Array.isArray(customRoleMatrix[role])) {
        perms = customRoleMatrix[role];
      } else if (customRoleMatrix && role === ROLES.INVENTORY_STAFF && Array.isArray(customRoleMatrix.STOCK_MANAGER)) {
        perms = customRoleMatrix.STOCK_MANAGER;
      }

      if (perms.includes('*') || perms.includes(permissionKey)) return true;

      const synonyms = SAFE_ACTION_SYNONYMS[permissionKey];
      if (synonyms) {
        return synonyms.some(k => perms.includes(k));
      }
      return false;
    }

    /**
     * Check whether a role can apply a given discount percentage without manager approval
     */
    static getMaxDiscountPercent(role) {
      const norm = this.normalizeRole(role);
      return norm ? (ROLE_DISCOUNT_CAPS_PERCENT[norm] ?? 0) : 0;
    }

    static requiresManagerApproval(user, action, context = {}) {
      if (!user || !user.active) return true;
      const role = this.normalizeRole(user.role);
      if (role === ROLES.SUPER_ADMIN || role === ROLES.ADMIN) return false;

      if (action === 'DISCOUNT') {
        const pct = Number(context.discountPercent || 0);
        return pct > this.getMaxDiscountPercent(role);
      }
      if (action === 'VOID_INVOICE' || action === 'REFUND_INVOICE' || action === 'PRICE_OVERRIDE') {
        return role !== ROLES.MANAGER;
      }
      if (action === 'FACTORY_RESET' || action === 'BACKUP_RESTORE' || action === 'MANAGE_USERS') {
        return true;
      }
      return false;
    }

    static canApproveSensitiveAction(approverUser, actorUser = null, action = 'GENERAL') {
      if (!approverUser || !approverUser.active) return false;
      const approverRole = this.normalizeRole(approverUser.role);
      const allowedApprovers = (action === 'FACTORY_RESET' || action === 'BACKUP_RESTORE')
        ? [ROLES.SUPER_ADMIN, ROLES.ADMIN]
        : [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.MANAGER];
      if (!allowedApprovers.includes(approverRole)) return false;

      // Separation of duties: when a lower role requests approval, approver must be a distinct account
      if (actorUser && actorUser.id && approverUser.id === actorUser.id) {
        const actorRole = this.normalizeRole(actorUser.role);
        if (actorRole !== ROLES.SUPER_ADMIN && actorRole !== ROLES.ADMIN) {
          return false;
        }
      }
      return true;
    }

    static isLastActiveSuperAdmin(users, targetUserId) {
      const activeSuperAdmins = (users || []).filter(
        u => u && u.active && this.normalizeRole(u.role) === ROLES.SUPER_ADMIN
      );
      return activeSuperAdmins.length <= 1 && activeSuperAdmins.some(u => u.id === targetUserId);
    }
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.ROLES = ROLES;
  root.POS_SECURITY.DEFAULT_ROLE_PERMISSIONS = DEFAULT_ROLE_PERMISSIONS;
  root.POS_SECURITY.PermissionService = PermissionService;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ROLES, DEFAULT_ROLE_PERMISSIONS, PermissionService };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
