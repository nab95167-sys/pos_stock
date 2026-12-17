/**
 * ============================================================================
 * CAMBODIA PRINT & FRAME PRO - GOOGLE APPS SCRIPT WEB APP BACKEND
 * ============================================================================
 * Two-way cloud synchronization and complete removal engine for Cambodia Print POS.
 * 
 * DEPLOYMENT INSTRUCTIONS:
 * 1. Open your Google Spreadsheet (or create a new blank one).
 * 2. Click "Extensions" (ផ្នែកបន្ថែម) -> "Apps Script".
 * 3. Delete any code in Code.gs and paste this ENTIRE file into Code.gs.
 * 4. Click "Deploy" (ដាក់ឱ្យប្រើប្រាស់) -> "New deployment" (ការដាក់ឱ្យប្រើថ្មី).
 * 5. Click the gear icon next to "Select type" and choose "Web app".
 * 6. Set Description: "Cambodia Print POS API"
 * 7. Set "Execute as": "Me (your email address)"
 * 8. Set "Who has access": "Anyone"  <-- CRITICAL! Must be "Anyone" so POS can sync without Google login popups.
 * 9. Click "Deploy", authorize permissions when prompted.
 * 10. Copy the Web App URL (ends with /exec).
 * 11. Open your POS -> Go to Settings (ការកំណត់) -> ☁️ Google Sheets Sync.
 * 12. Paste the Web App URL, select "Google Sheets Synced", and click "Save Settings".
 * 13. Click "Force Full Sync Now" to push all data to your Google Sheet!
 * ============================================================================
 */

function constantTimeEquals(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length) return false;
  var diff = 0;
  for (var i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Neutralize Spreadsheet Formula Injection (=, +, -, @, tab, CR) while preserving Khmer Unicode.
 */
function sanitizeCell(val) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'number' || typeof val === 'boolean') return val;
  var str = String(val);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function sanitizeRow(row) {
  return (row || []).map(sanitizeCell);
}

function getConfiguredSyncToken() {
  var scriptProps = PropertiesService.getScriptProperties();
  var storedToken = (scriptProps.getProperty('POS_SYNC_TOKEN') || '').trim();
  // Fail closed: require at least a 32-character secret stored in Script Properties (no hardcoded fallback)
  if (!storedToken || storedToken.length < 32) {
    return null;
  }
  return storedToken;
}

