/**
 * ==========================================================================
 * CAMBODIA PRINT & FRAME POS - GOOGLE SHEETS DATABASE ADAPTER
 * Multi-tab sheet data-access layer for Google Sheets persistent storage.
 * Guarantees that deleted or modified records in POS are completely removed
 * and accurately updated in the Google Spreadsheet without stale rows.
 * ==========================================================================
 */

var SheetsDb = {
  SHEET_NAMES: {
    INVOICES: 'Invoices',
    INVOICE_ITEMS: 'InvoiceItems',
    MATERIALS: 'Materials',
    MOVEMENTS: 'InventoryMovements',
    PRODUCTS: 'Products',
    CATEGORIES: 'Categories',
    PAYMENTS: 'Payments',
    ADJUSTMENTS: 'Adjustments',
    USERS: 'Users',
    SETTINGS: 'Settings'
  },

  HEADERS: {
    INVOICES: [
      'Invoice ID', 'UUID', 'Date & Time', 'Customer Name', 'Phone', 'Cashier',
      'Subtotal USD', 'Discount USD', 'Grand Total USD', 'Grand Total KHR',
      'Paid USD', 'Balance Due USD', 'Method', 'Payment Status', 'Status'
    ],
    INVOICE_ITEMS: [
      'Line Item ID', 'Invoice ID', 'Product ID', 'Name EN', 'Name KH',
      'Pricing Type', 'Width (m)', 'Height (m)', 'Area (m2)', 'Rate USD',
      'Quantity', 'Unit Price USD', 'Subtotal USD'
    ],
    MATERIALS: [
      'Material ID', 'Name EN', 'Name KH', 'Unit', 'Current Stock',
      'Low Threshold', 'Cost USD', 'Active', 'Last Updated'
    ],
    MOVEMENTS: [
      'Movement ID', 'Timestamp', 'Material ID', 'Material Name EN', 'Material Name KH',
      'Movement Type', 'Qty Before', 'Qty Changed', 'Qty After', 'User ID', 'Reason', 'Reference ID'
    ],
    PRODUCTS: [
      'Product ID', 'Name EN', 'Name KH', 'Category ID', 'Pricing Type',
      'Price USD', 'Track Stock', 'Linked Material ID', 'Deduction Qty', 'Active'
    ],
    CATEGORIES: [
      'Category ID', 'Name EN', 'Name KH', 'Icon', 'Sort Order', 'Active'
    ],
    PAYMENTS: [
      'Payment ID', 'Invoice ID', 'Date & Time', 'Amount USD', 'Amount KHR',
      'Exchange Rate', 'Payment Method', 'Cashier', 'Notes'
    ],
    ADJUSTMENTS: [
      'Adjustment ID', 'Date & Time', 'Target Type', 'Target ID',
      'Details Before', 'Details After', 'User ID', 'User Name', 'Reason'
    ],
    USERS: [
      'User ID', 'Username', 'Name', 'Role', 'Active', 'Created At'
    ],
    SETTINGS: [
      'Setting Key', 'Value', 'Last Updated'
    ]
  },

  getSpreadsheet: function() {
    return SpreadsheetApp.getActiveSpreadsheet();
  },

  /**
   * Retrieves an existing sheet by name or creates it with formatted headers.
   */
  getOrCreateSheet: function(sheetName, headers) {
    var ss = this.getSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      if (headers && headers.length > 0) {
        sheet.appendRow(headers);
        var headerRange = sheet.getRange(1, 1, 1, headers.length);
        headerRange.setFontWeight('bold');
        headerRange.setBackground('#f1f5f9');
        headerRange.setFontColor('#0f172a');
        sheet.setFrozenRows(1);
      }
    }
    return sheet;
  },

  /**
   * Cleanly rewrites a sheet's data content.
   * Completely clears any old/stale/deleted rows and writes the active dataset.
   * If rows is empty, headers remain cleanly intact with 0 data rows.
   */
  rewriteSheet: function(sheetName, headers, rows) {
    var sheet = this.getOrCreateSheet(sheetName, headers);
    
    // Clear all contents (data + formatting) to purge deleted/orphaned rows
    sheet.clearContents();

    // Re-apply frozen header row
    if (headers && headers.length > 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#f1f5f9');
      headerRange.setFontColor('#0f172a');
      sheet.setFrozenRows(1);
    }

    // Write all current valid rows
    if (rows && rows.length > 0) {
      sheet.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
    }

    return rows ? rows.length : 0;
  },

  /**
   * Full database synchronization.
   * Synchronizes all 10 entity collections from the POS client.
   * Every sheet is rewritten with the active state, guaranteeing that deleted
   * items disappear completely and modified items reflect their latest values.
   */
  syncFullDatabase: function(dump) {
    if (!dump) return { count: 0 };
    var results = {};

    // 1. Invoices & Line Items
    if (dump.invoices !== undefined) {
      results.invoices = this.syncInvoices(dump.invoices);
    }

    // 2. Products (excludes permanently deleted; modified products updated)
    if (dump.products !== undefined) {
      results.products = this.syncProducts(dump.products);
    }

    // 3. Categories (deleted categories removed; modified categories updated)
    if (dump.categories !== undefined) {
      results.categories = this.syncCategories(dump.categories);
    }

    // 4. Materials (deleted materials removed; stock and costs updated)
    if (dump.materials !== undefined) {
      results.materials = this.syncMaterials(dump.materials);
    }

    // 5. Inventory Movements (audit log)
    if (dump.movements !== undefined) {
      results.movements = this.syncMovements(dump.movements);
    }

    // 6. Payments (debt settlements and deposits)
    if (dump.payments !== undefined) {
      results.payments = this.syncPayments(dump.payments);
    }

    // 7. Adjustments (audit trail)
    if (dump.adjustments !== undefined) {
      results.adjustments = this.syncAdjustments(dump.adjustments);
    }

    // 8. Staff Users (deleted staff removed; active profiles updated)
    if (dump.users !== undefined) {
      results.users = this.syncUsers(dump.users);
    }

    // 9. Settings (exchange rates, shop profiles, policies)
    if (dump.settings !== undefined) {
      results.settings = this.syncSettings(dump.settings);
    }

    results.synced_at = new Date().toISOString();
    return results;
  },

  /**
   * Rewrites Invoices and InvoiceItems sheets.
   * Deleted invoices and their line items are completely removed.
   * Modified invoice balances, payment statuses, and void/cancellation statuses are updated.
   */
  syncInvoices: function(invoices) {
    invoices = invoices || [];
    var invRows = [];
    var itemRows = [];

    invoices.forEach(function(inv) {
      invRows.push([
        inv.id || '',
        inv.uuid || '',
        inv.created_at || '',
        inv.customer_name || 'Walk-in Customer',
        inv.customer_phone || '',
        inv.cashier_name || '',
        parseFloat(inv.subtotal_usd) || 0,
        parseFloat(inv.discount_usd) || 0,
        parseFloat(inv.grand_total_usd) || 0,
        parseInt(inv.grand_total_khr, 10) || 0,
        parseFloat(inv.paid_amount_usd) || 0,
        parseFloat(inv.balance_due_usd) || 0,
        inv.payment_method || 'CASH',
        inv.payment_status || 'PAID',
        inv.status || 'COMPLETED'
      ]);

      if (inv.items && inv.items.length > 0) {
        inv.items.forEach(function(it) {
          itemRows.push([
            it.id || it.cart_line_id || ('it_' + inv.id + '_' + Math.random().toString(36).substr(2, 5)),
            inv.id,
            it.product_id || '',
            it.product_name_en || it.name_en || '',
            it.product_name_kh || it.name_kh || '',
            it.pricing_type || 'FIXED',
            it.width_meters !== undefined ? it.width_meters : '',
            it.height_meters !== undefined ? it.height_meters : '',
            it.area_sqm !== undefined ? it.area_sqm : '',
            parseFloat(it.rate_usd || it.unit_price_usd) || 0,
            parseFloat(it.quantity) || 1,
            parseFloat(it.unit_price_usd) || 0,
            parseFloat(it.subtotal_usd) || 0
          ]);
        });
      }
    });

    var invCount = this.rewriteSheet(this.SHEET_NAMES.INVOICES, this.HEADERS.INVOICES, invRows);
    var itemCount = this.rewriteSheet(this.SHEET_NAMES.INVOICE_ITEMS, this.HEADERS.INVOICE_ITEMS, itemRows);

    return { invoices: invCount, items: itemCount };
  },

  /**
   * Rewrites Products sheet.
   * Completely removes deleted products and writes active catalog with latest prices & stock links.
   */
  syncProducts: function(products) {
    products = products || [];
    // Only include products that are active and not deleted
    var activeProducts = products.filter(function(p) {
      return p && p.is_active !== false;
    });

    var rows = activeProducts.map(function(p) {
      return [
        p.id || '',
        p.name_en || '',
        p.name_kh || '',
        p.category_id || '',
        p.pricing_type || 'FIXED',
        parseFloat(p.price_usd) || 0,
        Boolean(p.track_stock),
        p.linked_material_id || '',
        parseFloat(p.stock_deduction_qty) || 1,
        p.is_active !== false
      ];
    });

    return this.rewriteSheet(this.SHEET_NAMES.PRODUCTS, this.HEADERS.PRODUCTS, rows);
  },

  /**
   * Rewrites Categories sheet.
   * Completely removes deleted categories.
   */
  syncCategories: function(categories) {
    categories = categories || [];
    var activeCategories = categories.filter(function(c) {
      return c && c.active !== false;
    });

    var rows = activeCategories.map(function(c) {
      return [
        c.id || '',
        c.name_en || '',
        c.name_kh || '',
        c.icon || '📁',
        parseInt(c.sort_order, 10) || 1,
        c.active !== false
      ];
    });

    return this.rewriteSheet(this.SHEET_NAMES.CATEGORIES, this.HEADERS.CATEGORIES, rows);
  },

  /**
   * Rewrites Materials sheet.
   * Completely removes deleted materials and reflects latest current stock and costs.
   */
  syncMaterials: function(materials) {
    materials = materials || [];
    var activeMaterials = materials.filter(function(m) {
      return m && m.active !== false;
    });

    var rows = activeMaterials.map(function(m) {
      return [
        m.id || '',
        m.name_en || '',
        m.name_kh || '',
        m.unit || 'pcs',
        parseFloat(m.current_stock) || 0,
        parseFloat(m.low_stock_threshold) || 5,
        parseFloat(m.cost_usd) || 0,
        m.active !== false,
        m.updated_at || new Date().toISOString()
      ];
    });

    return this.rewriteSheet(this.SHEET_NAMES.MATERIALS, this.HEADERS.MATERIALS, rows);
  },

  /**
   * Rewrites Inventory Movements sheet.
   */
  syncMovements: function(movements) {
    movements = movements || [];
    var rows = movements.map(function(mov) {
      return [
        mov.id || '',
        mov.timestamp || mov.created_at || '',
        mov.material_id || '',
        mov.material_name_en || '',
        mov.material_name_kh || '',
        mov.movement_type || 'ADJUSTMENT',
        parseFloat(mov.quantity_before) || 0,
        parseFloat(mov.quantity_changed) || 0,
        parseFloat(mov.quantity_after) || 0,
        mov.user_id || '',
        mov.reason || '',
        mov.reference_id || ''
      ];
    });

    return this.rewriteSheet(this.SHEET_NAMES.MOVEMENTS, this.HEADERS.MOVEMENTS, rows);
  },

  /**
   * Rewrites Payments sheet.
   */
  syncPayments: function(payments) {
    payments = payments || [];
    var rows = payments.map(function(pay) {
      return [
        pay.id || '',
        pay.invoice_id || '',
        pay.date_time || pay.created_at || '',
        parseFloat(pay.amount_usd) || 0,
        parseInt(pay.amount_khr, 10) || 0,
        parseFloat(pay.exchange_rate) || 4100,
        pay.payment_method || 'CASH',
        pay.cashier_id || '',
        pay.notes || ''
      ];
    });

    return this.rewriteSheet(this.SHEET_NAMES.PAYMENTS, this.HEADERS.PAYMENTS, rows);
  },

  /**
   * Rewrites Item Adjustments sheet.
   */
  syncAdjustments: function(adjustments) {
    adjustments = adjustments || [];
    var rows = adjustments.map(function(adj) {
      return [
        adj.id || '',
        adj.date_time || adj.created_at || '',
        adj.target_type || '',
        adj.target_id || '',
        typeof adj.details_before === 'object' ? JSON.stringify(adj.details_before) : String(adj.details_before || ''),
        typeof adj.details_after === 'object' ? JSON.stringify(adj.details_after) : String(adj.details_after || ''),
        adj.user_id || '',
        adj.user_name || '',
        adj.reason || ''
      ];
    });

    return this.rewriteSheet(this.SHEET_NAMES.ADJUSTMENTS, this.HEADERS.ADJUSTMENTS, rows);
  },

  /**
   * Rewrites Staff Users sheet.
   * Completely removes deleted users. Does NOT store raw PINs in Google Sheets.
   */
  syncUsers: function(users) {
    users = users || [];
    var activeUsers = users.filter(function(u) {
      return u && u.active !== false;
    });

    var rows = activeUsers.map(function(u) {
      return [
        u.id || '',
        u.username || '',
        u.name || '',
        u.role || 'CASHIER',
        u.active !== false,
        u.created_at || new Date().toISOString()
      ];
    });

    return this.rewriteSheet(this.SHEET_NAMES.USERS, this.HEADERS.USERS, rows);
  },

  /**
   * Rewrites Settings sheet.
   */
  syncSettings: function(settings) {
    settings = settings || {};
    var rows = [];
    var now = new Date().toISOString();

    for (var key in settings) {
      if (settings.hasOwnProperty(key)) {
        var val = settings[key];
        rows.push([
          key,
          typeof val === 'object' ? JSON.stringify(val) : String(val),
          now
        ]);
      }
    }

    return this.rewriteSheet(this.SHEET_NAMES.SETTINGS, this.HEADERS.SETTINGS, rows);
  },

  /**
   * Directly deletes a row matching an ID in the specified sheet.
   * For invoices, also deletes associated line items and payments.
   */
  deleteRowById: function(sheetName, idColIndex, idValue) {
    var ss = this.getSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) return { success: false, message: 'Sheet not found: ' + sheetName };

    idColIndex = idColIndex || 1;
    var lastRow = sheet.getLastRow();
    var deletedCount = 0;

    if (lastRow > 1) {
      var ids = sheet.getRange(2, idColIndex, lastRow - 1, 1).getValues();
      // Iterate backwards to safely delete rows without changing preceding indices
      for (var i = ids.length - 1; i >= 0; i--) {
        if (String(ids[i][0]) === String(idValue)) {
          sheet.deleteRow(i + 2);
          deletedCount++;
        }
      }
    }

    // Cascade deletion for Invoices -> InvoiceItems & Payments
    if (sheetName === this.SHEET_NAMES.INVOICES) {
      this.deleteRowsByForeignKey(this.SHEET_NAMES.INVOICE_ITEMS, 2, idValue);
      this.deleteRowsByForeignKey(this.SHEET_NAMES.PAYMENTS, 2, idValue);
    }

    return { success: true, deletedCount: deletedCount, id: idValue, sheet: sheetName };
  },

  /**
   * Helper to delete rows in a related table matching a foreign key.
   */
  deleteRowsByForeignKey: function(sheetName, fkColIndex, fkValue) {
    var ss = this.getSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) return 0;

    var lastRow = sheet.getLastRow();
    var count = 0;
    if (lastRow > 1) {
      var values = sheet.getRange(2, fkColIndex, lastRow - 1, 1).getValues();
      for (var i = values.length - 1; i >= 0; i--) {
        if (String(values[i][0]) === String(fkValue)) {
          sheet.deleteRow(i + 2);
          count++;
        }
      }
    }
    return count;
  },

  /**
   * Updates an existing row by ID or appends if not found.
   */
  updateRowById: function(sheetName, idColIndex, idValue, newRowData) {
    var ss = this.getSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) return { success: false, message: 'Sheet not found: ' + sheetName };

    idColIndex = idColIndex || 1;
    var lastRow = sheet.getLastRow();
    var foundIndex = -1;

    if (lastRow > 1) {
      var ids = sheet.getRange(2, idColIndex, lastRow - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === String(idValue)) {
          foundIndex = i + 2;
          break;
        }
      }
    }

    if (foundIndex > 0) {
      sheet.getRange(foundIndex, 1, 1, newRowData.length).setValues([newRowData]);
      return { success: true, action: 'updated', row: foundIndex };
    } else {
      sheet.appendRow(newRowData);
      return { success: true, action: 'appended', row: sheet.getLastRow() };
    }
  },

  /**
   * Purges all data rows from all 10 sheets, restoring pristine blank headers.
   */
  purgeAllDatabase: function() {
    var results = {};
    for (var key in this.SHEET_NAMES) {
      var sheetName = this.SHEET_NAMES[key];
      var headers = this.HEADERS[key];
      results[sheetName] = this.rewriteSheet(sheetName, headers, []);
    }
    return results;
  }
};
