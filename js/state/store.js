/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - CENTRAL REACTIVE STATE STORE
   Event-driven state management with automatic persistence & notification bus.
   Now secured with RBAC guards, cryptographic PIN hashing, and void audits.
   ========================================================================== */

import { repo } from '../repositories/local-storage-repo.js';
import { PricingEngine } from '../domain/pricing-engine.js';
import { InventoryEngine } from '../domain/inventory-engine.js';
import { InvoiceEngine } from '../domain/invoice-engine.js';
import { GoogleSheetsRepository } from '../repositories/sheets-repo.js';
import { SecurityUtil, SecurityAuditLog } from '../utils/crypto.js';
import { AuthService, ROLE_PERMISSIONS } from '../services/auth-service.js';

class Store {
  constructor() {
    this.events = new EventTarget();
    this.sheetsRepo = new GoogleSheetsRepository();
    
    // Core State
    this.currentUser = null;
    this.users = [];
    this.products = [];
    this.categories = [];
    this.materials = [];
    this.invoices = [];
    this.payments = [];
    this.movements = [];
    this.adjustments = [];
    this.settings = {};
    
    // POS Cart State
    this.cart = {
      items: [],
      customer_name: '',
      customer_phone: '',
      discount_usd: 0,
      deposit_usd: 0,
      payment_method: 'CASH',
      notes: ''
    };

    this.theme = localStorage.getItem('printpro_theme') || 'light';
    this.syncStatus = 'local'; // 'local' | 'syncing' | 'synced'

    this.loadState();
  }

  loadState() {
    this.users = repo.getUsers();
    this.categories = repo.getCategories();
    this.materials = repo.getMaterials();
    this.products = repo.getProducts();
    this.invoices = repo.getInvoices();
    this.payments = repo.getPayments();
    this.movements = repo.getMovements();
    this.adjustments = repo.getAdjustments();
    this.settings = repo.getSettings();

    // Security: By default start locked; cryptographic session verification runs in restoreSession()
    this.currentUser = null;
    AuthService.isLocked = true;

    // Configure sheets repo if URL is saved
    if (this.settings.google_apps_script_url) {
      this.sheetsRepo.setUrl(this.settings.google_apps_script_url);
      if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
        this.syncStatus = 'synced';
      }
    }