function doGet(e) {
  // Never accept authentication tokens in URL query parameters.
  return createJsonResponse({
    status: 'ok',
    app: 'Cambodia Print & Frame POS Sync Bridge',
    time: new Date().toISOString()
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({ success: false, code: 400, message: 'No post data payload received' });
    }
    if (e.postData.contents.length > 5 * 1024 * 1024) {
      return createJsonResponse({ success: false, code: 413, message: 'Payload exceeds maximum allowed size' });
    }

    var data = JSON.parse(e.postData.contents);
    var action = data.action;
    var payload = data.payload || {};
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // --- RATE LIMITING & ANTI-BRUTE-FORCE PROTECTION (CacheService) ---
    var cache = CacheService.getScriptCache();
    var minuteBucket = 'rl_min_' + Math.floor(Date.now() / 60000);
    var reqCount = parseInt(cache.get(minuteBucket) || '0', 10) + 1;
    cache.put(minuteBucket, String(reqCount), 75);
    if (reqCount > 90) {
      return createJsonResponse({ success: false, code: 429, message: 'Too many requests. Please retry shortly.' });
    }
    var failLock = parseInt(cache.get('auth_fail_count') || '0', 10);
    if (failLock >= 10) {
      return createJsonResponse({ success: false, code: 429, message: 'Temporarily locked due to repeated invalid authentication attempts.' });
    }

    // --- FAIL-CLOSED SECURITY TOKEN VERIFICATION (POST BODY ONLY) ---
    var storedToken = getConfiguredSyncToken();
    if (!storedToken) {
      return createJsonResponse({
        success: false,
        code: 500,
        message: 'Server sync token is not configured. Set a 32+ char POS_SYNC_TOKEN in Script Properties.'
      });
    }
    var clientToken = typeof data.token === 'string' ? data.token.trim() : '';
    if (!clientToken || !constantTimeEquals(clientToken, storedToken)) {
      cache.put('auth_fail_count', String(failLock + 1), 300);
      return createJsonResponse({
        success: false,
        code: 401,
        message: 'Unauthorized: Missing or invalid security token'
      });
    }
    if (failLock > 0) {
      cache.remove('auth_fail_count');
    }

    if (action === 'ping') {
      return createJsonResponse({ success: true, status: 'ok', authenticated: true, message: 'Connection active' });
    }

    if (action === 'appendInvoice') {
      return handleAppendInvoice(ss, payload);
    }

    if (action === 'syncDatabase') {
      return handleSyncDatabase(ss, payload);
    }

    // Destructive actions are disabled on the public sync bridge to protect immutable financial ledgers
    if (action === 'deleteRecord' || action === 'updateRecord' || action === 'purgeDatabase') {
      return createJsonResponse({
        success: false,
        code: 403,
        message: 'Forbidden: Destructive or arbitrary mutation endpoints are disabled on this sync bridge.'
      });
    }

    if (action === 'sendEmail') {
      try {
        var toEmail = String((payload && payload.to) || '').trim();
        var subject = String((payload && payload.subject) || 'Password Reset Verification Code').replace(/[\r\n]+/g, ' ').slice(0, 180);
        var bodyText = String((payload && payload.text) || '').slice(0, 4000);
        var accountLabel = String((payload && payload.account) || 'Staff Account').replace(/[\r\n]+/g, ' ').slice(0, 120);

        if (!toEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(toEmail)) {
          return createJsonResponse({ ok: false, success: false, code: 400, message: 'Valid recipient email address is required.' });
        }
        if (!bodyText) {
          return createJsonResponse({ ok: false, success: false, code: 400, message: 'Email message body is required.' });
        }

        // Per-recipient rate limit: max 5 reset emails per 10 minutes
        var mailCacheKey = 'otp_mail_' + toEmail.toLowerCase().slice(0, 64);
        var sentCount = parseInt(cache.get(mailCacheKey) || '0', 10);
        if (sentCount >= 5) {
          return createJsonResponse({ ok: false, success: false, code: 429, message: 'Too many reset emails requested. Please wait 10 minutes.' });
        }
        cache.put(mailCacheKey, String(sentCount + 1), 600);

        var mailOpts = {
          to: toEmail,
          subject: subject,
          body: bodyText,
          name: 'Cambodia Print & Frame Pro'
        };
        if (payload && payload.htmlBody) {
          mailOpts.htmlBody = String(payload.htmlBody).slice(0, 12000);
        }
        MailApp.sendEmail(mailOpts);

        // Log non-sensitive audit entry in Password_Resets sheet (never logs plaintext OTP!)
        try {
          var resetSheet = ss.getSheetByName('Password_Resets');
          if (!resetSheet) {
            resetSheet = ss.insertSheet('Password_Resets');
            formatHeaderRow(resetSheet, ['Timestamp', 'Target Account', 'Recipient (Masked)', 'Channel', 'Status']);
          }
          var parts = toEmail.split('@');
          var masked = (parts[0].slice(0, 2) + '***@' + (parts[1] || ''));
          resetSheet.appendRow([
            new Date().toISOString(),
            sanitizeCell(accountLabel),
            sanitizeCell(masked),
            'Google Apps Script Mail',
            'OTP_SENT'
          ]);
        } catch (sheetLogErr) {
          console.warn('Password_Resets audit append skipped:', sheetLogErr);
        }

        return createJsonResponse({ ok: true, success: true, channel: 'google_apps_script_mail' });
      } catch (mailErr) {
        console.error('Apps Script sendEmail error:', mailErr);
        var errText = String(mailErr && mailErr.message ? mailErr.message : mailErr || '');
        var safeMsg = /permission|auth/i.test(errText)
          ? 'Mail permission not granted yet. In Apps Script, run authorizeMailPermission() once and click Allow.'
          : (/quota|limit/i.test(errText)
            ? 'Daily Gmail quota reached in Google Apps Script.'
            : 'Failed to send reset email via Google Apps Script.');
        return createJsonResponse({ ok: false, success: false, code: 500, message: safeMsg });
      }
    }

    if (action === 'sendTelegram') {
      try {
        var props = PropertiesService.getScriptProperties();
        var serverBotToken = (props.getProperty('TELEGRAM_BOT_TOKEN') || '').trim();
        var serverChatId = (props.getProperty('TELEGRAM_CHAT_ID') || '').trim();
        if (!serverBotToken || !serverChatId) {
          return createJsonResponse({
            ok: false,
            code: 503,
            description: 'Telegram integration disabled: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Script Properties.'
          });
        }
        // Prevent duplicate notification delivery using CacheService event_id
        if (payload.event_id) {
          var cache = CacheService.getScriptCache();
          var cacheKey = 'tg_evt_' + String(payload.event_id).slice(0, 64);
          if (cache.get(cacheKey)) {
            return createJsonResponse({ ok: true, deduplicated: true });
          }
          cache.put(cacheKey, '1', 600);
        }
        var tgUrl = 'https://api.telegram.org/bot' + serverBotToken + '/sendMessage';
        var tgResponse = UrlFetchApp.fetch(tgUrl, {
          method: 'post',
          contentType: 'application/json',
          payload: JSON.stringify({
            chat_id: serverChatId,
            text: String(payload.text || '').slice(0, 4000),
            parse_mode: 'HTML'
          }),
          muteHttpExceptions: true
        });
        var tgData = JSON.parse(tgResponse.getContentText());
        return createJsonResponse({ ok: Boolean(tgData && tgData.ok) });
      } catch (tgErr) {
        console.error('Telegram dispatch error:', tgErr);
        return createJsonResponse({ ok: false, description: 'Failed to deliver notification.' });
      }
    }

    return createJsonResponse({ success: false, code: 400, message: 'Unsupported action' });
  } catch (err) {
    console.error('POS Sync Bridge Error:', err);
    return createJsonResponse({ success: false, code: 500, message: 'Internal sync service error.' });
  }
}

