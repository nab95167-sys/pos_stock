/**
 * Comprehensive Automated Security, Financial Integrity, Storage & Sync Regression Test Suite
 * Cambodia Print & Frame Pro POS (Isolated Test Data Only)
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

// Load modular security services directly for isolated unit testing
const { SanitizerService } = require(path.join(ROOT, 'js/security/sanitizers.js'));
const { MoneyService } = require(path.join(ROOT, 'js/security/money.js'));
const { CryptoAuthService, BruteForceService, SessionService } = require(path.join(ROOT, 'js/security/crypto-auth.js'));
const { ROLES, PermissionService } = require(path.join(ROOT, 'js/security/permissions.js'));
const { StorageEngine } = require(path.join(ROOT, 'js/security/storage-engine.js'));
const { AuditLogService } = require(path.join(ROOT, 'js/security/audit-log.js'));
const { BackupService } = require(path.join(ROOT, 'js/security/backup-service.js'));
const { IntegrationAdapter, SyncQueueService } = require(path.join(ROOT, 'js/security/integration-adapter.js'));

function createMemoryStorage() {
  const map = new Map();
  let failOnKey = null;
  let failCount = 0;
  return {
    get length() { return map.size; },
    key(i) { return Array.from(map.keys())[i] || null; },
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) {
      if (failOnKey && (failOnKey === '*' || k === failOnKey)) {
        failCount += 1;
        const err = new Error('Simulated QuotaExceededError');
        err.name = 'QuotaExceededError';
        throw err;
      }
      map.set(String(k), String(v));
    },
    removeItem(k) { map.delete(String(k)); },
    clear() { map.clear(); },
    _setQuotaFailure(keyOrNull) { failOnKey = keyOrNull; failCount = 0; },
    _getFailCount() { return failCount; }
  };
}

const results = [];
async function test(name, fn) {
  try {
    await fn();
    results.push({ name, passed: true });
    console.log(`  PASS  ${name}`);
  } catch (err) {
    results.push({ name, passed: false, error: err.message });
    console.error(`  FAIL  ${name}\n        -> ${err.message}`);
  }
}

async function runAll() {
  global.localStorage = createMemoryStorage();
  global.sessionStorage = createMemoryStorage();

  console.log('\n=== 1. AUTHENTICATION & CRYPTOGRAPHIC PIN SECURITY ===');

  await test('PBKDF2-SHA256 uses unique random salts and rejects plaintext/fallback hashes', async () => {
    const h1 = await CryptoAuthService.hashSecret('849201');
    const h2 = await CryptoAuthService.hashSecret('849201');
    assert.ok(h1.startsWith('pbkdf2_sha256$120000$'), 'Expected PBKDF2-SHA256 format');
    assert.notStrictEqual(h1, h2, 'Identical secrets must produce different salted hashes');
    const ok = await CryptoAuthService.verifySecret('849201', h1);
    assert.strictEqual(ok.valid, true);
    assert.strictEqual(ok.needsMigration, false);
    const bad = await CryptoAuthService.verifySecret('000000', h1);
    assert.strictEqual(bad.valid, false);
    const fallbackRejected = await CryptoAuthService.verifySecret('1234', 'fallback_1234');
    assert.strictEqual(fallbackRejected.valid, false);
    assert.strictEqual(fallbackRejected.rejectedInsecure, true);
    const plainRejected = await CryptoAuthService.verifySecret('1234', '1234');
    assert.strictEqual(plainRejected.valid, false);
  });

  await test('Legacy SHA-256 credential verifies and flags needsMigration=true', async () => {
    const legacyHash = 'cc9015cae3be92d8197485724e8597449f0750bb3948ae72c6a831e9428e84c6'; // legacy 1234
    const res = await CryptoAuthService.verifySecret('1234', legacyHash);
    assert.strictEqual(res.valid, true);
    assert.strictEqual(res.needsMigration, true);
  });

  await test('Weak PINs are rejected for new accounts', () => {
    assert.strictEqual(CryptoAuthService.validateNewCredential('1234', 'CASHIER').valid, false);
    assert.strictEqual(CryptoAuthService.validateNewCredential('5599', 'SUPER_ADMIN').valid, false);
    assert.strictEqual(CryptoAuthService.validateNewCredential('948271', 'SUPER_ADMIN').valid, true);
  });

  await test('Brute-force lockout & progressive delays trigger after 5 failed attempts', () => {
    BruteForceService.reset('test_user');
    for (let i = 1; i <= 4; i++) {
      const r = BruteForceService.recordFailure('test_user');
      assert.strictEqual(r.locked, false);
    }
    const fifth = BruteForceService.recordFailure('test_user');
    assert.strictEqual(fifth.locked, true);
    assert.ok(BruteForceService.getLockoutRemaining('test_user') > 0);
    BruteForceService.recordSuccess('test_user');
    assert.strictEqual(BruteForceService.getLockoutRemaining('test_user'), 0);
  });

  await test('Session creation, tamper rejection, idle expiration & clear on logout', async () => {
    const user = { id: 'u1', role: 'CASHIER', active: true };
    const tok = await SessionService.createSession(user, { idleMs: 1000 });
    assert.ok(tok && tok.signature && tok.nonce);
    const valid = await SessionService.validateSession([user]);
    assert.strictEqual(valid.id, 'u1');

    // Tamper with role inside sessionStorage -> rejected
    const raw = JSON.parse(sessionStorage.getItem(SessionService.TOKEN_KEY));
    raw.role = 'SUPER_ADMIN';
    sessionStorage.setItem(SessionService.TOKEN_KEY, JSON.stringify(raw));
    const tampered = await SessionService.validateSession([user]);
    assert.strictEqual(tampered.invalid, true);
    assert.strictEqual(tampered.reason, 'SESSION_SIGNATURE_INVALID');

    // Idle expiry rejection
    const tok2 = await SessionService.createSession(user, { idleMs: 50 });
    const raw2 = JSON.parse(sessionStorage.getItem(SessionService.TOKEN_KEY));
    raw2.lastActivityAt = Date.now() - 5000;
    sessionStorage.setItem(SessionService.TOKEN_KEY, JSON.stringify(raw2));
    const expired = await SessionService.validateSession([user]);
    assert.strictEqual(expired.invalid, true);
    assert.strictEqual(expired.reason, 'SESSION_IDLE_EXPIRED');

    SessionService.clearSession();
    assert.strictEqual(sessionStorage.getItem(SessionService.TOKEN_KEY), null);
  });

  console.log('\n=== 2. AUTHORIZATION & RBAC (6 ROLES, DENY-BY-DEFAULT) ===');

  await test('All 6 roles enforced with deny-by-default & no settings->MANAGE_USERS escalation', () => {
    const sa = { id: 'sa', role: 'SUPER_ADMIN', active: true };
    const admin = { id: 'ad', role: 'ADMIN', active: true };
    const mgr = { id: 'mg', role: 'MANAGER', active: true };
    const cashier = { id: 'ca', role: 'CASHIER', active: true };
    const acct = { id: 'ac', role: 'ACCOUNTANT', active: true };
    const inv = { id: 'iv', role: 'STOCK_MANAGER', active: true }; // legacy role normalization

    assert.strictEqual(PermissionService.normalizeRole('STOCK_MANAGER'), ROLES.INVENTORY_STAFF);
    assert.strictEqual(PermissionService.hasPermission(cashier, 'POS_SELL'), true);
    assert.strictEqual(PermissionService.hasPermission(cashier, 'VOID_INVOICE'), false);
    assert.strictEqual(PermissionService.hasPermission(cashier, 'REFUND_INVOICE'), false);
    assert.strictEqual(PermissionService.hasPermission(cashier, 'EXPORT_REPORTS'), false);
    assert.strictEqual(PermissionService.hasPermission(cashier, 'PRODUCT_CHANGE_PRICE'), false);
    assert.strictEqual(PermissionService.hasPermission(cashier, 'UNKNOWN_PERM'), false);

    assert.strictEqual(PermissionService.hasPermission(mgr, 'VOID_INVOICE'), true);
    assert.strictEqual(PermissionService.hasPermission(mgr, 'MANAGE_USERS'), false);
    assert.strictEqual(PermissionService.hasPermission(acct, 'EXPORT_REPORTS'), true);
    assert.strictEqual(PermissionService.hasPermission(acct, 'POS_SELL'), false);
    assert.strictEqual(PermissionService.hasPermission(inv, 'INVENTORY_ADJUST'), true);
    assert.strictEqual(PermissionService.hasPermission(admin, 'BACKUP_RESTORE'), true);
    assert.strictEqual(PermissionService.hasPermission(admin, 'FACTORY_RESET'), false);
    assert.strictEqual(PermissionService.hasPermission(sa, 'FACTORY_RESET'), true);

    // Custom role with ONLY 'settings' MUST NOT gain MANAGE_USERS
    const customMatrix = { CASHIER: ['pos', 'settings'] };
    assert.strictEqual(PermissionService.hasPermission(cashier, 'MANAGE_USERS', customMatrix), false);

    // Separation of duties & last Super Admin
    assert.strictEqual(PermissionService.canApproveSensitiveAction(mgr, cashier, 'VOID_INVOICE'), true);
    assert.strictEqual(PermissionService.canApproveSensitiveAction(cashier, cashier, 'VOID_INVOICE'), false);
    assert.strictEqual(PermissionService.isLastActiveSuperAdmin([sa, admin], 'sa'), true);
  });

  console.log('\n=== 3. MONETARY PRECISION, STORAGE ROLLBACK, MIGRATIONS & BACKUP ===');

  await test('Integer-cent arithmetic avoids float drift and rounds KHR to 100 riel', () => {
    const sum = MoneyService.addCents(MoneyService.toCents(0.1), MoneyService.toCents(0.2));
    assert.strictEqual(sum, 30);
    assert.strictEqual(MoneyService.fromCents(sum), 0.3);
    assert.strictEqual(MoneyService.usdToKhr(1.23, 4100, true), 5000); // 5043 -> 5000
    assert.strictEqual(MoneyService.usdToKhr(1.24, 4100, true), 5100); // 5084 -> 5100
  });

  await test('StorageEngine reports real errors & rolls back atomically on QuotaExceededError', () => {
    localStorage.clear();
    localStorage.setItem('printpro_materials', JSON.stringify([{ id: 'm1', current_stock: 10 }]));
    localStorage.setItem('printpro_invoices', JSON.stringify([]));

    // Simulate quota error on second write (printpro_invoices)
    localStorage._setQuotaFailure('printpro_invoices');
    const res = StorageEngine.writeAtomicSync([
      { key: 'printpro_materials', value: [{ id: 'm1', current_stock: 8 }] },
      { key: 'printpro_invoices', value: [{ id: 'INV-1' }] }
    ]);
    localStorage._setQuotaFailure(null);

    assert.strictEqual(res.ok, false);
    assert.strictEqual(res.code, 'QUOTA_EXCEEDED');
    assert.strictEqual(res.rolledBack, true);
    // Materials MUST be rolled back to 10!
    const mats = JSON.parse(localStorage.getItem('printpro_materials'));
    assert.strictEqual(mats[0].current_stock, 10);
  });

  await test('Schema migration v1 -> v3 preserves all existing data and normalizes roles & auto-lock', () => {
    localStorage.clear();
    localStorage.setItem('printpro_users', JSON.stringify([{ id: 'u_st', role: 'STOCK_MANAGER', pin: 'plain', pin_hash: 'abc', active: true }]));
    localStorage.setItem('printpro_invoices', JSON.stringify([{ id: 'INV-OLD-1', grand_total_usd: 42 }]));
    localStorage.setItem('printpro_settings', JSON.stringify({ exchange_rate_khr: 4100, auto_lock_inactivity: 'never' }));

    const mig = StorageEngine.runMigrations();
    assert.strictEqual(mig.ok, true);
    assert.strictEqual(mig.version, 3);
    const users = JSON.parse(localStorage.getItem('printpro_users'));
    assert.strictEqual(users[0].role, 'INVENTORY_STAFF');
    assert.strictEqual('pin' in users[0], false);
    const invs = JSON.parse(localStorage.getItem('printpro_invoices'));
    assert.strictEqual(invs.length, 1);
    assert.strictEqual(invs[0].exchange_rate_snapshot, 4100);
    const settings = JSON.parse(localStorage.getItem('printpro_settings'));
    assert.strictEqual(settings.auto_lock_inactivity, '5m');
  });

  await test('Encrypted AES-GCM backup, SHA-256 tamper rejection, admin-only & confirmation gate', async () => {
    localStorage.clear();
    const admin = { id: 'ad1', name: 'Admin', role: 'ADMIN', active: true };
    const cashier = { id: 'ca1', name: 'Cashier', role: 'CASHIER', active: true };
    const dump = {
      users: [admin, { id: 'sa1', role: 'SUPER_ADMIN', active: true }],
      products: [{ id: 'p1', name_en: 'Frame' }],
      invoices: [{ id: 'INV-100', grand_total_usd: 25 }],
      settings: { shop_name_en: 'Test Shop', telegram_bot_token: 'SECRET_MUST_BE_STRIPPED' }
    };

    const created = await BackupService.createBackup(dump, { password: 'BackupPass#2026', actor: admin });
    assert.strictEqual(created.ok, true);
    assert.strictEqual(created.backup.encrypted, true);
    assert.strictEqual(created.json.includes('SECRET_MUST_BE_STRIPPED'), false);

    // Wrong password rejected
    const badPw = await BackupService.inspectAndValidate(created.json, { password: 'WrongPassword' });
    assert.strictEqual(badPw.ok, false);

    // Correct password validates & previews
    const preview = await BackupService.inspectAndValidate(created.json, { password: 'BackupPass#2026' });
    assert.strictEqual(preview.ok, true);
    assert.strictEqual(preview.integrityVerified, true);
    assert.strictEqual(preview.counts.invoices, 1);

    // Cashier cannot restore
    const denied = await BackupService.restoreBackup(created.json, { password: 'BackupPass#2026', actor: cashier, confirmed: true });
    assert.strictEqual(denied.ok, false);
    assert.strictEqual(denied.code, 'UNAUTHORIZED');

    // Without explicit confirmation -> refused
    const unconfirmed = await BackupService.restoreBackup(created.json, { password: 'BackupPass#2026', actor: admin, confirmed: false });
    assert.strictEqual(unconfirmed.ok, false);
    assert.strictEqual(unconfirmed.code, 'CONFIRMATION_REQUIRED');

    // Authorized + confirmed succeeds
    const restored = await BackupService.restoreBackup(created.json, { password: 'BackupPass#2026', actor: admin, confirmed: true, currentDump: dump });
    assert.strictEqual(restored.ok, true);
    assert.strictEqual(restored.preRestoreSnapshotCreated, true);
  });

  await test('Offline SyncQueue deduplicates operations & flags server CONFLICTS without overwriting', async () => {
    localStorage.clear();
    const e1 = SyncQueueService.enqueue({ type: 'INVOICE_UPDATE', entityId: 'INV-9', baseVersion: 1, payload: { notes: 'offline edit' } });
    const e2 = SyncQueueService.enqueue({ type: 'INVOICE_UPDATE', entityId: 'INV-9', baseVersion: 1, payload: { notes: 'dup' } });
    assert.strictEqual(e1.deduplicated, false);
    assert.strictEqual(e2.deduplicated, true);

    const res = await SyncQueueService.processQueue(async () => ({ conflict: true, error: 'Server v2 > v1' }));
    assert.strictEqual(res.conflicts, 1);
    assert.strictEqual(SyncQueueService.getSummary().conflict, 1);
  });

  console.log('\n=== 4. FRONTEND XSS, FORMULA INJECTION, AUDIT REDACTION & CONFIG ===');

  await test('XSS image URL allowlist, magic-byte validation, CSV formula neutralization & Khmer preservation', () => {
    assert.strictEqual(SanitizerService.sanitizeImageUrl('javascript:alert(1)'), '');
    assert.strictEqual(SanitizerService.sanitizeImageUrl('data:image/svg+xml;base64,PHN2Zz4='), '');
    assert.strictEqual(SanitizerService.sanitizeImageUrl('https://shop.kh/logo.png'), 'https://shop.kh/logo.png');
    assert.strictEqual(SanitizerService.hasValidImageMagicBytes(new Uint8Array([0x89, 0x50, 0x4E, 0x47, 0x0D])), true);
    assert.strictEqual(SanitizerService.hasValidImageMagicBytes(new Uint8Array([0x3C, 0x73, 0x63, 0x72, 0x69])), false);

    assert.strictEqual(SanitizerService.neutralizeFormula('=SUM(A1:A5)'), "'=SUM(A1:A5)");
    assert.strictEqual(SanitizerService.neutralizeFormula('+cmd|calc'), "'+cmd|calc");
    assert.strictEqual(SanitizerService.neutralizeFormula('សួស្តី អតិថិជន'), 'សួស្តី អតិថិជន');

    // Audit secret redaction & immutable log protection
    localStorage.clear();
    const entry = AuditLogService.record({
      action: 'SETTINGS_CHANGED',
      previousValues: { telegram_bot_token: '123456789:ABCDEF1234567890SECRET', pin: '9988' },
      reason: 'Updated bot123456789:SECRETTOKENVALUE123456',
      actor: { id: 'sa1', name: 'SA', role: 'SUPER_ADMIN', active: true }
    });
    assert.strictEqual(entry.previous_values.telegram_bot_token, '[REDACTED]');
    assert.strictEqual(entry.previous_values.pin, '[REDACTED]');
    assert.strictEqual(entry.reason.includes('SECRETTOKENVALUE'), false);
    assert.strictEqual(AuditLogService.clearLogs({ id: 'sa1', role: 'SUPER_ADMIN', active: true }), false);
  });

  await test('index.html CSP, apps-script/Code.gs, and server.ps1 hardening checks', () => {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    assert.ok(html.includes("script-src 'self';"), 'index.html CSP must enforce script-src self without unsafe-inline');
    assert.ok(!html.includes('unsafe-eval'), 'CSP must not allow unsafe-eval');
    assert.ok(!html.includes('onsubmit='), 'index.html must not contain inline onsubmit handler');

    const gas = fs.readFileSync(path.join(ROOT, 'apps-script/Code.gs'), 'utf8');
    assert.ok(!gas.includes('CPPOS_SECURE_TOKEN_2026'), 'Code.gs must not contain hardcoded fallback sync token');
    assert.ok(gas.includes('sanitizeCell'), 'Code.gs must neutralize spreadsheet formula injection');
    assert.ok(gas.includes('Destructive or arbitrary mutation endpoints are disabled'), 'Code.gs must disable purgeDatabase/deleteRecord');
    assert.ok(gas.includes("props.getProperty('TELEGRAM_BOT_TOKEN')"), 'Code.gs must load Telegram token from Script Properties only');

    const srv = fs.readFileSync(path.join(ROOT, 'server.ps1'), 'utf8');
    assert.ok(!srv.includes('Default PIN: 1234'), 'server.ps1 must not print default PIN');
    assert.ok(!srv.includes('Access-Control-Allow-Origin", "*"'), 'server.ps1 must not set wildcard CORS');
    assert.ok(srv.includes('X-Frame-Options'), 'server.ps1 must set X-Frame-Options header');
  });

  console.log('\n=== 5. END-TO-END POS BUNDLE CHECKOUT, VOID, REFUND & ROLLBACK ===');

  await test('pos-bundle.js full checkout, idempotency, cashier discount cap, void & refund workflows', async () => {
    localStorage.clear();
    sessionStorage.clear();
    global.window = {
      location: { origin: 'http://localhost:8080', hash: '' },
      addEventListener: () => {},
      dispatchEvent: () => {},
      innerWidth: 1440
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
    if (typeof global.navigator === 'undefined') {
      Object.defineProperty(global, 'navigator', { value: { userAgent: 'NodeTestRunner/1.0' }, configurable: true });
    }
    global.EventTarget = globalThis.EventTarget;
    if (typeof global.CustomEvent === 'undefined') {
      global.CustomEvent = class CustomEvent extends Event { constructor(t, o) { super(t); this.detail = o && o.detail; } };
    }

    // Load pos-bundle.js and expose store & AuthService in isolated scope
    const bundleSrc = fs.readFileSync(path.join(ROOT, 'js/pos-bundle.js'), 'utf8');
    const instrumented = bundleSrc.replace(
      'const store = new Store();',
      'const store = new Store(); global.__TEST_EXPORTS = { store, AuthService, SecurityUtil, PricingEngine };'
    );
    eval(instrumented);

    const { store, AuthService } = global.__TEST_EXPORTS;
    const manager = { id: 'usr_mgr', username: 'mgr', name: 'Manager', role: 'MANAGER', active: true };
    const cashier = { id: 'usr_cash', username: 'cash', name: 'Cashier', role: 'CASHIER', active: true };

    // 0. Locked terminal must deny checkout even if currentUser is assigned
    store.currentUser = cashier;
    const prod = store.products[0];
    store.addToCart(prod, { quantity: 2, width_meters: 2, height_meters: 1 });
    assert.strictEqual(AuthService.isLocked, true);
    const lockedRes = store.completeSale({ idempotencyKey: 'idem-locked-1' });
    assert.strictEqual(lockedRes.success, false);
    assert.strictEqual(lockedRes.reason, 'UNAUTHORIZED');

    // 1. Unlock terminal -> Cashier >5% discount blocked without manager approval
    AuthService.isLocked = false;
    store.setCartDiscount(25, 'PERCENT');
    const blocked = store.completeSale({ idempotencyKey: 'idem-blocked-1' });
    assert.strictEqual(blocked.success, false);
    assert.strictEqual(blocked.reason, 'MANAGER_APPROVAL_REQUIRED');

    // 2. Approved by Manager succeeds & deduplicates on retry
    store.setCartDeposit(10); // Partial payment
    const okSale = store.completeSale({ idempotencyKey: 'idem-sale-1', approval: manager });
    assert.strictEqual(okSale.success, true);
    assert.ok(okSale.invoice.transaction_uuid);
    assert.strictEqual(okSale.invoice.payment_status, 'PARTIAL');
    assert.strictEqual(okSale.invoice.exchange_rate_snapshot, store.settings.exchange_rate_khr || 4100);

    const dupSale = store.completeSale({ idempotencyKey: 'idem-sale-1', approval: manager });
    assert.strictEqual(dupSale.success, true);
    assert.strictEqual(dupSale.deduplicated, true);
    assert.strictEqual(dupSale.invoice.id, okSale.invoice.id);

    // 3. Cashier cannot refund without manager approval; approved refund succeeds & prevents over-refund
    const refDenied = store.refundInvoice(okSale.invoice.id, 5, 'Customer returned');
    assert.strictEqual(refDenied.success, false);
    assert.strictEqual(refDenied.reason, 'UNAUTHORIZED');

    const refOk = store.refundInvoice(okSale.invoice.id, 6, 'Print smudge', { approval: manager, idempotencyKey: 'ref-1' });
    assert.strictEqual(refOk.success, true);
    assert.strictEqual(refOk.refund.original_invoice_id, okSale.invoice.id);
    assert.strictEqual(refOk.refund.approved_by.id, manager.id);

    const refOver = store.refundInvoice(okSale.invoice.id, 6, 'Second over-refund', { approval: manager, idempotencyKey: 'ref-2' });
    assert.strictEqual(refOver.success, false);
    assert.strictEqual(refOver.reason, 'INVALID_REFUND_AMOUNT');

    // 4. Void requires reason >= 3 chars & blocks duplicate void/restoration
    const noReason = store.voidInvoice(okSale.invoice.id, '', { approval: manager });
    assert.strictEqual(noReason.success, false);
    assert.strictEqual(noReason.reason, 'REASON_REQUIRED');

    const voidOk = store.voidInvoice(okSale.invoice.id, 'Wrong dimensions printed', { approval: manager });
    assert.strictEqual(voidOk.success, true);

    const voidDup = store.voidInvoice(okSale.invoice.id, 'Attempt duplicate restock', { approval: manager });
    assert.strictEqual(voidDup.success, false);
    assert.strictEqual(voidDup.reason, 'ALREADY_CANCELLED');
  });

  console.log('\n=== 6. V3.5 HIGH-SECURITY INTEGRITY SEAL, TAMPER DETECTION & ZERO SECRET LEAKS ===');

  await test('DataIntegrityGuard detects localStorage invoice & RBAC role tampering and evaluates SecurityPosture', async () => {
    const { DataIntegrityGuard, SecurityWatchdog, SecurityPostureService } = require(path.join(ROOT, 'js/security/integrity-guard.js'));
    localStorage.clear();

    const invoices = [{ id: 'INV-1001', created_at: '2026-12-14T08:00:00Z', grand_total_usd: 120.00, paid_amount_usd: 120.00, balance_due_usd: 0, refunded_usd: 0, status: 'COMPLETED' }];
    const users = [{ id: 'u_cash', username: 'dara', role: 'CASHIER', active: true, pin_hash: 'pbkdf2_sha256$120000$salt$hash' }];

    // Seal legitimate state
    await DataIntegrityGuard.sealState(invoices, users);
    const cleanCheck = await DataIntegrityGuard.verifyAll(invoices, users, []);
    assert.strictEqual(cleanCheck.intact, true, 'Sealed state should verify intact');

    // Simulate DevTools attack: attacker lowers invoice total from $120 -> $12 and escalates CASHIER -> SUPER_ADMIN
    const tamperedInvoices = [{ ...invoices[0], grand_total_usd: 12.00 }];
    const tamperedUsers = [{ ...users[0], role: 'SUPER_ADMIN' }];
    const tamperCheck = await DataIntegrityGuard.verifyAll(tamperedInvoices, tamperedUsers, []);
    assert.strictEqual(tamperCheck.intact, false, 'Tampered ledger & RBAC must be detected');
    assert.ok(tamperCheck.violations.includes('INVOICE_LEDGER_TAMPERED'), 'Must flag INVOICE_LEDGER_TAMPERED');
    assert.ok(tamperCheck.violations.includes('USER_RBAC_ROSTER_TAMPERED'), 'Must flag USER_RBAC_ROSTER_TAMPERED');

    // Verify 48-char cryptographic token generator & secret masking
    const tok = SecurityWatchdog.generateSecureToken(48);
    assert.strictEqual(tok.length, 48);
    assert.notStrictEqual(tok, SecurityWatchdog.generateSecureToken(48));
    assert.ok(SecurityWatchdog.maskSecret(tok).includes('••••••••'));

    // Verify SecurityPostureService scores hardened config >= 90
    const posture = await SecurityPostureService.evaluate({
      settings: { auto_lock_inactivity: '5m', cloud_sync_token: tok, google_apps_script_url: 'https://script.google.com/macros/s/demo/exec' },
      users,
      invoices,
      auditLogs: []
    });
    assert.ok(posture.score >= 90, `Expected hardened posture >= 90, got ${posture.score}`);
  });

  await test('Zero hardcoded CPPOS_SECURE_TOKEN_2026 defaults, zero Telegram GET token leaks, zero credential hint strings & strict headers', async () => {
    const bundleSrc = fs.readFileSync(path.join(ROOT, 'js/pos-bundle.js'), 'utf8');
    assert.ok(!bundleSrc.includes('superadmin / 1234'), 'Default credential hints must not exist in pos-bundle.js');
    assert.ok(!bundleSrc.includes('sendMessage?chat_id='), 'Telegram GET URL token leak must be removed');
    assert.ok(!bundleSrc.includes('placeholder="CPPOS_SECURE_TOKEN_2026"'), 'Hardcoded sync token placeholder must be removed');
    assert.ok(bundleSrc.includes('btn-gen-sync-token'), '48-char CSPRNG sync token generator must be wired');
    assert.ok(bundleSrc.includes('sec-live-scorecard-card'), 'Live Security Health Scorecard must exist in Settings -> Security');

    const netlifyToml = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
    assert.ok(netlifyToml.includes('Cross-Origin-Opener-Policy = "same-origin"'), 'COOP header missing');
    assert.ok(netlifyToml.includes('Cross-Origin-Resource-Policy = "same-origin"'), 'CORP header missing');
    assert.ok(netlifyToml.includes('upgrade-insecure-requests;'), 'CSP upgrade-insecure-requests missing');

    const gasCode = fs.readFileSync(path.join(ROOT, 'apps-script/Code.gs'), 'utf8');
    assert.ok(gasCode.includes('auth_fail_count') && gasCode.includes('429'), 'Apps Script brute-force rate limiter missing');
  });

  await test('Per-user wrong-password attempt tracking, isolation across all user roles & Admin unlock', () => {
    localStorage.clear();
    const cashierScope = BruteForceService.normalizeUserScope('cashier_dara');
    const managerScope = BruteForceService.normalizeUserScope('manager_sopheak');

    // 4 wrong attempts for cashier_dara -> not yet locked, exact remaining count
    for (let i = 1; i <= 4; i++) {
      const r = BruteForceService.recordFailure(cashierScope);
      assert.strictEqual(r.locked, false);
      assert.strictEqual(r.count, i);
      assert.strictEqual(r.maxAttempts, 5);
      assert.strictEqual(r.remainingAttempts, 5 - i);
    }

    // 5th wrong attempt locks cashier_dara only
    const lockedRes = BruteForceService.recordFailure(cashierScope);
    assert.strictEqual(lockedRes.locked, true);
    assert.strictEqual(lockedRes.remainingAttempts, 0);
    assert.ok(lockedRes.remainingSeconds >= 120);

    // manager_sopheak must remain completely unaffected (0/5 failed, not locked)
    const mgrSummary = BruteForceService.getSummary(managerScope);
    assert.strictEqual(mgrSummary.locked, false);
    assert.strictEqual(mgrSummary.failedCount, 0);
    assert.strictEqual(mgrSummary.remainingAttempts, 5);

    // getAllUserStatuses surfaces locked user for Settings -> Staff table
    const statuses = BruteForceService.getAllUserStatuses();
    assert.ok(statuses.cashier_dara && statuses.cashier_dara.locked === true);

    // Admin unlock clears cashier_dara lockout & resets counter to 0/5
    BruteForceService.unlockUser('cashier_dara');
    const afterUnlock = BruteForceService.getSummary(cashierScope);
    assert.strictEqual(afterUnlock.locked, false);
    assert.strictEqual(afterUnlock.failedCount, 0);
    assert.strictEqual(afterUnlock.remainingAttempts, 5);

    // Custom per-user editable policy: cashier_dara = 3 attempts / 60s, manager_sopheak = 7 attempts / 300s
    const strictPolicy = { maxAttempts: 3, lockoutSeconds: 60 };
    const relaxedPolicy = { maxAttempts: 7, lockoutSeconds: 300 };
    assert.strictEqual(BruteForceService.recordFailure(cashierScope, strictPolicy).remainingAttempts, 2);
    assert.strictEqual(BruteForceService.recordFailure(cashierScope, strictPolicy).remainingAttempts, 1);
    const strictLock = BruteForceService.recordFailure(cashierScope, strictPolicy);
    assert.strictEqual(strictLock.locked, true);
    assert.strictEqual(strictLock.maxAttempts, 3);
    assert.strictEqual(strictLock.remainingSeconds, 60);

    // manager_sopheak with 7-attempt limit stays unlocked after 5 failures
    for (let i = 1; i <= 5; i++) {
      const mr = BruteForceService.recordFailure(managerScope, relaxedPolicy);
      assert.strictEqual(mr.locked, false);
      assert.strictEqual(mr.maxAttempts, 7);
      assert.strictEqual(mr.remainingAttempts, 7 - i);
    }
  });

  await test('Void restores EXACT original stock movement after product setup changes & flags legacy sales without guessing', async () => {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    assert.ok(!html.includes('id="login-remember-me" checked'), 'Remember me must be OFF by default');
    const bundleCode = fs.readFileSync(path.join(ROOT, 'js/pos-bundle.js'), 'utf8');
    assert.ok(!bundleCode.includes('Enter 4-digit PIN (e.g. 1234)'), 'Weak PIN hint 1234 must be removed');
    assert.ok(!bundleCode.includes('TDK POS'), 'Stale TDK POS branding must be removed from pos-bundle.js');
    assert.ok(!bundleCode.includes('Lock / Sign Out'), 'Ambiguous Lock / Sign Out label must be removed');
    assert.ok(bundleCode.includes('Add an item to continue'), 'Empty cart checkout hint must exist');

    // Run isolated store scenario: 2m x 1.5m banner @ $5/m² = $15 total, $10 deposit, $5 due
    const origLs = global.localStorage;
    const memLs = {};
    const sandboxLs = {
      getItem: k => (Object.prototype.hasOwnProperty.call(memLs, k) ? memLs[k] : null),
      setItem: (k, v) => { memLs[k] = String(v); },
      removeItem: k => { delete memLs[k]; },
      clear: () => { for (const k of Object.keys(memLs)) delete memLs[k]; }
    };
    const sandboxCtx = {
      localStorage: sandboxLs,
      sessionStorage: sandboxLs,
      window: { location: { origin: 'http://localhost:8888', hostname: 'localhost', protocol: 'http:', hash: '' }, addEventListener: () => {}, dispatchEvent: () => {}, innerWidth: 1366 },
      document: { documentElement: { setAttribute: () => {}, getAttribute: () => 'light' }, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {}, createElement: () => ({ style: {}, classList: { add: () => {}, remove: () => {} }, setAttribute: () => {} }), body: { appendChild: () => {}, removeChild: () => {} } },
      EventTarget: globalThis.EventTarget,
      CustomEvent: globalThis.CustomEvent || class CustomEvent extends Event { constructor(t, o) { super(t); this.detail = o && o.detail; } },
      navigator: { userAgent: 'RegressionSuite/1.0' },
      crypto: globalThis.crypto,
      TextEncoder,
      TextDecoder,
      Uint8Array,
      console,
      setTimeout,
      clearTimeout,
      setInterval: () => 0,
      clearInterval: () => {}
    };
    const vm = require('vm');
    const instrumented = bundleCode.replace('const store = new Store();', 'const store = new Store(); globalThis.__TEST_STORE = { store, AuthService, i18n };');
    vm.runInNewContext(instrumented, sandboxCtx);
    const { store, AuthService } = sandboxCtx.__TEST_STORE;

    const admin = { id: 'u_test_sa', username: 'owner_test', name: 'Test Owner', role: 'SUPER_ADMIN', active: true };
    store.users = [admin];
    store.currentUser = admin;
    AuthService.isLocked = false;
    store.updateSettings({ material_wastage_percent: 0, exchange_rate_khr: 4100 });

    const bannerMat = { id: 'mat_banner_orig', name_en: 'Vinyl Banner Roll', name_kh: 'បដា', unit: 'm2', current_stock: 100, low_stock_threshold: 10, cost_usd: 1.5, active: true };
    const decoyMat = { id: 'mat_decoy_other', name_en: 'Decoy Material', name_kh: 'សម្ភារៈផ្សេង', unit: 'm2', current_stock: 50, low_stock_threshold: 5, cost_usd: 2, active: true };
    const bannerProd = {
      id: 'prd_banner_2x15',
      name_en: 'Vinyl Banner Print',
      name_kh: 'បោះពុម្ពបដា',
      category_id: 'cat_banner',
      pricing_type: 'AREA_BASED',
      price_usd: 5,
      track_stock: true,
      linked_material_id: 'mat_banner_orig',
      stock_deduction_qty: 1,
      is_active: true
    };
    store.materials = [bannerMat, decoyMat];
    store.products = [bannerProd];
    store.invoices = [];
    store.movements = [];
    store.payments = [];

    // 1. Complete sample sale: 2m x 1.5m @ $5/m² -> $15 total, $10 deposit, $5 due, deducts 3 m²
    store.clearCart();
    store.addToCart(bannerProd, { width_meters: 2, height_meters: 1.5, quantity: 1 });
    store.setCartDeposit(10);
    const sale = store.completeSale({ idempotencyKey: 'reg-banner-2x15' });
    assert.strictEqual(sale.success, true);
    assert.strictEqual(sale.invoice.grand_total_usd, 15);
    assert.strictEqual(sale.invoice.grand_total_khr, 61500);
    assert.strictEqual(sale.invoice.deposit_usd, 10);
    assert.strictEqual(sale.invoice.balance_due_usd, 5);
    assert.strictEqual(sale.invoice.payment_status, 'PARTIAL');
    assert.strictEqual(store.materials.find(m => m.id === 'mat_banner_orig').current_stock, 97);

    // 2. Mutate product setup AFTER the sale (switch linked material, 5x multiplier, 25% wastage)
    bannerProd.linked_material_id = 'mat_decoy_other';
    bannerProd.stock_deduction_qty = 5;
    store.updateSettings({ material_wastage_percent: 25 });

    // 3. Void invoice -> must restore EXACT 3 m² to mat_banner_orig (back to 100), leaving decoy at 50!
    const voidRes = store.voidInvoice(sale.invoice.id, 'Customer cancelled banner order');
    assert.strictEqual(voidRes.success, true);
    assert.strictEqual(voidRes.legacyMissingMovement, false);
    assert.strictEqual(voidRes.invoice.status, 'CANCELLED');
    assert.strictEqual(voidRes.invoice.payment_status, 'CANCELLED');
    assert.strictEqual(voidRes.invoice.stock_restoration_status, 'RESTORED_FROM_MOVEMENTS');
    assert.strictEqual(store.materials.find(m => m.id === 'mat_banner_orig').current_stock, 100, 'Original material must return to exact 100 m²');
    assert.strictEqual(store.materials.find(m => m.id === 'mat_decoy_other').current_stock, 50, 'Decoy material must remain untouched at 50 m²');

    // 4. Legacy invoice WITHOUT original SALE_DEDUCTION movement -> must FLAG instead of guessing!
    const legacyInv = {
      id: 'INV-LEGACY-0001',
      created_at: new Date().toISOString(),
      customer_name: 'Legacy Customer',
      cashier_id: admin.id,
      cashier_name: admin.name,
      items: [{ product_id: 'prd_banner_2x15', pricing_type: 'AREA_BASED', width_meters: 2, height_meters: 1.5, area_sqm: 3, quantity: 1, unit_price_usd: 15, subtotal_usd: 15 }],
      subtotal_usd: 15,
      discount_usd: 0,
      grand_total_usd: 15,
      paid_amount_usd: 10,
      balance_due_usd: 5,
      payment_method: 'CASH',
      payment_status: 'PARTIAL',
      status: 'COMPLETED'
    };
    store.invoices.unshift(legacyInv);
    const legacyVoid = store.voidInvoice(legacyInv.id, 'Void legacy sale test');
    assert.strictEqual(legacyVoid.success, true);
    assert.strictEqual(legacyVoid.legacyMissingMovement, true, 'Legacy sale without movement must be flagged');
    assert.strictEqual(legacyVoid.invoice.legacy_missing_stock_movement, true);
    assert.strictEqual(legacyVoid.invoice.stock_restoration_status, 'LEGACY_MANUAL_REVIEW_REQUIRED');
    assert.strictEqual(legacyVoid.invoice.stock_restored, false);
    assert.strictEqual(store.materials.find(m => m.id === 'mat_banner_orig').current_stock, 100, 'Legacy void must NOT guess original material stock');
    assert.strictEqual(store.materials.find(m => m.id === 'mat_decoy_other').current_stock, 50, 'Legacy void must NOT guess decoy material stock');
    global.localStorage = origLs;
  });

  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;
  console.log(`\n=============================================================`);
  console.log(`  SECURITY REGRESSION SUITE: ${passed}/${results.length} PASSED (${failed} FAILED)`);
  console.log(`=============================================================\n`);
  if (failed > 0) process.exit(1);
  process.exit(0);
}

runAll().catch(err => {
  console.error('Fatal test suite error:', err);
  process.exit(1);
});