    this.applyTheme(this.theme);
  }

  async restoreSession() {
    if (typeof SessionSecurity !== 'undefined') {
      const validUser = await SessionSecurity.validateSession(this.users);
      if (validUser) {
        this.currentUser = validUser;
        AuthService.isLocked = false;
        AuthService.initInactivityWatcher();
        return validUser;
      }
    }
    this.currentUser = null;
    AuthService.isLocked = true;
    if (typeof SessionSecurity !== 'undefined') {
      SessionSecurity.clearSession();
    }
    return null;
  }

  // ------------------------------------------------------------------------
  // EVENT BUS (PUB/SUB)
  // ------------------------------------------------------------------------
  on(eventName, listener) {
    this.events.addEventListener(eventName, listener);
  }

  off(eventName, listener) {
    this.events.removeEventListener(eventName, listener);
  }

  emit(eventName, detail = {}) {
    this.events.dispatchEvent(new CustomEvent(eventName, { detail }));
  }

  // ------------------------------------------------------------------------
  // USER & AUTHENTICATION WITH HASHED PIN VERIFICATION
  // ------------------------------------------------------------------------
  async setCurrentUser(user) {
    this.currentUser = user;
    if (user) {
      if (typeof SessionSecurity !== 'undefined') {
        await SessionSecurity.createSession(user);
      } else {
        sessionStorage.setItem('printpro_logged_user_id', user.id);
      }
      AuthService.isLocked = false;
    } else {
      if (typeof SessionSecurity !== 'undefined') {
        SessionSecurity.clearSession();
      } else {
        sessionStorage.removeItem('printpro_logged_user_id');
      }
      AuthService.isLocked = true;
    }
    this.emit('user:changed', { user });
  }

  async verifyAndSwitchUser(enteredPin, targetUserId = null) {
    if (targetUserId) {
      const u = this.users.find(x => (x.id === targetUserId || x.username === targetUserId) && x.active);
      if (u) {
        const stored = u.pin_hash || u.pin;
        const isMatch = await SecurityUtil.verifyPin(enteredPin, stored);
        if (isMatch) {
          if (!u.pin_hash && u.pin) {
            u.pin_hash = await SecurityUtil.hashPin(enteredPin);
            delete u.pin;
            repo.saveUsers(this.users);
          }
          await this.setCurrentUser(u);
          return { success: true, user: u };
        }
        return { success: false, message: 'Invalid PIN for selected user.' };
      }
    }

    // When targetUserId is not specified, evaluate all matching active users
    const matches = [];
    for (const u of this.users) {
      if (!u.active) continue;
      const stored = u.pin_hash || u.pin;
      const isMatch = await SecurityUtil.verifyPin(enteredPin, stored);
      if (isMatch) {
        matches.push(u);
      }
    }

    if (matches.length === 1) {
      const u = matches[0];
      if (!u.pin_hash && u.pin) {
        u.pin_hash = await SecurityUtil.hashPin(enteredPin);
        delete u.pin;
        repo.saveUsers(this.users);
      }
      await this.setCurrentUser(u);
      return { success: true, user: u };
    } else if (matches.length > 1) {
      return {
        success: false,
        ambiguous: true,
        message: 'Multiple accounts share this PIN. For security, please click your specific profile card first.'
      };
    }

    return { success: false, message: 'Invalid PIN code. Please try again.' };
  }

  // ------------------------------------------------------------------------
  // USER MANAGEMENT CRUD (SECURED)
  // ------------------------------------------------------------------------
  async saveUser(userData) {
    if (!AuthService.hasPermission('MANAGE_USERS')) {
      return { success: false, reason: 'UNAUTHORIZED' };
    }

    const isNew = !userData.id;
    const now = new Date().toISOString();

    if (isNew) {
      const pinHash = await SecurityUtil.hashPin(userData.pin || '1234');
      const newUser = {
        id: `usr_${Date.now()}`,
        username: userData.username.toLowerCase().trim(),
        name: userData.name.trim(),
        role: userData.role || 'CASHIER',
        pin_hash: pinHash,
        active: userData.active !== false,
        created_at: now,
        updated_at: now
      };
      this.users.push(newUser);
    } else {
      const idx = this.users.findIndex(u => u.id === userData.id);
      if (idx === -1) return { success: false, reason: 'USER_NOT_FOUND' };

      // Guard: Cannot demote or deactivate the last Super Admin
      if (AuthService.isLastSuperAdmin(userData.id)) {
        if (userData.role !== 'SUPER_ADMIN' || userData.active === false) {
          return { success: false, reason: 'CANNOT_REMOVE_LAST_SUPER_ADMIN' };
        }
      }

      const existing = this.users[idx];
      let pinHash = existing.pin_hash;
      if (userData.pin && userData.pin.trim() !== '') {
        pinHash = await SecurityUtil.hashPin(userData.pin.trim());
      }

      const roleChanged = existing.role !== userData.role;

      this.users[idx] = {
        ...existing,
        username: userData.username !== undefined ? userData.username.toLowerCase().trim() : existing.username,
        name: userData.name !== undefined ? userData.name.trim() : existing.name,
        role: userData.role !== undefined ? userData.role : existing.role,
        pin_hash: pinHash,
        active: userData.active !== undefined ? userData.active : existing.active,
        updated_at: now
      };

      if (roleChanged) {
        this.recordAdjustment(
          'USER_ROLE',
          userData.id,
          { role: existing.role, username: existing.username, name: existing.name },
          { role: userData.role, username: existing.username, name: existing.name },
          `Changed role from ${existing.role} to ${userData.role} for "${existing.name}" (${existing.username})`
        );
      }

      // If current user updated their own info
      if (this.currentUser && this.currentUser.id === userData.id) {
        this.currentUser = this.users[idx];
      }
    }

    repo.saveUsers(this.users);
    this.emit('users:updated', { users: this.users });
    this.emit('user:changed', { user: this.currentUser });
    this.triggerAutoSync();
    return { success: true };
  }

  async updateUserRole(userId, newRole) {
    if (!AuthService.hasPermission('MANAGE_USERS') && !AuthService.hasPermission('EDIT_USER_ROLE')) {
      return { success: false, reason: 'UNAUTHORIZED' };
    }

    const validRoles = ['SUPER_ADMIN', 'ADMIN', 'CASHIER', 'STOCK_MANAGER'];
    if (!validRoles.includes(newRole)) {
      return { success: false, reason: 'INVALID_ROLE' };
    }

    const idx = this.users.findIndex(u => u.id === userId);
    if (idx === -1) return { success: false, reason: 'NOT_FOUND' };

    const existingUser = this.users[idx];
    const oldRole = existingUser.role;

    if (oldRole === newRole) {
      return { success: true, message: 'NO_CHANGE', user: existingUser };
    }

    // Safety guard: cannot demote the last Super Admin
    if (oldRole === 'SUPER_ADMIN' && newRole !== 'SUPER_ADMIN') {
      if (AuthService.isLastSuperAdmin(userId)) {
        return { success: false, reason: 'CANNOT_REMOVE_LAST_SUPER_ADMIN' };
      }
    }

    const now = new Date().toISOString();
    const updatedUser = {
      ...existingUser,
      role: newRole,
      updated_at: now
    };

    this.users[idx] = updatedUser;

    // If current logged-in user changed their own role, update currentUser
    if (this.currentUser && this.currentUser.id === userId) {
      this.currentUser = updatedUser;
    }

    repo.saveUsers(this.users);

    this.recordAdjustment(
      'USER_ROLE',
      userId,
      { role: oldRole, name: existingUser.name, username: existingUser.username },
      { role: newRole, name: existingUser.name, username: existingUser.username },
      `Changed user role from ${oldRole} to ${newRole} for "${existingUser.name}" (${existingUser.username})`
    );

    this.emit('users:updated', { users: this.users });
    this.emit('user:changed', { user: this.currentUser });
    this.triggerAutoSync();

    return { success: true, user: updatedUser, oldRole, newRole };
  }

  deleteUser(userId, permanent = false) {
    if (!AuthService.hasPermission('MANAGE_USERS')) {
      SecurityAuditLog.logEvent('UNAUTHORIZED_ACTION_BLOCKED', 'DANGER', `Unauthorized attempt to delete user ${userId}`);
      return { success: false, reason: 'UNAUTHORIZED' };
    }
    if (permanent && AuthService.getRole() !== 'SUPER_ADMIN') {
      SecurityAuditLog.logEvent('UNAUTHORIZED_ACTION_BLOCKED', 'DANGER', `Non-superadmin attempt to permanently delete user ${userId}`);
      return { success: false, reason: 'SUPER_ADMIN_REQUIRED' };
    }

    // Security check: cannot delete the last Super Admin
    if (AuthService.isLastSuperAdmin(userId)) {
      return { success: false, reason: 'CANNOT_REMOVE_LAST_SUPER_ADMIN' };
    }

    const idx = this.users.findIndex(u => u.id === userId);
    if (idx === -1) return { success: false, reason: 'NOT_FOUND' };

    const existingUser = { ...this.users[idx] };
    if (permanent) {
      this.users.splice(idx, 1);
      SecurityAuditLog.logEvent('USER_DELETED_PERMANENTLY', 'WARN', `Permanently deleted user: ${existingUser.username} (${existingUser.name})`);
    } else {
      this.users[idx].active = false;
      this.users[idx].updated_at = new Date().toISOString();
      SecurityAuditLog.logEvent('USER_DEACTIVATED', 'INFO', `Deactivated user: ${existingUser.username} (${existingUser.name})`);
    }

    repo.saveUsers(this.users);
    this.recordAdjustment(
      'USER',
      userId,
      existingUser,
      permanent ? null : { ...existingUser, active: false },
      `${permanent ? 'Permanently deleted' : 'Deactivated'} staff account: ${existingUser.username} (${existingUser.name})`
    );

    this.emit('users:updated', { users: this.users });
    this.triggerAutoSync();
    if (permanent && this.settings.sync_mode === 'GOOGLE_SHEETS') {
      this.sheetsRepo.deleteRecord('Users', 1, userId);
    }
    return { success: true };
  }

  // ------------------------------------------------------------------------
  // ROLE & GRANULAR FEATURE PERMISSION MATRIX
  // ------------------------------------------------------------------------
  getPermissionsForRole(role) {
    if (!role) return [];
    if (this.settings && this.settings.custom_role_permissions && this.settings.custom_role_permissions[role]) {
      return [...this.settings.custom_role_permissions[role]];
    }
    return (ROLE_PERMISSIONS && ROLE_PERMISSIONS[role]) ? [...ROLE_PERMISSIONS[role]] : [];
  }

  getAllRolePermissions() {
    const roles = ['SUPER_ADMIN', 'ADMIN', 'CASHIER', 'STOCK_MANAGER'];
    const matrix = {};
    for (const r of roles) {
      matrix[r] = this.getPermissionsForRole(r);
    }
    return matrix;
  }

  saveAllRolePermissions(matrix, reason = '') {
    if (!AuthService.hasPermission('MANAGE_USERS') && this.currentUser?.role !== 'SUPER_ADMIN') {
      return { success: false, reason: 'UNAUTHORIZED' };
    }

    // Safety guard: ensure Super Admin retains vital control features so system cannot be rendered unmanageable
    const vitalSuperAdminPermissions = ['dashboard', 'settings', 'MANAGE_USERS', 'EDIT_USER_ROLE', 'FACTORY_RESET'];
    const superAdminPerms = new Set(matrix.SUPER_ADMIN || (ROLE_PERMISSIONS ? ROLE_PERMISSIONS.SUPER_ADMIN : []));
    vitalSuperAdminPermissions.forEach(p => superAdminPerms.add(p));
    matrix.SUPER_ADMIN = Array.from(superAdminPerms);

    const oldPermissions = this.settings.custom_role_permissions || { ...ROLE_PERMISSIONS };
    this.settings.custom_role_permissions = matrix;
    repo.saveSettings(this.settings);

    this.recordAdjustment(
      'ROLE_PERMISSIONS_MATRIX',
      'SYSTEM_RBAC',
      oldPermissions,
      matrix,
      reason || 'Updated role feature permissions in granular RBAC matrix'
    );

    this.emit('permissions:updated', { matrix: this.settings.custom_role_permissions });
    this.emit('settings:updated', { settings: this.settings });
    this.triggerAutoSync();

    return { success: true, matrix: this.settings.custom_role_permissions };
  }

  resetRolePermissionsToDefault() {
    if (!AuthService.hasPermission('MANAGE_USERS') && this.currentUser?.role !== 'SUPER_ADMIN') {
      return { success: false, reason: 'UNAUTHORIZED' };
    }

    const oldPermissions = this.settings.custom_role_permissions || {};
    delete this.settings.custom_role_permissions;
    repo.saveSettings(this.settings);

    this.recordAdjustment(
      'ROLE_PERMISSIONS_MATRIX',
      'SYSTEM_RBAC',
      oldPermissions,
      ROLE_PERMISSIONS,
      'Reset all role feature permissions to system default configuration'
    );

    this.emit('permissions:updated', { matrix: ROLE_PERMISSIONS });
    this.emit('settings:updated', { settings: this.settings });
    this.triggerAutoSync();

    return { success: true };
  }

  // ------------------------------------------------------------------------
  // THEME MANAGEMENT
  // ------------------------------------------------------------------------
  applyTheme(theme) {
    this.theme = theme;
    localStorage.setItem('printpro_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    this.emit('theme:changed', { theme });
  }

  toggleTheme() {
    const nextTheme = this.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme(nextTheme);
  }

  // ------------------------------------------------------------------------
  // POS CART ACTIONS & TOTALS
  // ------------------------------------------------------------------------
  addToCart(product, customOptions = {}) {
    if (product.pricing_type === 'AREA_BASED') {
      const width = parseFloat(customOptions.width_meters) || 1;
      const height = parseFloat(customOptions.height_meters) || 1;
      const area = customOptions.area_sqm || PricingEngine.calculateArea(width, height);
      const rate = parseFloat(product.price_usd) || 0;
      const lineTotal = PricingEngine.calculateAreaPrice(area, rate);

      const cartItem = {
        cart_line_id: `cline_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        product_id: product.id,
        name_en: product.name_en,
        name_kh: product.name_kh,
        pricing_type: 'AREA_BASED',
        width_meters: width,
        height_meters: height,
        area_sqm: area,
        rate_usd: rate,
        unit_price_usd: lineTotal,
        quantity: parseInt(customOptions.quantity, 10) || 1,
        total_usd: lineTotal * (parseInt(customOptions.quantity, 10) || 1),
        note: customOptions.note || ''
      };

      this.cart.items.push(cartItem);
    } else {
      const existingIdx = this.cart.items.findIndex(
        i => i.product_id === product.id && i.pricing_type === 'FIXED'
      );

      if (existingIdx > -1) {
        this.cart.items[existingIdx].quantity += (parseInt(customOptions.quantity, 10) || 1);
        this.cart.items[existingIdx].total_usd = PricingEngine.calculateLineItemTotal(this.cart.items[existingIdx]);
      } else {
        const unitPrice = parseFloat(product.price_usd) || 0;
        const qty = parseInt(customOptions.quantity, 10) || 1;
        this.cart.items.push({
          cart_line_id: `cline_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
          product_id: product.id,
          name_en: product.name_en,
          name_kh: product.name_kh,
          pricing_type: 'FIXED',
          unit_price_usd: unitPrice,
          quantity: qty,
          total_usd: Math.round(unitPrice * qty * 100) / 100
        });
      }
    }

    this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
  }

  updateCartItemQty(lineIdOrIndex, newQty) {
    let idx = -1;
    if (typeof lineIdOrIndex === 'number' && this.cart.items[lineIdOrIndex]) {
      idx = lineIdOrIndex;
    } else {
      idx = this.cart.items.findIndex(i => i.cart_line_id === lineIdOrIndex || i.id === lineIdOrIndex);
    }
    if (idx !== -1 && this.cart.items[idx]) {
      const q = parseInt(newQty, 10);
      if (q > 0) {
        this.cart.items[idx].quantity = q;
        this.cart.items[idx].total_usd = PricingEngine.calculateLineItemTotal(this.cart.items[idx]);
      } else {
        this.cart.items.splice(idx, 1);
      }
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }
  }

  removeCartItem(lineIdOrIndex) {
    let idx = -1;
    if (typeof lineIdOrIndex === 'number' && this.cart.items[lineIdOrIndex]) {
      idx = lineIdOrIndex;
    } else {
      idx = this.cart.items.findIndex(i => i.cart_line_id === lineIdOrIndex || i.id === lineIdOrIndex);
    }
    if (idx !== -1 && this.cart.items[idx]) {
      this.cart.items.splice(idx, 1);
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }
  }

  updateCartQty(indexOrId, newQty) {
    return this.updateCartItemQty(indexOrId, newQty);
  }

  removeFromCart(indexOrId) {
    return this.removeCartItem(indexOrId);
  }

  clearCart() {
    this.cart.items = [];
    this.cart.customer_name = '';
    this.cart.customer_phone = '';
    this.cart.discount_usd = 0;
    this.cart.deposit_usd = 0;
    this.cart.payment_method = 'CASH';
    this.cart.notes = '';
    this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
  }

  setCartCustomer(name, phone) {
    this.cart.customer_name = name;
    this.cart.customer_phone = phone;
  }

  setCartDiscount(discountUsd) {
    this.cart.discount_usd = Math.max(0, parseFloat(discountUsd) || 0);
    this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
  }

  setCartDeposit(depositUsd) {
    this.cart.deposit_usd = Math.max(0, parseFloat(depositUsd) || 0);
    this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
  }

  setCartPaymentMethod(method) {
    this.cart.payment_method = method;
    this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
  }

  getCartTotals() {
    const exchangeRate = this.settings.exchange_rate_khr || 4100;
    return PricingEngine.calculateCartTotals(
      this.cart.items,
      this.cart.discount_usd,
      this.cart.deposit_usd,
      exchangeRate
    );
  }

  // ------------------------------------------------------------------------
  // COMPLETE SALE WORKFLOW (VALIDATION, AUTO-DEDUCTION, INVOICE, AUDIT)
  // ------------------------------------------------------------------------
  validateCartBeforeSale() {
    if (!this.cart || !this.cart.items || this.cart.items.length === 0) {
      return { valid: false, reason: 'CART_EMPTY' };
    }
    const stockCheck = InventoryEngine.validateStockAvailability(this.cart.items, this.products, this.materials);
    if (!stockCheck.valid) {
      return { valid: false, reason: 'INSUFFICIENT_STOCK', errors: stockCheck.errors };
    }
    return { valid: true };
  }

  completeSale() {
    if (this.cart.items.length === 0) {
      return { success: false, reason: 'CART_EMPTY' };
    }

    // 1. Validate Stock Availability
    const stockCheck = InventoryEngine.validateStockAvailability(
      this.cart.items,
      this.products,
      this.materials
    );

    if (!stockCheck.valid) {
      return {
        success: false,
        reason: 'INSUFFICIENT_STOCK',
        errors: stockCheck.errors
      };
    }

    const totals = this.getCartTotals();
    const exchangeRate = this.settings.exchange_rate_khr || 4100;
    const nextInvoiceId = InvoiceEngine.generateInvoiceNumber(this.invoices);

    // 2. Create and Snapshot Invoice
    const invoice = InvoiceEngine.createInvoice({
      id: nextInvoiceId,
      customerName: this.cart.customer_name,
      customerPhone: this.cart.customer_phone,
      cashierId: this.currentUser ? this.currentUser.id : 'cashier',
      cashierName: this.currentUser ? this.currentUser.name : 'Cashier',
      items: this.cart.items,
      totals: totals,
      paymentMethod: this.cart.payment_method,
      exchangeRate: exchangeRate,
      notes: this.cart.notes
    });

    // 3. Compute Auto Stock Deductions and Audit Trail
    const deductionResult = InventoryEngine.computeSaleDeductions(
      this.cart.items,
      this.products,
      this.materials,
      invoice.id,
      this.currentUser ? this.currentUser.id : 'cashier'
    );

    // 4. Commit updates to state and repository
    this.materials = deductionResult.updatedMaterials;
    repo.saveMaterials(this.materials);

    this.movements.unshift(...deductionResult.movements);
    repo.saveMovements(this.movements);

    this.invoices.unshift(invoice);
    repo.saveInvoices(this.invoices);

    if (invoice.deposit_usd > 0) {
      const depositPayment = {
        id: `pay_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        invoice_id: invoice.id,
        amount_usd: invoice.deposit_usd,
        amount_khr: Math.round(invoice.deposit_usd * exchangeRate),
        exchange_rate: exchangeRate,
        payment_method: invoice.payment_method,
        cashier_id: invoice.cashier_id,
        date_time: invoice.created_at,
        notes: 'Initial sale deposit / payment',
        created_at: invoice.created_at
      };
      this.payments.unshift(depositPayment);
      repo.savePayments(this.payments);
    }

    // 5. Clean cart and notify listeners
    this.clearCart();
    this.emit('sale:completed', { invoice });
    this.emit('inventory:updated', { materials: this.materials });

    this.triggerAutoSync();
    return { success: true, invoice };
  }

  // ------------------------------------------------------------------------
  // VOID / CANCEL INVOICE WORKFLOW (REVERTS INVENTORY & ZEROES DEBT)
  // ------------------------------------------------------------------------
  voidInvoice(invoiceId, reason = '') {
    if (!AuthService.hasPermission('VOID_INVOICE')) {
      return { success: false, reason: 'UNAUTHORIZED' };
    }

    const idx = this.invoices.findIndex(i => i.id === invoiceId);
    if (idx === -1) return { success: false, reason: 'NOT_FOUND' };

    const inv = this.invoices[idx];
    if (inv.status === 'CANCELLED') {
      return { success: false, reason: 'ALREADY_CANCELLED' };
    }

    const now = new Date().toISOString();
    const returnMovements = [];

    // Revert inventory deductions for linked products
    for (const item of inv.items) {
      const product = this.products.find(p => p.id === item.product_id);
      if (!product || !product.track_stock || !product.linked_material_id) continue;

      const matIndex = this.materials.findIndex(m => m.id === product.linked_material_id);
      if (matIndex === -1) continue;

      const mat = { ...this.materials[matIndex] };
      const qty = parseInt(item.quantity, 10) || 1;
      let unitsReturned = qty * (product.stock_deduction_qty || 1);

      if (item.pricing_type === 'AREA_BASED') {
        const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
        unitsReturned = Math.round(area * (product.stock_deduction_qty || 1) * qty * 100) / 100;
      }

      const qtyBefore = mat.current_stock;
      const qtyAfter = Math.round((qtyBefore + unitsReturned) * 100) / 100;
      mat.current_stock = qtyAfter;
      mat.updated_at = now;
      this.materials[matIndex] = mat;

      returnMovements.push({
        id: `mov_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        timestamp: now,
        material_id: mat.id,
        material_name_en: mat.name_en,
        material_name_kh: mat.name_kh,
        movement_type: 'STOCK_IN',
        quantity_before: qtyBefore,
        quantity_changed: unitsReturned,
        quantity_after: qtyAfter,
        user_id: this.currentUser ? this.currentUser.id : 'admin',
        reason: `Returned stock from Voided Invoice #${inv.id}: ${reason}`,
        reference_id: inv.id,
        created_at: now
      });
    }

    // Update invoice status
    this.invoices[idx] = {
      ...inv,
      status: 'CANCELLED',
      payment_status: 'CANCELLED',
      balance_due_usd: 0,
      balance_due_khr: 0,
      notes: `${inv.notes ? inv.notes + ' | ' : ''}VOIDED: ${reason} (by ${this.currentUser ? this.currentUser.name : 'Admin'})`,
      updated_at: now
    };

    repo.saveInvoices(this.invoices);
    repo.saveMaterials(this.materials);

    if (returnMovements.length > 0) {
      this.movements.unshift(...returnMovements);
      repo.saveMovements(this.movements);
    }

    // Record adjustment audit
    this.recordAdjustment(
      'INVOICE',
      inv.id,
      { status: inv.status, balance: inv.balance_due_usd },
      { status: 'CANCELLED', balance: 0 },
      `Voided Invoice #${inv.id}: ${reason}`
    );

    this.emit('inventory:updated', { materials: this.materials });
    this.emit('invoices:updated', { invoices: this.invoices });
    this.triggerAutoSync();

    return { success: true, invoice: this.invoices[idx] };
  }

  deleteInvoice(invoiceId, reason = '') {
    if (AuthService.getRole() !== 'SUPER_ADMIN') {
      SecurityAuditLog.logEvent('UNAUTHORIZED_ACTION_BLOCKED', 'DANGER', `Unauthorized attempt to permanently delete invoice #${invoiceId}`);
      return { success: false, reason: 'UNAUTHORIZED' };
    }

    const idx = this.invoices.findIndex(i => i.id === invoiceId);
    if (idx === -1) return { success: false, reason: 'NOT_FOUND' };

    const existingInv = { ...this.invoices[idx] };

    if (existingInv.status !== 'CANCELLED') {
      const now = new Date().toISOString();
      for (const item of existingInv.items || []) {
        const product = this.products.find(p => p.id === item.product_id);
        if (!product || !product.track_stock || !product.linked_material_id) continue;

        const matIndex = this.materials.findIndex(m => m.id === product.linked_material_id);
        if (matIndex === -1) continue;

        const mat = { ...this.materials[matIndex] };
        const qty = parseInt(item.quantity, 10) || 1;
        let unitsReturned = qty * (product.stock_deduction_qty || 1);
        if (item.pricing_type === 'AREA_BASED') {
          const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
          unitsReturned = Math.round(area * (product.stock_deduction_qty || 1) * qty * 100) / 100;
        }
        mat.current_stock = Math.round((mat.current_stock + unitsReturned) * 100) / 100;
        mat.updated_at = now;
        this.materials[matIndex] = mat;
      }
      repo.saveMaterials(this.materials);
    }

    this.invoices.splice(idx, 1);
    repo.saveInvoices(this.invoices);

    this.payments = this.payments.filter(p => p.invoice_id !== invoiceId);
    repo.savePayments(this.payments);

    SecurityAuditLog.logEvent('INVOICE_PERMANENTLY_DELETED', 'WARN', `Invoice #${invoiceId} was permanently deleted: ${reason}`);

    this.recordAdjustment(
      'INVOICE', invoiceId, existingInv, null,
      `Permanently deleted invoice #${invoiceId}: ${reason}`
    );

    this.emit('invoices:updated', { invoices: this.invoices });
    this.emit('inventory:updated', { materials: this.materials });
    this.triggerAutoSync();
    if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
      this.sheetsRepo.deleteRecord('Invoices', 1, invoiceId);
    }
    return { success: true };
  }

  // ------------------------------------------------------------------------
  // DEBTOR PAYMENTS
  // ------------------------------------------------------------------------
  recordSettlementPayment(invoiceId, amountUsd, paymentMethod = 'CASH', notes = '') {
    if (!AuthService.hasPermission('RECORD_PAYMENT')) {
      return { success: false, reason: 'UNAUTHORIZED', message: 'Unauthorized' };
    }

    const invIndex = this.invoices.findIndex(inv => inv.id === invoiceId);
    if (invIndex === -1) return { success: false, reason: 'INVOICE_NOT_FOUND', message: 'Invoice not found' };

    const inv = this.invoices[invIndex];
    const exchangeRate = this.settings.exchange_rate_khr || 4100;
    const result = InvoiceEngine.applyPayment(
      inv,
      amountUsd,
      paymentMethod,
      this.currentUser ? this.currentUser.id : 'admin',
      exchangeRate,
      notes
    );

    if (!result) return { success: false, reason: 'INVALID_AMOUNT', message: 'Invalid payment amount' };

    this.invoices[invIndex] = result.updatedInvoice;
    repo.saveInvoices(this.invoices);

    this.payments.unshift(result.paymentRecord);
    repo.savePayments(this.payments);

    this.emit('payment:recorded', {
      invoice: result.updatedInvoice,
      payment: result.paymentRecord
    });

    this.triggerAutoSync();
    return { success: true, reason: 'SUCCESS', message: 'Payment recorded successfully', invoice: result.updatedInvoice, payment: result.paymentRecord };
  }

  recordPayment(invoiceId, amountUsd, paymentMethod = 'CASH', notes = '') {
    return this.recordSettlementPayment(invoiceId, amountUsd, paymentMethod, notes);
  }

  // ------------------------------------------------------------------------
  // INVENTORY OPERATIONS (PROTECTED)
  // ------------------------------------------------------------------------
  adjustMaterialStock(materialId, qtyChange, reason = '', movementType = 'ADJUSTMENT') {
    if (!AuthService.hasPermission('ADJUST_STOCK') && !AuthService.hasPermission('MANAGE_PRODUCTS') && !AuthService.hasPermission('MANAGE_INVENTORY')) {
      return false;
    }

    const matIndex = this.materials.findIndex(m => m.id === materialId);
    if (matIndex === -1) return false;

    const mat = { ...this.materials[matIndex] };
    const before = mat.current_stock;
    const change = parseFloat(qtyChange) || 0;
    const after = Math.max(0, Math.round((before + change) * 100) / 100);

    mat.current_stock = after;
    mat.updated_at = new Date().toISOString();
    this.materials[matIndex] = mat;
    repo.saveMaterials(this.materials);

    const movement = {
      id: `mov_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      timestamp: mat.updated_at,
      material_id: mat.id,
      material_name_en: mat.name_en,
      material_name_kh: mat.name_kh,
      movement_type: movementType,
      quantity_before: before,
      quantity_changed: change,
      quantity_after: after,
      user_id: this.currentUser ? this.currentUser.id : 'user',
      reason: reason || 'Manual stock update',
      reference_id: '',
      created_at: mat.updated_at
    };

    this.movements.unshift(movement);
    repo.saveMovements(this.movements);

    this.emit('inventory:updated', { materials: this.materials });
    this.triggerAutoSync();
    return mat;
  }

  saveMaterial(materialData) {
    if (!AuthService.hasPermission('MANAGE_INVENTORY') && !AuthService.hasPermission('MANAGE_PRODUCTS')) {
      return false;
    }

    const isNew = !materialData.id;
    const now = new Date().toISOString();
    let savedMat = null;
    if (isNew) {
      savedMat = {
        ...materialData,
        id: materialData.id || `mat_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        current_stock: parseFloat(materialData.current_stock) || 0,
        low_stock_threshold: parseFloat(materialData.low_stock_threshold) || 5,
        cost_usd: parseFloat(materialData.cost_usd) || 0,
        active: true,
        created_at: now,
        updated_at: now
      };
      this.materials.push(savedMat);
    } else {
      const idx = this.materials.findIndex(m => m.id === materialData.id);
      if (idx > -1) {
        savedMat = { ...this.materials[idx], ...materialData, updated_at: now };
        this.materials[idx] = savedMat;
      } else {
        savedMat = {
          ...materialData,
          current_stock: parseFloat(materialData.current_stock) || 0,
          low_stock_threshold: parseFloat(materialData.low_stock_threshold) || 5,
          cost_usd: parseFloat(materialData.cost_usd) || 0,
          active: true,
          created_at: now,
          updated_at: now
        };
        this.materials.push(savedMat);
      }
    }
    repo.saveMaterials(this.materials);
    this.emit('inventory:updated', { materials: this.materials });
    this.triggerAutoSync();
    return savedMat;
  }

  deleteMaterial(materialId) {
    if (!AuthService.hasPermission('MANAGE_INVENTORY')) {
      return false;
    }

    const idx = this.materials.findIndex(m => m.id === materialId);
    if (idx === -1) return false;

    const existingMat = { ...this.materials[idx] };
    this.materials.splice(idx, 1);
    repo.saveMaterials(this.materials);

    // Unlink any products that relied on this material
    let productsModified = false;
    this.products.forEach(p => {
      if (p.linked_material_id === materialId) {
        p.linked_material_id = '';
        p.track_stock = false;
        productsModified = true;
      }
    });
    if (productsModified) {
      repo.saveProducts(this.products);
      this.emit('products:updated', { products: this.products });
    }

    this.recordAdjustment(
      'MATERIAL',
      materialId,
      existingMat,
      null,
      `Permanently deleted material: ${existingMat.name_en || existingMat.name_kh}`
    );

    this.emit('inventory:updated', { materials: this.materials });
    this.triggerAutoSync();
    if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
      this.sheetsRepo.deleteRecord('Materials', 1, materialId);
    }
    return true;
  }

  // ------------------------------------------------------------------------
  // PRODUCT & CATEGORY MANAGEMENT (PROTECTED)
  // ------------------------------------------------------------------------
  saveProduct(productData) {
    if (!AuthService.hasPermission('MANAGE_PRODUCTS')) {
      return false;
    }

    const isNew = !productData.id;
    const now = new Date().toISOString();
    let savedProd = null;
    if (isNew) {
      savedProd = {
        ...productData,
        id: productData.id || `prd_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        price_usd: parseFloat(productData.price_usd) || 0,
        stock_deduction_qty: parseFloat(productData.stock_deduction_qty) || 1,
        track_stock: Boolean(productData.track_stock),
        is_active: true,
        created_at: now,
        updated_at: now
      };
      this.products.push(savedProd);
    } else {
      const idx = this.products.findIndex(p => p.id === productData.id);
      if (idx > -1) {
        savedProd = {
          ...this.products[idx],
          ...productData,
          price_usd: parseFloat(productData.price_usd) || 0,
          stock_deduction_qty: parseFloat(productData.stock_deduction_qty) || 1,
          updated_at: now
        };
        this.products[idx] = savedProd;
      } else {
        savedProd = {
          ...productData,
          price_usd: parseFloat(productData.price_usd) || 0,
          stock_deduction_qty: parseFloat(productData.stock_deduction_qty) || 1,
          track_stock: Boolean(productData.track_stock),
          is_active: true,
          created_at: now,
          updated_at: now
        };
        this.products.push(savedProd);
      }
    }
    repo.saveProducts(this.products);
    this.emit('products:updated', { products: this.products });
    this.triggerAutoSync();
    return savedProd;
  }

  archiveProduct(productId) {
    return this.deleteProduct(productId, false);
  }

  deleteProduct(productId, permanent = true) {
    if (!AuthService.hasPermission('MANAGE_PRODUCTS')) {
      return false;
    }

    const idx = this.products.findIndex(p => p.id === productId);
    if (idx === -1) return false;

    const existingProduct = { ...this.products[idx] };

    if (permanent) {
      this.products.splice(idx, 1);
    } else {
      this.products[idx].is_active = false;
      this.products[idx].updated_at = new Date().toISOString();
    }

    repo.saveProducts(this.products);
    this.recordAdjustment(
      'PRODUCT',
      productId,
      existingProduct,
      permanent ? null : { ...existingProduct, is_active: false },
      `${permanent ? 'Permanently deleted' : 'Archived'} product: ${existingProduct.name_en || existingProduct.name_kh}`
    );

    this.emit('products:updated', { products: this.products });
    this.triggerAutoSync();
    if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
      this.sheetsRepo.deleteRecord('Products', 1, productId);
    }
    return true;
  }

  saveCategory(catData) {
    if (!AuthService.hasPermission('MANAGE_PRODUCTS')) {
      return false;
    }

    const isNew = !catData.id;
    const now = new Date().toISOString();
    if (isNew) {
      this.categories.push({
        ...catData,
        id: `cat_${Date.now()}`,
        sort_order: parseInt(catData.sort_order, 10) || this.categories.length + 1,
        active: true,
        created_at: now,
        updated_at: now
      });
    } else {
      const idx = this.categories.findIndex(c => c.id === catData.id);
      if (idx > -1) {
        this.categories[idx] = { ...this.categories[idx], ...catData, updated_at: now };
      }
    }
    repo.saveCategories(this.categories);
    this.emit('categories:updated', { categories: this.categories });
    this.triggerAutoSync();
    return true;
  }

  deleteCategory(categoryId) {
    if (!AuthService.hasPermission('MANAGE_PRODUCTS')) {
      return false;
    }

    const idx = this.categories.findIndex(c => c.id === categoryId);
    if (idx === -1) return false;

    const existingCat = { ...this.categories[idx] };
    this.categories.splice(idx, 1);
    repo.saveCategories(this.categories);

    this.recordAdjustment(
      'CATEGORY',
      categoryId,
      existingCat,
      null,
      `Permanently deleted category: ${existingCat.name_en || existingCat.name_kh}`
    );

    this.emit('categories:updated', { categories: this.categories });
    this.triggerAutoSync();
    if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
      this.sheetsRepo.deleteRecord('Categories', 1, categoryId);
    }
    return true;
  }

  // ------------------------------------------------------------------------
  // INVOICE DELETION (SUPER ADMIN / ADMIN CORRECTION)
  // ------------------------------------------------------------------------
  deleteInvoice(invoiceId, reason = '') {
    if (!AuthService.hasPermission('VOID_INVOICE')) {
      return { success: false, reason: 'UNAUTHORIZED' };
    }

    const idx = this.invoices.findIndex(i => i.id === invoiceId);
    if (idx === -1) return { success: false, reason: 'NOT_FOUND' };

    const existingInv = { ...this.invoices[idx] };

    // If invoice was active (not CANCELLED), return stock
    if (existingInv.status !== 'CANCELLED') {
      const now = new Date().toISOString();
      for (const item of existingInv.items || []) {
        const product = this.products.find(p => p.id === item.product_id);
        if (!product || !product.track_stock || !product.linked_material_id) continue;

        const matIndex = this.materials.findIndex(m => m.id === product.linked_material_id);
        if (matIndex === -1) continue;

        const mat = { ...this.materials[matIndex] };
        const qty = parseInt(item.quantity, 10) || 1;
        let unitsReturned = qty * (product.stock_deduction_qty || 1);
        if (item.pricing_type === 'AREA_BASED') {
          const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
          unitsReturned = Math.round(area * (product.stock_deduction_qty || 1) * qty * 100) / 100;
        }
        mat.current_stock = Math.round((mat.current_stock + unitsReturned) * 100) / 100;
        mat.updated_at = now;
        this.materials[matIndex] = mat;
      }
      repo.saveMaterials(this.materials);
    }

    this.invoices.splice(idx, 1);
    repo.saveInvoices(this.invoices);

    // Remove associated payments
    this.payments = this.payments.filter(p => p.invoice_id !== invoiceId);
    repo.savePayments(this.payments);

    this.recordAdjustment(
      'INVOICE',
      invoiceId,
      existingInv,
      null,
      `Permanently deleted invoice #${invoiceId}: ${reason}`
    );

    this.emit('invoices:updated', { invoices: this.invoices });
    this.emit('inventory:updated', { materials: this.materials });
    this.triggerAutoSync();
    if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
      this.sheetsRepo.deleteRecord('Invoices', 1, invoiceId);
    }
    return { success: true };
  }

  // ------------------------------------------------------------------------
  // ADJUSTMENTS & AUDITING
  // ------------------------------------------------------------------------
  recordAdjustment(targetType, targetId, detailsBefore, detailsAfter, reason) {
    const now = new Date().toISOString();
    const adj = {
      id: `adj_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      date_time: now,
      target_type: targetType,
      target_id: targetId,
      details_before: detailsBefore,
      details_after: detailsAfter,
      user_id: this.currentUser ? this.currentUser.id : 'admin',
      user_name: this.currentUser ? this.currentUser.name : 'Admin',
      reason: (reason || '').trim(),
      created_at: now
    };
    this.adjustments.unshift(adj);
    repo.saveAdjustments(this.adjustments);
    this.emit('adjustments:updated', { adjustments: this.adjustments });
    return adj;
  }

  // ------------------------------------------------------------------------
  // SETTINGS & CLOUD SYNC
  // ------------------------------------------------------------------------
  updateSettings(newSettings) {
    if (!AuthService.hasPermission('CHANGE_SETTINGS')) {
      return false;
    }

    this.settings = { ...this.settings, ...newSettings };
    repo.saveSettings(this.settings);
    if (this.settings.google_apps_script_url) {
      this.sheetsRepo.setUrl(this.settings.google_apps_script_url);
    }
    this.emit('settings:updated', { settings: this.settings });
    this.triggerAutoSync();
    return true;
  }

  async triggerAutoSync() {
    if (this.settings.sync_mode !== 'GOOGLE_SHEETS' || !this.settings.google_apps_script_url) {
      this.syncStatus = 'local';
      this.emit('sync:status', { status: 'local' });
      return { success: false, reason: 'LOCAL_MODE' };
    }

    this.syncStatus = 'syncing';
    this.emit('sync:status', { status: 'syncing' });

    const fullDump = repo.exportAll();
    const res = await this.sheetsRepo.syncFullDatabase(fullDump);

    if (res.success) {
      this.syncStatus = 'synced';
    } else {
      this.syncStatus = 'local';
    }
    this.emit('sync:status', { 
      status: this.syncStatus, 
      message: res.message,
      details: res.details,
      synced_at: res.synced_at || new Date().toISOString()
    });
    return res;
  }

  async forceSyncNow() {
    if (!this.settings.google_apps_script_url) {
      return { success: false, message: 'Google Apps Script URL is missing.' };
    }
    this.syncStatus = 'syncing';
    this.emit('sync:status', { status: 'syncing' });

    const fullDump = repo.exportAll();
    const res = await this.sheetsRepo.syncFullDatabase(fullDump);
    this.syncStatus = res.success ? 'synced' : 'local';
    this.emit('sync:status', { 
      status: this.syncStatus, 
      message: res.message,
      details: res.details,
      synced_at: res.synced_at || new Date().toISOString()
    });
    return res;
  }

  async factoryReset() {
    if (AuthService.getRole() !== 'SUPER_ADMIN') {
      SecurityAuditLog.logEvent('UNAUTHORIZED_ACTION_BLOCKED', 'DANGER', 'Unauthorized attempt to execute factory reset');
      return false;
    }
    SecurityAuditLog.logEvent('FACTORY_RESET_EXECUTED', 'DANGER', 'Full system factory reset was executed by Super Admin');
    if (this.settings.sync_mode === 'GOOGLE_SHEETS' && this.settings.google_apps_script_url) {
      try {
        await this.sheetsRepo.purgeDatabase();
      } catch (e) {
        console.warn('Google sheets purge error during factory reset:', e);
      }
    }
    repo.factoryReset();
    this.loadState();
    this.emit('inventory:updated', { materials: this.materials });
    this.emit('products:updated', { products: this.products });
    this.emit('categories:updated', { categories: this.categories });
    this.emit('invoices:updated', { invoices: this.invoices });
    this.emit('users:updated', { users: this.users });
    this.emit('settings:updated', { settings: this.settings });
    await this.triggerAutoSync();
    return true;
  }
}

export const store = new Store();
