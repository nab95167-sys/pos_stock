/**
 * ==========================================================================
 * CAMBODIA PRINT & FRAME POS - DATABASE SETUP SCRIPT
 * Run setupDatabase() once from the Apps Script editor to initialize sheets.
 * ==========================================================================
 */

function setupDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var sheetConfigs = [
    {
      name: 'Invoices',
      headers: [
        'Invoice ID', 'UUID', 'Date & Time', 'Customer Name', 'Phone', 'Cashier',
        'Subtotal USD', 'Discount USD', 'Grand Total USD', 'Grand Total KHR',
        'Paid USD', 'Balance Due USD', 'Method', 'Payment Status', 'Status'
      ]
    },
    {
      name: 'InvoiceItems',
      headers: [
        'Line Item ID', 'Invoice ID', 'Product ID', 'Name EN', 'Name KH',
        'Pricing Type', 'Width (m)', 'Height (m)', 'Area (m2)', 'Rate USD',
        'Quantity', 'Unit Price USD', 'Subtotal USD'
      ]
    },
    {
      name: 'Materials',
      headers: [
        'Material ID', 'Name EN', 'Name KH', 'Unit', 'Current Stock',
        'Low Threshold', 'Cost USD', 'Active', 'Last Updated'
      ]
    },
    {
      name: 'InventoryMovements',
      headers: [
        'Movement ID', 'Timestamp', 'Material ID', 'Material Name EN', 'Material Name KH',
        'Movement Type', 'Qty Before', 'Qty Changed', 'Qty After', 'User ID', 'Reason', 'Reference ID'
      ]
    },
    {
      name: 'Products',
      headers: [
        'Product ID', 'Name EN', 'Name KH', 'Category ID', 'Pricing Type',
        'Price USD', 'Track Stock', 'Linked Material ID', 'Deduction Qty', 'Active'
      ]
    },
    {
      name: 'Categories',
      headers: ['Category ID', 'Name EN', 'Name KH', 'Icon', 'Sort Order', 'Active']
    },
    {
      name: 'Payments',
      headers: [
        'Payment ID', 'Invoice ID', 'Date & Time', 'Amount USD', 'Amount KHR',
        'Exchange Rate', 'Payment Method', 'Cashier', 'Notes'
      ]
    },
    {
      name: 'Adjustments',
      headers: [
        'Adjustment ID', 'Date & Time', 'Target Type', 'Target ID',
        'Details Before', 'Details After', 'User ID', 'User Name', 'Reason'
      ]
    },
    {
      name: 'Users',
      headers: ['User ID', 'Username', 'Name', 'Role', 'Active', 'Created At']
    },
    {
      name: 'Settings',
      headers: ['Setting Key', 'Value', 'Last Updated']
    }
  ];

  sheetConfigs.forEach(function(config) {
    var sheet = ss.getSheetByName(config.name);
    if (!sheet) {
      sheet = ss.insertSheet(config.name);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(config.headers);
      var headerRange = sheet.getRange(1, 1, 1, config.headers.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#f1f5f9');
      headerRange.setFontColor('#0f172a');
      sheet.setFrozenRows(1);
    }
  });

  SpreadsheetApp.getUi().alert('Cambodia Print & Frame POS: All 10 database sheets successfully initialized with clean headers!');
}