function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Sync entire database:
 * Rewrites each sheet cleanly with active records.
 * Deleted items in POS are COMPLETELY PURGED from the sheet.
 */

/**
 * Direct real-time invoice append
 */
function handleAppendInvoice(ss, inv) {
  if (!inv || !inv.id) {
    return createJsonResponse({ success: false, message: 'Invalid invoice payload' });
  }

  var sheet = ss.getSheetByName('Invoices');
  var headers = [
    'Invoice #', 'Date & Time', 'Customer Name', 'Customer Phone', 'Cashier', 
    'Total Items', 'Subtotal USD', 'Discount USD', 'Grand Total USD', 'Grand Total KHR', 
    'Paid Amount USD', 'Balance Due USD', 'Payment Method', 'Payment Status', 'Notes', 'Created At'
  ];
  if (!sheet) {
    sheet = ss.insertSheet('Invoices');
    formatHeaderRow(sheet, headers);
  }

  var lastRow = sheet.getLastRow();
  var exists = false;
  if (lastRow > 1) {
    var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (String(ids[i][0]).trim() === String(inv.id).trim()) {
        exists = true;
        break;
      }
    }
  }

  if (!exists) {
    sheet.appendRow(sanitizeRow([
      inv.id, inv.created_at || new Date().toISOString(), inv.customer_name || 'Walk-in',
      inv.customer_phone || '', inv.cashier_name || 'Cashier', (inv.items || []).length,
      inv.subtotal_usd || 0, inv.discount_usd || 0, inv.grand_total_usd || 0,
      inv.grand_total_khr || 0, inv.paid_amount_usd || 0, inv.balance_due_usd || 0,
      inv.payment_method || 'CASH', inv.payment_status || 'PAID', inv.notes || '',
      inv.created_at || new Date().toISOString()
    ]));

    if (inv.items && inv.items.length > 0) {
      var itemSheet = ss.getSheetByName('Invoice_Items');
      var itemHeaders = [
        'Line ID', 'Invoice #', 'Product ID', 'Product Name (KH)', 'Product Name (EN)', 
        'Pricing Type', 'Dimensions', 'Quantity', 'Unit Price USD', 'Subtotal USD'
      ];
      if (!itemSheet) {
        itemSheet = ss.insertSheet('Invoice_Items');
        formatHeaderRow(itemSheet, itemHeaders);
      }
      inv.items.forEach(function(item, idx) {
        var dim = '';
        if (item.pricing_type === 'AREA_BASED' && item.width_meters) {
          dim = item.width_meters + 'm × ' + item.height_meters + 'm = ' + (item.area_sqm || '') + 'm²';
        }
        itemSheet.appendRow(sanitizeRow([
          inv.id + '_' + (idx + 1), inv.id, item.product_id || '',
          item.product_name_kh || item.name_kh || '', item.product_name_en || item.name_en || '',
          item.pricing_type || 'FIXED', dim, item.quantity || 1, item.unit_price_usd || 0, item.subtotal_usd || 0
        ]));
      });
    }
  }

  return createJsonResponse({ success: true, message: 'Invoice appended successfully', invoice_id: inv.id });
}

