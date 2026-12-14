/**
 * Automated Verification for All 5 P0 Bug Fixes & All 6 New Print & Frame Shop Features
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const {
  PrintShopBarcode,
  A4InvoiceRenderer,
  SuppliersService,
  ProductionAlertHelper,
  StaffAnalyticsService
} = require(path.join(ROOT, 'js/features/print-shop-suite.js'));

function createMemoryStorage() {
  const map = new Map();
  return {
    get length() { return map.size; },
    key(i) { return Array.from(map.keys())[i] || null; },
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(String(k), String(v)); },
    removeItem(k) { map.delete(String(k)); },
    clear() { map.clear(); }
  };
}

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  PASS  ${name}`);
}

console.log('\n=== VERIFYING 5 P0 BUG FIXES & 6 NEW PRINT SHOP FEATURES ===');

global.localStorage = createMemoryStorage();
global.sessionStorage = createMemoryStorage();
global.window = {
  location: { origin: 'http://localhost:8080', hash: '' },
  addEventListener: () => {},
  dispatchEvent: () => {},
  innerWidth: 1366
};
global.document = {
  documentElement: { setAttribute: () => {}, getAttribute: () => 'light' },
  getElementById: () => null,
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener: () => {},
  createElement: () => ({ style: {}, classList: { add: () => {}, remove: () => {} }, setAttribute: () => {} }),
  body: { appendChild: () => {}, removeChild: () => {} }
};

const bundleSrc = fs.readFileSync(path.join(ROOT, 'js/pos-bundle.js'), 'utf8');
eval(bundleSrc.replace('const store = new Store();', 'const store = new Store(); global.__V3 = { store, AuthService, PricingEngine, i18n, repo };'));

const { store, AuthService, PricingEngine, i18n, repo } = global.__V3;
store.currentUser = store.users.find(u => u.role === 'SUPER_ADMIN');
AuthService.isLocked = false;

// 1. P0 #1: Custom Estimator item ($97.50 for 1.5m x 1m + frame) MUST NOT double-multiply by 1.5m²!
check('P0 #1: Estimator custom item ($97.50) calculates $97.50 (zero +50% double-area overcharge)', () => {
  store.clearCart();
  const estItem = {
    id: 'prd_custom_est_1',
    name_en: 'Outdoor Vinyl + Aluminum Frame (1.5m x 1m)',
    name_kh: 'បដា + ស៊ុមអាលុយមីញ៉ូម',
    pricing_type: 'FIXED',
    price_usd: 97.50,
    track_stock: false
  };
  store.addToCart(estItem, {
    pricing_type: 'FIXED',
    width_meters: 1.5,
    height_meters: 1,
    area_sqm: 1.5,
    unit_price_usd: 97.50,
    quantity: 1,
    finishing: ['Lamination', 'Eyelets/Grommets'],
    frame_color: 'Matte Black',
    pickup_due: '2026-12-16'
  });
  const totals = store.getCartTotals();
  assert.strictEqual(totals.subtotal_usd, 97.5);
  assert.strictEqual(totals.grand_total_usd, 97.5);
});

// 2. P0 #2 & Feature 1 (VAT 10%): % Discount + VAT 10% math
check('P0 #2 + VAT 10%: Percentage discount deducts exact % and VAT adds 10% accurately', () => {
  store.clearCart();
  const p = { id: 'p_test_1', name_en: 'Frame', name_kh: 'ស៊ុម', pricing_type: 'FIXED', price_usd: 100, track_stock: false };
  store.addToCart(p, { quantity: 1 });
  store.setCartDiscount(10, 'PERCENT');
  let t = store.getCartTotals();
  assert.strictEqual(t.discount_usd, 10);
  assert.strictEqual(t.grand_total_usd, 90);

  store.setCartVat(true, 10);
  t = store.getCartTotals();
  assert.strictEqual(t.tax_usd, 9);
  assert.strictEqual(t.grand_total_usd, 99);
});

// 3. Feature 1: Formal A4 Commercial / Tax Invoice Renderer
check('Feature 1: A4 Commercial/Tax Invoice renders VAT 10%, Finishing, KHQR & Signatures', () => {
  const sampleInv = {
    id: 'INV-20261214-0001',
    created_at: new Date().toISOString(),
    customer_name: 'Acme Hotel Phnom Penh',
    customer_phone: '012 333 444',
    cashier_name: 'Super Admin',
    payment_method: 'KHQR_TRANSFER',
    payment_status: 'PAID',
    subtotal_usd: 100,
    discount_usd: 10,
    tax_rate_percent: 10,
    tax_usd: 9,
    grand_total_usd: 99,
    paid_amount_usd: 99,
    balance_due_usd: 0,
    exchange_rate_snapshot: 4100,
    items: [{ product_name_en: 'Banner', product_name_kh: 'បដា', quantity: 1, unit_price_usd: 100, subtotal_usd: 100, width_meters: 2, height_meters: 1, area_sqm: 2, finishing: ['Lamination', 'Eyelets'] }]
  };
  const html = A4InvoiceRenderer.renderHtml(sampleInv, store.settings, i18n, null);
  assert.ok(html.includes('TAX INVOICE'));
  assert.ok(html.includes('+$9.00'));
  assert.ok(html.includes('Lamination, Eyelets'));
  assert.ok(html.includes("Buyer's Signature"));
});

// 4. Feature 2: Order Ready Pickup Alert Message
check('Feature 2: ProductionAlertHelper generates Khmer+English Order Ready message', () => {
  const msg = ProductionAlertHelper.buildPickupReadyMessage({
    id: 'INV-99', customer_name: 'Sokha', balance_due_usd: 15, items: [{ product_name_kh: 'ស៊ុមរូប', quantity: 2 }]
  }, store.settings, i18n);
  assert.ok(msg.includes('YOUR ORDER IS READY FOR PICKUP'));
  assert.ok(msg.includes('$15.00'));
});

// 5. Feature 3: Suppliers & Purchase Orders + 1-Click Receive Stock + Mark Paid
check('Feature 3: Suppliers & PO creation, 1-click Receive Stock updates Inventory & prevents double receive', () => {
  const supRes = SuppliersService.upsertSupplier({ name: 'Khmer Frame Wholesale', contact: 'Dara', phone: '017 999 888', specialty: 'Frames' });
  assert.strictEqual(supRes.ok, true);
  const mat = store.materials[0];
  const stockBefore = mat.current_stock;

  const poRes = SuppliersService.createPurchaseOrder({
    supplier_id: supRes.supplier.id,
    supplier_name: supRes.supplier.name,
    material_id: mat.id,
    material_name: mat.name_en,
    unit: mat.unit,
    quantity: 25,
    unit_cost_usd: 1.8,
    payment_status: 'UNPAID'
  }, store.currentUser);
  assert.strictEqual(poRes.ok, true);
  assert.strictEqual(poRes.po.total_cost_usd, 45);

  const rec1 = SuppliersService.receivePurchaseOrder(poRes.po.id, store, repo);
  assert.strictEqual(rec1.ok, true);
  assert.strictEqual(store.materials[0].current_stock, stockBefore + 25);

  const rec2 = SuppliersService.receivePurchaseOrder(poRes.po.id, store, repo);
  assert.strictEqual(rec2.ok, false);

  const paid = SuppliersService.markPurchaseOrderPaid(poRes.po.id, store);
  assert.strictEqual(paid.ok, true);
  assert.strictEqual(paid.po.payment_status, 'PAID');
});

// 6. Feature 5: Code-39 SVG Barcode & Label Sheet Generator
check('Feature 5: Offline Code-39 SVG barcode & label sheet renders valid SVG + USD/KHR', () => {
  const svg = PrintShopBarcode.generateCode39Svg('FRM-120X240');
  assert.ok(svg.startsWith('<svg'));
  assert.ok(svg.includes('<rect'));
  assert.ok(svg.includes('FRM-120X240'));
  const sheet = PrintShopBarcode.generateLabelSheetHtml([store.products[0]], store.settings, (u, r) => i18n.formatKHR(u, r));
  assert.ok(sheet.includes('barcode-label-card'));
});

// 7. Feature 6: Staff Sales Performance & Product Profit Margin Analytics
check('Feature 6: StaffAnalyticsService computes cashier totals and product profit margins', () => {
  const analytics = StaffAnalyticsService.compute([
    { status: 'COMPLETED', cashier_id: 'u1', cashier_name: 'Dara', subtotal_usd: 100, discount_usd: 5, grand_total_usd: 95, paid_amount_usd: 95, refunded_usd: 0, items: [{ product_id: store.products[0].id, product_name_en: 'Banner', quantity: 2, area_sqm: 2, subtotal_usd: 100 }] }
  ], store.products, store.materials);
  assert.strictEqual(analytics.staffRows.length, 1);
  assert.strictEqual(analytics.staffRows[0].netSalesUsd, 95);
  assert.strictEqual(analytics.productRows.length, 1);
  assert.ok(analytics.productRows[0].marginPct > 0);
});

// 8. P0 Security & Branding Source Checks
check('P0 Security & Branding: resetAllPasswords disabled, Web3Forms key removed, TDK POS removed from index.html', () => {
  assert.strictEqual(store.resetAllPasswords(), false);
  assert.ok(!bundleSrc.includes('561f36dc-5f7f-4318-971c-c9d30089ffb5'), 'Hardcoded Web3Forms key must be removed');
  assert.ok(!bundleSrc.includes('fallbackCode: otpCode'), 'Insecure local OTP fallback must be removed');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(!html.includes('user-scalable=no'), 'WCAG zoom must be enabled');
  assert.ok(!html.includes('© 2026 TDK POS'), 'TDK POS branding must be replaced');
});

// 9. POS Register Sound Effects & Mute Toggle
check('POS Sound Effects: playAddToCart, playSaleComplete, AudioContext resume, cart hooks & no duplicates', () => {
  assert.ok(bundleSrc.includes('static playAddToCart('), 'SoundEffects.playAddToCart missing');
  assert.ok(bundleSrc.includes('static playSaleComplete()'), 'SoundEffects.playSaleComplete missing');
  assert.ok(bundleSrc.includes('static initUnlock()'), 'SoundEffects.initUnlock missing');
  assert.ok(bundleSrc.includes('ctx.resume().then('), 'AudioContext suspended resume handling missing');
  assert.ok(bundleSrc.includes('SoundEffects.playAddToCart();'), 'POS product click must call playAddToCart()');
  assert.ok(bundleSrc.includes("if (typeof SoundEffects !== 'undefined') SoundEffects.playAddToCart();"), 'Store.addToCart must trigger sound');
  assert.ok(bundleSrc.includes('SoundEffects.playRemove();'), 'Cart decrement/remove/clear must trigger sound');
  assert.ok(bundleSrc.includes('id="btn-toggle-pos-sound"'), 'POS Cart sound mute toggle button missing');
  const saleCompleteCount = (bundleSrc.match(/SoundEffects\.playSaleComplete\(\);/g) || []).length;
  assert.strictEqual(saleCompleteCount, 1, `Expected 1 playSaleComplete() call, found ${saleCompleteCount}`);
});

// 10. Executive Professional Telegram Sale, Test & Pickup Ready Alert Formatter
check('Feature 7: TelegramAlertFormatter renders executive <blockquote>/<pre> receipt in KH/EN/Bilingual & escapes HTML safely', () => {
  const { TelegramAlertFormatter } = global.POS_FEATURES;
  assert.ok(TelegramAlertFormatter, 'TelegramAlertFormatter missing from POS_FEATURES');

  const sampleInv = {
    id: 'INV-20261214-088',
    created_at: '2026-12-14T07:35:00.000Z',
    customer_name: 'A&B <Design> Studio',
    customer_phone: '012 999 888',
    cashier_name: 'Dara',
    payment_method: 'ABA_PAY',
    exchange_rate: 4100,
    subtotal_usd: 51.00,
    discount_usd: 5.10,
    tax_rate_percent: 10,
    tax_usd: 4.59,
    grand_total_usd: 50.49,
    paid_amount_usd: 25.00,
    balance_due_usd: 25.49,
    status: 'COMPLETED',
    notes: 'Urgent <VIP>',
    items: [
      {
        product_name_kh: 'បោះពុម្ពបដា Vinyl',
        product_name_en: 'Vinyl Banner',
        width_meters: 2,
        height_meters: 1.5,
        area_sqm: 3.0,
        quantity: 2,
        unit_price_usd: 18.00,
        subtotal_usd: 36.00,
        finishing: ['Grommets', 'Hemming'],
        frame_color: 'Gold',
        pickup_due: '15/12 10:00'
      }
    ]
  };

  const msgBi = TelegramAlertFormatter.formatSaleAlert(sampleInv, store.settings, { lang: 'bilingual', invoices: [sampleInv] });
  assert.ok(msgBi.includes('🟡 DEPOSIT'), 'Partial payment should display DEPOSIT badge');
  assert.ok(msgBi.includes('<blockquote>') && msgBi.includes('<pre>'), 'Must use Telegram native <blockquote> and <pre> formatting');
  assert.ok(msgBi.includes('A&amp;B &lt;Design&gt; Studio'), 'Customer HTML special chars must be escaped for Telegram HTML');
  assert.ok(msgBi.includes('Urgent &lt;VIP&gt;'), 'Notes HTML special chars must be escaped');
  assert.ok(msgBi.includes('2×1.5m (3.00m²)'), 'Print dimensions must appear');
  assert.ok(msgBi.includes('Grommets, Hemming'), 'Finishing details must appear');
  assert.ok(msgBi.includes('VAT (10%)'), 'VAT 10% line must appear');
  assert.ok(msgBi.includes('207,000 ៛'), 'KHR must be 100-riel rounded (50.49 * 4100 = 207,009 -> 207,000)');
  assert.ok(msgBi.includes('BALANCE DUE: $25.49'), 'Balance due callout must appear for partial payments');
  assert.ok(msgBi.includes('1 orders'), 'Today sales summary footer must appear');

  const msgKh = TelegramAlertFormatter.formatSaleAlert({ ...sampleInv, paid_amount_usd: 50.49, balance_due_usd: 0 }, store.settings, { lang: 'kh' });
  assert.ok(msgKh.includes('🟢 បានបង់គ្រប់'), 'Paid Khmer alert must display Khmer PAID badge');

  const testPreview = TelegramAlertFormatter.formatTestAlert(store.settings, 'en');
  assert.ok(testPreview.includes('🧪 TEST PREVIEW'), 'Test alert must render executive preview');

  const readyMsg = TelegramAlertFormatter.formatPickupReadyAlert(sampleInv, store.settings, 'bilingual');
  assert.ok(readyMsg.includes('ORDER READY FOR PICKUP') && readyMsg.includes('<blockquote>'), 'Pickup ready alert must use executive blockquote format');
});

// 11. V3.4 Enterprise UX/UI Maintenance (Zero Native Popups, SVG Sidebar Icons, Vertical Settings, Debounced Search)
check('V3.4 UX/UI Maintenance: 0 native alert/confirm/prompt, SVG Sidebar icons, Settings vertical rail & debounced search', () => {
  const { SidebarIconSet } = global.POS_FEATURES;
  assert.ok(SidebarIconSet, 'SidebarIconSet missing from POS_FEATURES');
  const posSvg = SidebarIconSet.get('pos');
  assert.ok(posSvg.startsWith('<svg') && posSvg.includes('stroke="currentColor"'), 'SidebarIconSet must return crisp stroke SVG');

  const lines = bundleSrc.split(/\r?\n/);
  const nativeAlerts = lines.filter(l => !l.trim().startsWith('//') && /(?<![A-Za-z0-9_.$])alert\s*\(/.test(l) && !l.includes('static alert('));
  const nativeConfirms = lines.filter(l => !l.trim().startsWith('//') && /(?<![A-Za-z0-9_.$])confirm\s*\(/.test(l) && !l.includes('static confirm('));
  const nativePrompts = lines.filter(l => !l.trim().startsWith('//') && /(?<![A-Za-z0-9_.$])prompt\s*\(/.test(l) && !l.includes('static prompt('));
  assert.strictEqual(nativeAlerts.length, 0, `Expected 0 native alert() calls, found ${nativeAlerts.length}`);
  assert.strictEqual(nativeConfirms.length, 0, `Expected 0 native confirm() calls, found ${nativeConfirms.length}`);
  assert.strictEqual(nativePrompts.length, 0, `Expected 0 native prompt() calls, found ${nativePrompts.length}`);

  assert.ok(bundleSrc.includes('static notify(rawMessage'), 'UIModal.notify missing');
  assert.ok(bundleSrc.includes('static alert({'), 'UIModal.alert missing');
  assert.ok(bundleSrc.includes('POS_FEATURES.SidebarIconSet.get('), 'AppSidebar must use SVG SidebarIconSet');
  assert.ok(bundleSrc.includes('_searchDebounceTimer'), 'POS search must be debounced');
  assert.ok(bundleSrc.includes('settings-workspace-shell'), 'Settings vertical rail shell missing');

  const proCss = fs.readFileSync(path.join(ROOT, 'css', 'pro-theme.css'), 'utf8');
  assert.ok(proCss.includes('.settings-workspace-shell'), 'Vertical Settings CSS missing');
  assert.ok(proCss.includes('prefers-reduced-motion: reduce'), 'Reduced motion CSS rule missing');
});

console.log(`\n=============================================================`);
console.log(`  PRINT SHOP V3 SUITE: ${passed}/11 PASSED (0 FAILED)`);
console.log(`=============================================================\n`);
process.exit(0);