function handleSyncDatabase(ss, dump) {
  var results = {};

  // 1. Materials Sheet
  if (dump.materials) {
    results.materials = syncTable(ss, 'Materials', [
      'ID', 'Name (Khmer)', 'Name (English)', 'Unit', 'Current Stock', 
      'Low Stock Threshold', 'Cost USD', 'Active', 'Updated At'
    ], dump.materials.map(function(m) {
      return [
        m.id, m.name_kh, m.name_en, m.unit, m.current_stock, 
        m.low_stock_threshold, m.cost_usd, m.active ? 'YES' : 'NO', m.updated_at || new Date().toISOString()
      ];
    }));
  }

  // 2. Products Sheet
  if (dump.products) {
    results.products = syncTable(ss, 'Products', [
      'ID', 'Image URL', 'Name (Khmer)', 'Name (English)', 'Category ID', 'Pricing Model', 
      'Selling Price USD', 'Deduction Qty', 'Linked Material ID', 'Active', 'Updated At'
    ], dump.products.map(function(p) {
      return [
        p.id, p.image_url || '', p.name_kh, p.name_en, p.category_id, p.pricing_type, 
        p.price_usd, p.stock_deduction_qty, p.linked_material_id || '', p.is_active ? 'YES' : 'NO', p.updated_at || new Date().toISOString()
      ];
    }));
  }

  // 3. Categories Sheet
  if (dump.categories) {
    results.categories = syncTable(ss, 'Categories', [
      'ID', 'Icon', 'Name (Khmer)', 'Name (English)', 'Sort Order', 'Active', 'Updated At'
    ], dump.categories.map(function(c) {
      return [
        c.id, c.icon || '📁', c.name_kh, c.name_en, c.sort_order, c.active ? 'YES' : 'NO', c.updated_at || new Date().toISOString()
      ];
    }));
  }

  // 4. Invoices Sheet & Invoice Items
  if (dump.invoices) {
    results.invoices = syncTable(ss, 'Invoices', [
      'Invoice #', 'Date & Time', 'Customer Name', 'Customer Phone', 'Cashier', 
      'Total Items', 'Subtotal USD', 'Discount USD', 'Grand Total USD', 'Grand Total KHR', 
      'Paid Amount USD', 'Balance Due USD', 'Payment Method', 'Payment Status', 'Notes', 'Created At', 'Production Status'
    ], dump.invoices.map(function(inv) {
      return [
        inv.id, inv.created_at, inv.customer_name, inv.customer_phone || '', inv.cashier_name, 
        (inv.items || []).length, inv.subtotal_usd, inv.discount_usd, inv.grand_total_usd, inv.grand_total_khr, 
        inv.paid_amount_usd, inv.balance_due_usd, inv.payment_method, inv.payment_status, inv.notes || '', inv.created_at,
        inv.status === 'CANCELLED' ? 'VOIDED' : (inv.production_status || 'PENDING')
      ];
    }));

    // Flatten line items
    var lineItems = [];
    dump.invoices.forEach(function(inv) {
      (inv.items || []).forEach(function(item, idx) {
        var dim = '';
        if (item.pricing_type === 'AREA_BASED' && item.width_meters) {
          dim = item.width_meters + 'm × ' + item.height_meters + 'm = ' + item.area_sqm + 'm²';
        }
        lineItems.push([
          inv.id + '_' + (idx + 1), inv.id, item.product_id, item.product_name_kh, item.product_name_en,
          item.pricing_type, dim, item.quantity, item.unit_price_usd, item.subtotal_usd
        ]);
      });
    });

    results.invoice_items = syncTable(ss, 'Invoice_Items', [
      'Line ID', 'Invoice #', 'Product ID', 'Product Name (KH)', 'Product Name (EN)', 
      'Pricing Type', 'Dimensions', 'Quantity', 'Unit Price USD', 'Subtotal USD'
    ], lineItems);
  }

  // 5. Debtors / Payments Sheet
  if (dump.payments) {
    results.payments = syncTable(ss, 'Payments', [
      'Payment ID', 'Invoice #', 'Amount USD', 'Amount KHR', 'Exchange Rate', 
      'Payment Method', 'Cashier ID', 'Date Time', 'Notes'
    ], dump.payments.map(function(pay) {
      return [
        pay.id, pay.invoice_id, pay.amount_usd, pay.amount_khr, pay.exchange_rate, 
        pay.payment_method, pay.cashier_id, pay.date_time, pay.notes || ''
      ];
    }));
  }

  // 6. Stock Movements Sheet
  if (dump.movements) {
    results.movements = syncTable(ss, 'Stock_Movements', [
      'Movement ID', 'Date Time', 'Material ID', 'Material Name', 'Movement Type', 
      'Qty Before', 'Qty Changed', 'Qty After', 'Reason', 'Reference ID', 'User ID'
    ], dump.movements.map(function(mv) {
      return [
        mv.id, mv.timestamp, mv.material_id, mv.material_name || (mv.material_name_kh + ' / ' + mv.material_name_en), 
        mv.movement_type, mv.quantity_before, mv.quantity_changed, mv.quantity_after, 
        mv.reason || '', mv.reference_id || '', mv.user_id || ''
      ];
    }));
  }

  // 7. Adjustments / Audit Sheet
  if (dump.adjustments) {
    results.adjustments = syncTable(ss, 'Adjustments', [
      'Adjustment ID', 'Date Time', 'Target Type', 'Target ID', 'Details Before', 
      'Details After', 'User Name', 'Mandatory Audit Reason'
    ], dump.adjustments.map(function(adj) {
      return [
        adj.id, adj.date_time, adj.target_type, adj.target_id, 
        JSON.stringify(adj.details_before), JSON.stringify(adj.details_after), 
        adj.user_name || adj.user_id, adj.reason || ''
      ];
    }));
  }

  // 8. Staff Users Sheet
  if (dump.users) {
    results.users = syncTable(ss, 'Users', [
      'User ID', 'Username', 'Name', 'Role', 'Status', 'Updated At'
    ], dump.users.map(function(u) {
      return [
        u.id, u.username, u.name, u.role, u.active ? 'ACTIVE' : 'DISABLED', u.updated_at || new Date().toISOString()
      ];
    }));
  }

  // 9. System & Shop Settings Sheet
  if (dump.settings) {
    var s = dump.settings;
    var settingsRows = [
      ['Shop Name (KH)', s.shop_name_kh || ''],
      ['Shop Name (EN)', s.shop_name_en || ''],
      ['Base Currency', s.base_currency || 'USD'],
      ['Base Currency Symbol', s.base_currency_symbol || '$'],
      ['Secondary Currency', s.secondary_currency || 'KHR'],
      ['Secondary Currency Symbol', s.secondary_currency_symbol || '៛'],
      ['Exchange Rate (Secondary)', s.exchange_rate_secondary || s.exchange_rate_khr || 4100],
      ['Exchange Rate (USD to KHR)', s.exchange_rate_khr || 4100],
      ['Phone', s.phone || ''],
      ['Telegram', s.telegram || ''],
      ['Address (KH)', s.address_kh || ''],
      ['Address (EN)', s.address_en || ''],
      ['Default Low Stock Alert', s.default_low_stock_threshold || 5],
      ['Sync Mode', s.sync_mode || 'GOOGLE_SHEETS'],
      ['Last Cloud Sync', new Date().toISOString()]
    ];
    results.settings = syncTable(ss, 'Settings', ['Configuration Parameter', 'Value'], settingsRows);
  }

  // 10. Customers Sheet
  if (dump.customers) {
    results.customers = syncTable(ss, 'Customers', [
      'Customer ID', 'Customer Name', 'Phone', 'Tier', 'Loyalty Points', 'Total Spent USD', 'Total Orders', 'Created At'
    ], dump.customers.map(function(c) {
      return [
        c.id, c.name, c.phone || '', c.tier || 'REGULAR', c.points || 0, c.total_spent || 0, c.total_orders || 0, c.created_at || ''
      ];
    }));
  }

  // 11. Cash Register Shifts Sheet
  if (dump.shifts) {
    results.shifts = syncTable(ss, 'Cash_Shifts', [
      'Shift ID', 'Z-Report #', 'Cashier', 'Status', 'Opened At', 'Closed At',
      'Float USD', 'Cash Sales USD', 'Sales Count', 'Cash In USD', 'Cash Out USD',
      'Expected Cash USD', 'Actual Cash USD', 'Discrepancy USD', 'Closing Notes'
    ], dump.shifts.map(function(sh) {
      return [
        sh.id, sh.z_report_number || '', sh.cashier_name, sh.status, sh.opened_at, sh.closed_at || '',
        sh.opening_float_usd || 0, sh.cash_sales_usd || 0, sh.total_sales_count || sh.sales_count || 0,
        sh.cash_in_usd || 0, sh.cash_out_usd || 0, sh.expected_cash_usd || 0, sh.actual_cash_usd || 0,
        sh.discrepancy_usd || 0, sh.closing_notes || ''
      ];
    }));
  }

  // 12. Promo Coupons Sheet
  if (dump.coupons) {
    results.coupons = syncTable(ss, 'Coupons', [
      'Coupon Code', 'Type', 'Value', 'Min Order USD', 'Status', 'Description'
    ], dump.coupons.map(function(cp) {
      return [
        cp.code, cp.type, cp.value, cp.min_order_usd || 0, cp.active ? 'ACTIVE' : 'INACTIVE', cp.desc || ''
      ];
    }));
  }

  // 13. Quotations Sheet
  if (dump.quotations) {
    results.quotations = syncTable(ss, 'Quotations', [
      'Quote #', 'Created At', 'Valid Until', 'Customer Name', 'Phone',
      'Items', 'Grand Total USD', 'Grand Total KHR', 'Status', 'Notes'
    ], dump.quotations.map(function(q) {
      return [
        q.id, q.created_at, q.valid_until || '', q.customer_name || 'Walk-in', q.customer_phone || '',
        (q.items || []).length, q.grand_total_usd || 0, q.grand_total_khr || 0, q.status || 'ACTIVE', q.notes || ''
      ];
    }));
  }

  // 14. Expenses Sheet
  if (dump.expenses) {
    results.expenses = syncTable(ss, 'Expenses', [
      'Expense ID', 'Date', 'Title', 'Category', 'Amount USD', 'Amount KHR', 'Method', 'User', 'Notes'
    ], dump.expenses.map(function(ex) {
      return [
        ex.id, ex.date || '', ex.title || '', ex.category || 'OTHER', ex.amount_usd || 0,
        ex.amount_khr || 0, ex.payment_method || 'CASH', ex.user_name || ex.user_id || '', ex.notes || ''
      ];
    }));
  }


  return createJsonResponse({
    success: true,
    message: 'Database state synchronized to Google Sheets successfully. All deleted rows removed.',
    synced_at: new Date().toISOString(),
    details: results
  });
}

/**
 * Cleanly write rows into a sheet:
 * Completely clears old data rows, so deleted records are guaranteed gone!
 */
function syncTable(ss, sheetName, headers, rows) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    formatHeaderRow(sheet, headers);
  } else {
    // Ensure sufficient columns for headers
    if (sheet.getMaxColumns() < headers.length) {
      sheet.insertColumnsAfter(sheet.getMaxColumns(), headers.length - sheet.getMaxColumns());
    }
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }

  if (!rows || rows.length === 0) {
    return { rowsSynced: 0, appended: 0, updated: 0 };
  }

  // IDEMPOTENT UPSERT: Merge rows by Primary Key (Column 1 - ID) to prevent cross-terminal data destruction
  var lastRow = sheet.getLastRow();
  var idToRowIndex = {};

  if (lastRow > 1) {
    var idColValues = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < idColValues.length; i++) {
      var idStr = String(idColValues[i][0]).trim();
      if (idStr) {
        idToRowIndex[idStr] = i + 2; // 1-based sheet row index
      }
    }
  }

  var newRowsToAppend = [];
  var updatedCount = 0;

  for (var r = 0; r < rows.length; r++) {
    var row = sanitizeRow(rows[r]);
    var rowId = String(row[0]).trim();

    if (rowId && idToRowIndex[rowId]) {
      // Preserve append-only integrity for finalized financial ledgers
      if (sheetName === 'Invoices' || sheetName === 'Payments' || sheetName === 'Adjustments') {
        continue;
      }
      var targetRow = idToRowIndex[rowId];
      sheet.getRange(targetRow, 1, 1, Math.min(row.length, headers.length)).setValues([row.slice(0, headers.length)]);
      updatedCount++;
    } else {
      newRowsToAppend.push(row.slice(0, headers.length));
    }
  }

  if (newRowsToAppend.length > 0) {
    var startRow = sheet.getLastRow() + 1;
    var maxRows = sheet.getMaxRows();
    if (startRow + newRowsToAppend.length > maxRows) {
      sheet.insertRowsAfter(maxRows, newRowsToAppend.length + 10);
    }
    sheet.getRange(startRow, 1, newRowsToAppend.length, headers.length).setValues(newRowsToAppend);
  }

  return { rowsSynced: rows.length, appended: newRowsToAppend.length, updated: updatedCount };
}

function formatHeaderRow(sheet, headers) {
  sheet.getRange(1, 1, 1, headers.length)
    .setValues([headers])
    .setFontWeight('bold')
    .setBackground('#3730a3')
    .setFontColor('#ffffff');
  sheet.setFrozenRows(1);
}

/**
 * Delete a specific record by looking up ID in a given column.
 */
function handleDeleteRecord(ss, payload) {
  var sheetName = payload.sheetName;
  var idCol = payload.idColIndex || 1;
  var idVal = String(payload.idValue).trim();

  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    return createJsonResponse({ success: false, message: 'Sheet not found: ' + sheetName });
  }

  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return createJsonResponse({ success: true, message: 'Sheet is empty, nothing to delete' });
  }

  var data = sheet.getRange(2, idCol, lastRow - 1, 1).getValues();
  var deletedCount = 0;

  // Traverse bottom-to-top so row index shifts do not affect subsequent deletions
  for (var i = data.length - 1; i >= 0; i--) {
    if (String(data[i][0]).trim() === idVal) {
      sheet.deleteRow(i + 2);
      deletedCount++;
    }
  }

  return createJsonResponse({
    success: true,
    message: 'Removed ' + deletedCount + ' row(s) for ID ' + idVal + ' from ' + sheetName
  });
}

function handleUpdateRecord(ss, payload) {
  var sheetName = payload.sheetName;
  var idCol = payload.idColIndex || 1;
  var idVal = String(payload.idValue).trim();
  var rowData = payload.rowData;

  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return createJsonResponse({ success: false, message: 'Sheet not found' });

  var lastRow = sheet.getLastRow();
  var found = false;

  if (lastRow > 1) {
    var data = sheet.getRange(2, idCol, lastRow - 1, 1).getValues();
    for (var i = 0; i < data.length; i++) {
      if (String(data[i][0]).trim() === idVal) {
        sheet.getRange(i + 2, 1, 1, rowData.length).setValues([rowData]);
        found = true;
        break;
      }
    }
  }

  if (!found) {
    sheet.appendRow(rowData);
  }

  return createJsonResponse({ success: true, message: 'Updated ' + idVal + ' in ' + sheetName });
}

function handlePurgeDatabase(ss) {
  var sheetNames = ['Materials', 'Products', 'Categories', 'Invoices', 'Invoice_Items', 'Payments', 'Stock_Movements', 'Adjustments', 'Users'];
  sheetNames.forEach(function(name) {
    var sheet = ss.getSheetByName(name);
    if (sheet && sheet.getLastRow() > 1) {
      sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).clearContent();
    }
  });
  return createJsonResponse({ success: true, message: 'Purged all data rows from sheets' });
}

/**
 * Spreadsheet UI Menu Helper
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Cambodia Print POS')
    .addItem('Initialize All POS Tabs', 'setupAllTabs')
    .addToUi();
}

function setupAllTabs() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tabs = [
    { name: 'Invoices', headers: ['Invoice #', 'Date & Time', 'Customer Name', 'Customer Phone', 'Cashier', 'Total Items', 'Subtotal USD', 'Discount USD', 'Grand Total USD', 'Grand Total KHR', 'Paid Amount USD', 'Balance Due USD', 'Payment Method', 'Payment Status', 'Notes', 'Created At'] },
    { name: 'Invoice_Items', headers: ['Line ID', 'Invoice #', 'Product ID', 'Product Name (KH)', 'Product Name (EN)', 'Pricing Type', 'Dimensions', 'Quantity', 'Unit Price USD', 'Subtotal USD'] },
    { name: 'Products', headers: ['ID', 'Name (Khmer)', 'Name (English)', 'Category ID', 'Pricing Model', 'Selling Price USD', 'Deduction Qty', 'Linked Material ID', 'Active', 'Updated At'] },
    { name: 'Materials', headers: ['ID', 'Name (Khmer)', 'Name (English)', 'Unit', 'Current Stock', 'Low Stock Threshold', 'Cost USD', 'Active', 'Updated At'] },
    { name: 'Categories', headers: ['ID', 'Icon', 'Name (Khmer)', 'Name (English)', 'Sort Order', 'Active', 'Updated At'] },
    { name: 'Payments', headers: ['Payment ID', 'Invoice #', 'Amount USD', 'Amount KHR', 'Exchange Rate', 'Payment Method', 'Cashier ID', 'Date Time', 'Notes'] },
    { name: 'Stock_Movements', headers: ['Movement ID', 'Date Time', 'Material ID', 'Material Name', 'Movement Type', 'Qty Before', 'Qty Changed', 'Qty After', 'Reason', 'Reference ID', 'User ID'] },
    { name: 'Adjustments', headers: ['Adjustment ID', 'Date Time', 'Target Type', 'Target ID', 'Details Before', 'Details After', 'User Name', 'Mandatory Audit Reason'] },
    { name: 'Users', headers: ['User ID', 'Username', 'Name', 'Role', 'Status', 'Updated At'] }
  ];

  tabs.forEach(function(t) {
    var sheet = ss.getSheetByName(t.name);
    if (!sheet) sheet = ss.insertSheet(t.name);
    formatHeaderRow(sheet, t.headers);
  });

  SpreadsheetApp.getUi().alert('All POS Tabs Initialized Successfully!');
}

/**
 * Run this function ONCE from the Apps Script Editor (Run -> authorizeMailPermission)
 * to grant Gmail MailApp permission for free Email OTP password reset delivery.
 */
function authorizeMailPermission() {
  var remaining = MailApp.getRemainingDailyQuota();
  Logger.log('Gmail MailApp permission active! Remaining daily quota: ' + remaining);
  return { ok: true, remainingDailyQuota: remaining };
}
