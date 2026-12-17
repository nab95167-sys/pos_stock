/**
 * Cambodia Print & Frame Pro POS — Netlify Server-Auth & Production Build Security Tests
 *
 * Tests:
 * 1. Fails closed when POS_SESSION_SECRET is missing or < 32 chars
 * 2. One-time Super Admin bootstrap (/api/auth/setup): rejects wrong POS_SETUP_CODE,
 *    rejects weak/default PINs (1234), creates first Super Admin with scrypt hash & HttpOnly cookie,
 *    and permanently rejects 2nd bootstrap with 409 Conflict
 * 3. Login (/api/auth/login): verifies scrypt hash, enforces brute-force lockout (429 after 5 failures),
 *    sets HttpOnly; Secure; SameSite=Strict cookie
 * 4. Session tampering rejection (/api/auth/status) and logout cookie clearing (/api/auth/logout)
 * 5. Staff RBAC (/api/auth/users): blocks unauthenticated (401), blocks Cashier (403),
 *    allows Super Admin to create Cashier, blocks deleting/demoting last Super Admin (409)
 * 6. Server-side Telegram relay (/api/notify/telegram): blocks unauthenticated (401),
 *    fails cleanly when env vars unset (503)
 * 7. Production build audit: zero default PIN hashes, zero real secrets/tokens in code/README/config,
 *    and zero .map source map files or sourceMappingURL comments in dist/
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const TMP_STORE = path.join(os.tmpdir(), `pos-auth-test-${process.pid}-${Date.now()}.json`);

// Isolate env for deterministic local testing
const ORIG_ENV = { ...process.env };
process.env.POS_USERS_STORE_FILE = TMP_STORE;
process.env.POS_SESSION_SECRET = crypto.randomBytes(48).toString('base64url');
process.env.POS_SETUP_CODE = 'SETUP-TEST-CODE-9941-XYZ';
delete process.env.TELEGRAM_BOT_TOKEN;
delete process.env.TELEGRAM_CHAT_ID;

let authStatus, authSetup, authLogin, authLogout, authUsers, authReset, authRegister, authGoogle, notifyTelegram;

function makeEvent(method, body = null, { cookie = '', host = 'cambodia-print-pos.netlify.app', origin = 'https://cambodia-print-pos.netlify.app', proto = 'https', queryStringParameters = {} } = {}) {
  const headers = {
    host,
    'x-forwarded-proto': proto
  };
  if (origin) headers.origin = origin;
  if (cookie) headers.cookie = cookie;
  return {
    httpMethod: method,
    headers,
    queryStringParameters,
    body: body !== null ? JSON.stringify(body) : null,
    isBase64Encoded: false
  };
}

function extractCookiePair(setCookieHeader) {
  assert.ok(setCookieHeader && typeof setCookieHeader === 'string', 'Expected Set-Cookie header');
  return setCookieHeader.split(';')[0];
}

const results = [];
async function test(name, fn) {
  try {
    await fn();
    results.push({ name, passed: true });
    console.log(`  PASS  ${name}`);
  } catch (err) {
    results.push({ name, passed: false, err });
    console.error(`  FAIL  ${name}\n        -> ${err.message}`);
  }
}

async function run() {
  authStatus = await import(pathToFileURL(path.join(ROOT, 'netlify/functions/auth-status.mjs')).href);
  authSetup = await import(pathToFileURL(path.join(ROOT, 'netlify/functions/auth-setup.mjs')).href);
  authLogin = await import(pathToFileURL(path.join(ROOT, 'netlify/functions/auth-login.mjs')).href);
  authLogout = await import(pathToFileURL(path.join(ROOT, 'netlify/functions/auth-logout.mjs')).href);
  authUsers = await import(pathToFileURL(path.join(ROOT, 'netlify/functions/auth-users.mjs')).href);
  authReset = await import(pathToFileURL(path.join(ROOT, 'netlify/functions/auth-reset.mjs')).href);
  authRegister = await import(pathToFileURL(path.join(ROOT, 'netlify/functions/auth-register.mjs')).href);
  authGoogle = await import(pathToFileURL(path.join(ROOT, 'netlify/functions/auth-google.mjs')).href);
  notifyTelegram = await import(pathToFileURL(path.join(ROOT, 'netlify/functions/notify-telegram.mjs')).href);
  console.log('\n=== NETLIFY SERVER-AUTH & DEPLOY SECURITY SUITE ===');

  let superAdminCookie = '';
  let superAdminId = '';
  let cashierCookie = '';

  await test('1. Fails closed when POS_SESSION_SECRET is missing or weak (< 32 chars)', async () => {
    const saved = process.env.POS_SESSION_SECRET;
    process.env.POS_SESSION_SECRET = 'short-weak-secret';
    try {
      const st = await authStatus.handler(makeEvent('GET'));
      const data = JSON.parse(st.body);
      assert.strictEqual(st.statusCode, 200);
      assert.strictEqual(data.configured, false);
      assert.strictEqual(data.authenticated, false);

      const loginRes = await authLogin.handler(makeEvent('POST', { username: 'owner', password: 'StrongPassword#2026' }));
      assert.strictEqual(loginRes.statusCode, 503);
    } finally {
      process.env.POS_SESSION_SECRET = saved;
    }
  });

  await test('2. One-time Super Admin setup rejects bad POS_SETUP_CODE, rejects weak PIN 1234, succeeds once, then locks (409)', async () => {
    // Initially uninitialized
    const st0 = JSON.parse((await authStatus.handler(makeEvent('GET'))).body);
    assert.strictEqual(st0.configured, true);
    assert.strictEqual(st0.initialized, false);

    // Wrong setup code -> 403
    const badCode = await authSetup.handler(makeEvent('POST', {
      setupCode: 'WRONG-CODE-123456',
      username: 'owner_pos',
      name: 'Shop Owner',
      password: 'OwnerStrong#2026'
    }));
    assert.strictEqual(badCode.statusCode, 403);

    // Weak default PIN 1234 -> 400
    const weakPin = await authSetup.handler(makeEvent('POST', {
      setupCode: process.env.POS_SETUP_CODE,
      username: 'owner_pos',
      name: 'Shop Owner',
      password: '1234'
    }));
    assert.strictEqual(weakPin.statusCode, 400);

    // Valid setup -> 201 + HttpOnly; Secure; SameSite=Strict cookie
    const okSetup = await authSetup.handler(makeEvent('POST', {
      setupCode: process.env.POS_SETUP_CODE,
      username: 'owner_pos',
      name: 'Shop Owner',
      password: 'OwnerStrong#2026'
    }));
    assert.strictEqual(okSetup.statusCode, 201);
    const setCookie = okSetup.headers['Set-Cookie'];
    assert.ok(setCookie.includes('HttpOnly'), 'Cookie must be HttpOnly');
    assert.ok(setCookie.includes('Secure'), 'Cookie must be Secure on HTTPS');
    assert.ok(setCookie.includes('SameSite=Strict'), 'Cookie must be SameSite=Strict');
    superAdminCookie = extractCookiePair(setCookie);
    const setupBody = JSON.parse(okSetup.body);
    assert.strictEqual(setupBody.user.role, 'SUPER_ADMIN');
    assert.strictEqual(setupBody.user.password_hash, undefined, 'Must never expose password_hash');
    superAdminId = setupBody.user.id;

    // Second setup attempt -> permanently locked (409 Conflict)
    const secondSetup = await authSetup.handler(makeEvent('POST', {
      setupCode: process.env.POS_SETUP_CODE,
      username: 'attacker_sa',
      name: 'Attacker',
      password: 'AttackerStrong#2026'
    }));
    assert.strictEqual(secondSetup.statusCode, 409);
  });

  await test('3. Session verification accepts valid cookie, rejects tampered cookie, and logout clears cookie', async () => {
    const okStatus = JSON.parse((await authStatus.handler(makeEvent('GET', null, { cookie: superAdminCookie }))).body);
    assert.strictEqual(okStatus.initialized, true);
    assert.strictEqual(okStatus.authenticated, true);
    assert.strictEqual(okStatus.user.username, 'owner_pos');

    // Tamper signature -> unauthenticated
    const tamperedCookie = superAdminCookie.slice(0, -4) + 'AAAA';
    const badStatus = JSON.parse((await authStatus.handler(makeEvent('GET', null, { cookie: tamperedCookie }))).body);
    assert.strictEqual(badStatus.authenticated, false);
    assert.strictEqual(badStatus.user, null);

    // Logout clears cookie with Max-Age=0 AND revokes the session JTI server-side
    const freshLoginForLogout = await authLogin.handler(makeEvent('POST', { username: 'owner_pos', password: 'OwnerStrong#2026' }));
    assert.strictEqual(freshLoginForLogout.statusCode, 200);
    const logoutCookie = extractCookiePair(freshLoginForLogout.headers['Set-Cookie']);

    const logoutRes = await authLogout.handler(makeEvent('POST', {}, { cookie: logoutCookie }));
    assert.strictEqual(logoutRes.statusCode, 200);
    assert.ok(logoutRes.headers['Set-Cookie'].includes('Max-Age=0'));

    // Replaying the logged-out cookie must be rejected server-side
    const replayedStatus = JSON.parse((await authStatus.handler(makeEvent('GET', null, { cookie: logoutCookie }))).body);
    assert.strictEqual(replayedStatus.authenticated, false, 'Logged-out session JTI must be rejected server-side');
    const replayedUsers = await authUsers.handler(makeEvent('GET', null, { cookie: logoutCookie }));
    assert.strictEqual(replayedUsers.statusCode, 401, 'Logged-out cookie must be rejected on /api/auth/users');
  });

  await test('4. Login verifies scrypt hash and enforces lockout (429) after 5 failed attempts', async () => {
    for (let i = 0; i < 4; i++) {
      const fail = await authLogin.handler(makeEvent('POST', { username: 'owner_pos', password: 'WrongPassword#99' }));
      assert.strictEqual(fail.statusCode, 401);
    }
    const fifth = await authLogin.handler(makeEvent('POST', { username: 'owner_pos', password: 'WrongPassword#99' }));
    assert.strictEqual(fifth.statusCode, 429, '5th failure must trigger lockout (429)');
    assert.ok(fifth.headers['Retry-After'], 'Lockout must include Retry-After header');

    // Even correct password is blocked during lockout
    const blocked = await authLogin.handler(makeEvent('POST', { username: 'owner_pos', password: 'OwnerStrong#2026' }));
    assert.strictEqual(blocked.statusCode, 429);
  });

  await test('5. Server-side RBAC on /api/auth/users: blocks unauth (401), blocks Cashier (403), protects last Super Admin (409)', async () => {
    // Unauthenticated -> 401
    const unauth = await authUsers.handler(makeEvent('GET'));
    assert.strictEqual(unauth.statusCode, 401);

    // Super Admin creates Cashier
    const createCashier = await authUsers.handler(makeEvent('POST', {
      username: 'cashier_sokha',
      name: 'Sokha Cashier',
      role: 'CASHIER',
      password: 'CashierStrong#2026'
    }, { cookie: superAdminCookie }));
    assert.strictEqual(createCashier.statusCode, 201);

    // Super Admin CANNOT delete or demote the last active Super Admin -> 409
    const delLast = await authUsers.handler(makeEvent('DELETE', { id: superAdminId }, { cookie: superAdminCookie }));
    assert.strictEqual(delLast.statusCode, 409);

    const demoteLast = await authUsers.handler(makeEvent('POST', {
      id: superAdminId,
      role: 'CASHIER'
    }, { cookie: superAdminCookie }));
    assert.strictEqual(demoteLast.statusCode, 409);

    // Cashier logs in and is blocked (403) from /api/auth/users
    const cLogin = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'CashierStrong#2026' }));
    assert.strictEqual(cLogin.statusCode, 200);
    cashierCookie = extractCookiePair(cLogin.headers['Set-Cookie']);

    const cUsers = await authUsers.handler(makeEvent('GET', null, { cookie: cashierCookie }));
    assert.strictEqual(cUsers.statusCode, 403);
  });

  await test('6. Server-side Telegram relay blocks unauth (401) and fails cleanly (503) when env vars unset', async () => {
    const unauth = await notifyTelegram.handler(makeEvent('POST', { message_html: '<b>Test</b>' }));
    assert.strictEqual(unauth.statusCode, 401);

    const noEnv = await notifyTelegram.handler(makeEvent('POST', { message_html: '<b>Test</b>' }, { cookie: cashierCookie }));
    assert.strictEqual(noEnv.statusCode, 503);
    assert.strictEqual(JSON.parse(noEnv.body).disabled, true);
  });

  await test('7. Zero default PINs, zero hardcoded secrets/Telegram tokens, and zero .map source maps in production build', async () => {
    const bundle = fs.readFileSync(path.join(ROOT, 'js/pos-bundle.js'), 'utf8');
    // Old hardcoded SHA-256 hashes of 1234, 1111, 2222, 3333 must be completely gone
    assert.ok(!bundle.includes('cc9015cae3be92d8197485724e8597449f0750bb3948ae72c6a831e9428e84c6'), 'Hardcoded superadmin 1234 hash must be removed');
    assert.ok(!bundle.includes('c9f87d2e743c9e6b5a50b5ba051be1999ed3b6beb98aef113d9321040b46601b'), 'Hardcoded admin 1111 hash must be removed');
    assert.ok(!bundle.includes('f9e33b14fc06f22516da7f4ff77489f76b0067a12cb849bc17f352563a90428d'), 'Hardcoded cashier 2222 hash must be removed');
    assert.ok(!bundle.includes('d26510774141c9b32436e96c582904797fb089c8b02423368dc14fa9449bb58d'), 'Hardcoded stock 3333 hash must be removed');
    assert.ok(!/bot\d{8,}:[A-Za-z0-9_-]{20,}/.test(bundle), 'No real Telegram bot token may exist in bundle');

    const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
    assert.ok(!readme.includes('Default PIN'), 'Default PIN table must be removed from README.md');
    assert.ok(!readme.includes('PIN `1234`'), 'Default PIN 1234 must be removed from README.md');

    const gasReadme = fs.readFileSync(path.join(ROOT, 'apps-script/README.md'), 'utf8');
    assert.ok(!gasReadme.includes('PIN `1234`'), 'Default PIN 1234 must be removed from apps-script/README.md');

    const netlifyToml = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
    assert.ok(netlifyToml.includes('/api/auth/*'), 'netlify.toml must route /api/auth/* to Netlify Functions');
    assert.ok(netlifyToml.includes('/api/notify/*'), 'netlify.toml must route /api/notify/* to Netlify Functions');

    const distDir = path.join(ROOT, 'dist');
    if (fs.existsSync(distDir)) {
      const scanMaps = (dir) => {
        for (const entry of fs.readdirSync(dir)) {
          const full = path.join(dir, entry);
          if (fs.statSync(full).isDirectory()) scanMaps(full);
          else {
            assert.ok(!/\.map$/i.test(entry), `Source map found in dist/: ${full}`);
            if (/\.(js|css)$/i.test(entry)) {
              const content = fs.readFileSync(full, 'utf8');
              assert.ok(!/sourceMappingURL=/i.test(content), `sourceMappingURL found in dist/: ${full}`);
            }
          }
        }
      };
      scanMaps(distDir);
    }
  });

  await test('8. Per-user wrong-password attempt counters, isolation across all users, and Admin unlock', async () => {
    // 1. Trigger 3 wrong attempts on cashier_sokha and inspect exact attempt metadata
    for (let i = 1; i <= 3; i++) {
      const failRes = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'BadPassword#99' }));
      assert.strictEqual(failRes.statusCode, 401);
      const body = JSON.parse(failRes.body);
      assert.strictEqual(body.attemptsUsed, i);
      assert.strictEqual(body.maxAttempts, 5);
      assert.strictEqual(body.remainingAttempts, 5 - i);
    }

    // 2. Finish locking cashier_sokha on attempts 4 and 5
    const f4 = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'BadPassword#99' }));
    assert.strictEqual(f4.statusCode, 401);
    assert.strictEqual(JSON.parse(f4.body).remainingAttempts, 1);

    const f5 = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'BadPassword#99' }));
    assert.strictEqual(f5.statusCode, 429);
    const f5Body = JSON.parse(f5.body);
    assert.strictEqual(f5Body.code, 'LOCKED_OUT');
    assert.strictEqual(f5Body.attemptsUsed, 5);
    assert.strictEqual(f5Body.remainingAttempts, 0);
    assert.ok(f5Body.remainingSeconds > 0);

    // 3. Super Admin inspects GET /api/auth/users and sees cashier_sokha locked
    const listRes = await authUsers.handler(makeEvent('GET', null, { cookie: superAdminCookie }));
    assert.strictEqual(listRes.statusCode, 200);
    const listBody = JSON.parse(listRes.body);
    const cashierRow = listBody.users.find(u => u.username === 'cashier_sokha');
    assert.ok(cashierRow && cashierRow.loginSecurity, 'GET /api/auth/users must include loginSecurity status');
    assert.strictEqual(cashierRow.loginSecurity.locked, true);

    // 4. Super Admin unlocks cashier_sokha -> cashier_sokha can immediately log in again
    const unlockRes = await authUsers.handler(makeEvent('POST', { action: 'unlock', username: 'cashier_sokha' }, { cookie: superAdminCookie }));
    assert.strictEqual(unlockRes.statusCode, 200);
    assert.strictEqual(JSON.parse(unlockRes.body).unlocked, true);

    const loginAfterUnlock = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'CashierStrong#2026' }));
    assert.strictEqual(loginAfterUnlock.statusCode, 200);

    // 5. Super Admin edits cashier_sokha's individual attempt limit to 3 attempts / 90s lockout
    const editLimitRes = await authUsers.handler(makeEvent('POST', {
      id: cashierRow.id,
      name: cashierRow.name,
      role: cashierRow.role,
      max_login_attempts: 3,
      lockout_seconds: 90
    }, { cookie: superAdminCookie }));
    assert.strictEqual(editLimitRes.statusCode, 200);
    const editedUser = JSON.parse(editLimitRes.body).user;
    assert.strictEqual(editedUser.max_login_attempts, 3);
    assert.strictEqual(editedUser.lockout_seconds, 90);

    // 6. Now cashier_sokha locks out on the 3rd wrong attempt (with ~90s lockout), not 5th
    const cFail1 = JSON.parse((await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'Wrong#1' }))).body);
    assert.strictEqual(cFail1.maxAttempts, 3);
    assert.strictEqual(cFail1.remainingAttempts, 2);
    const cFail2 = JSON.parse((await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'Wrong#2' }))).body);
    assert.strictEqual(cFail2.remainingAttempts, 1);
    const cFail3Res = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'Wrong#3' }));
    assert.strictEqual(cFail3Res.statusCode, 429);
    const cFail3 = JSON.parse(cFail3Res.body);
    assert.strictEqual(cFail3.code, 'LOCKED_OUT');
    assert.strictEqual(cFail3.maxAttempts, 3);
    assert.ok(cFail3.remainingSeconds >= 85 && cFail3.remainingSeconds <= 90, `Expected ~90s lockout, got ${cFail3.remainingSeconds}`);
  });

  await test('9. Rotating user password bumps token_version and revoke_all_sessions invalidates active cookies', async () => {
    // Unlock cashier_sokha and sign in to obtain an active cookie
    await authUsers.handler(makeEvent('POST', { action: 'unlock', username: 'cashier_sokha' }, { cookie: superAdminCookie }));
    const loginRes = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'CashierStrong#2026' }));
    assert.strictEqual(loginRes.statusCode, 200);
    const oldCashierCookie = extractCookiePair(loginRes.headers['Set-Cookie']);

    // Verify old cookie works before rotation
    const beforeRot = JSON.parse((await authStatus.handler(makeEvent('GET', null, { cookie: oldCashierCookie }))).body);
    assert.strictEqual(beforeRot.authenticated, true);

    // Super Admin rotates cashier_sokha password -> old cookie must immediately fail
    const listBody = JSON.parse((await authUsers.handler(makeEvent('GET', null, { cookie: superAdminCookie }))).body);
    const cashierObj = listBody.users.find(u => u.username === 'cashier_sokha');
    const rotRes = await authUsers.handler(makeEvent('POST', {
      id: cashierObj.id,
      name: cashierObj.name,
      role: cashierObj.role,
      password: 'CashierRotated#2027'
    }, { cookie: superAdminCookie }));
    assert.strictEqual(rotRes.statusCode, 200);

    const afterRot = JSON.parse((await authStatus.handler(makeEvent('GET', null, { cookie: oldCashierCookie }))).body);
    assert.strictEqual(afterRot.authenticated, false, 'Old session cookie must be invalidated when password is rotated');

    // Emergency revoke_all_sessions invalidates even Super Admin active session
    const revAll = await authUsers.handler(makeEvent('POST', { action: 'revoke_all_sessions' }, { cookie: superAdminCookie }));
    assert.strictEqual(revAll.statusCode, 200);
    const saAfterRev = JSON.parse((await authStatus.handler(makeEvent('GET', null, { cookie: superAdminCookie }))).body);
    assert.strictEqual(saAfterRev.authenticated, false, 'revoke_all_sessions must invalidate all prior cookies');
  });

  await test('10. Server-side OTP Password Reset via Google Apps Script Mail (/api/auth/reset): request, verify, complete & revoke old sessions', async () => {
    // Clear owner_pos lockout from Test 4 so we can sign in cleanly for setup
    const authCore = require(path.join(ROOT, 'netlify/functions/_lib/auth-core.js'));
    await authCore.clearFailures('login:owner_pos');
    const saLogin = await authLogin.handler(makeEvent('POST', { username: 'owner_pos', password: 'OwnerStrong#2026' }));
    assert.strictEqual(saLogin.statusCode, 200);
    const freshSaCookie = extractCookiePair(saLogin.headers['Set-Cookie']);

    const listBody = JSON.parse((await authUsers.handler(makeEvent('GET', null, { cookie: freshSaCookie }))).body);
    const cashierObj = listBody.users.find(u => u.username === 'cashier_sokha');
    const setEmail = await authUsers.handler(makeEvent('POST', {
      id: cashierObj.id,
      name: cashierObj.name,
      role: cashierObj.role,
      email: 'cashier.sokha@example.com'
    }, { cookie: freshSaCookie }));
    assert.strictEqual(setEmail.statusCode, 200);

    // Without GAS or Telegram env vars -> returns 503 cleanly
    delete process.env.GOOGLE_APPS_SCRIPT_URL;
    delete process.env.GOOGLE_APPS_SCRIPT_TOKEN;
    const unconf = await authReset.handler(makeEvent('POST', { step: 'request', identifier: 'cashier_sokha' }));
    assert.strictEqual(unconf.statusCode, 503);

    // Configure Google Apps Script URL + token and intercept outgoing GAS email payload
    process.env.GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/demo-reset/exec';
    process.env.GOOGLE_APPS_SCRIPT_TOKEN = 'A'.repeat(40);
    let capturedOtp = '';
    let capturedEmail = '';
    authReset.__setTestDispatcher((channel, payload) => {
      if (channel === 'gas_email') {
        capturedEmail = payload.toEmail;
        const m = String(payload.text || '').match(/:\s*(\d{6})/);
        if (m) capturedOtp = m[1];
        return { attempted: true, ok: true, channel: 'google_apps_script_mail' };
      }
      return { attempted: false, ok: false };
    });

    try {
      // 1. Request OTP -> dispatched via Google Apps Script Mail, OTP never leaked in response
      const reqRes = await authReset.handler(makeEvent('POST', { step: 'request', identifier: 'cashier_sokha' }));
      assert.strictEqual(reqRes.statusCode, 200);
      const reqBody = JSON.parse(reqRes.body);
      assert.strictEqual(reqBody.ok, true);
      assert.strictEqual(capturedEmail, 'cashier.sokha@example.com');
      assert.strictEqual(capturedOtp.length, 6);
      assert.ok(!reqRes.body.includes(capturedOtp), 'Plaintext OTP must never be returned in HTTP response');
      assert.ok(reqBody.channels.includes('google_sheets_email'));

      // 2. Wrong OTP fails with 401 and decrements attemptsLeft
      const badOtp = capturedOtp === '000000' ? '111111' : '000000';
      const badVer = await authReset.handler(makeEvent('POST', { step: 'verify', identifier: 'cashier_sokha', otp: badOtp }));
      assert.strictEqual(badVer.statusCode, 401);
      assert.strictEqual(JSON.parse(badVer.body).attemptsLeft, 4);

      // 3. Correct OTP succeeds and returns single-use verificationToken
      const okVer = await authReset.handler(makeEvent('POST', { step: 'verify', identifier: 'cashier_sokha', otp: capturedOtp }));
      assert.strictEqual(okVer.statusCode, 200);
      const vTok = JSON.parse(okVer.body).verificationToken;
      assert.ok(vTok && vTok.startsWith('vtok_'));

      // 4. Reusing consumed OTP must fail
      const reuseOtp = await authReset.handler(makeEvent('POST', { step: 'verify', identifier: 'cashier_sokha', otp: capturedOtp }));
      assert.strictEqual(reuseOtp.statusCode, 401);

      // 5. Complete reset with weak password fails (400)
      const weakDone = await authReset.handler(makeEvent('POST', { step: 'complete', identifier: 'cashier_sokha', verificationToken: vTok, newPassword: '1234' }));
      assert.strictEqual(weakDone.statusCode, 400);

      // 6. Complete reset with strong password updates scrypt hash on server
      const okDone = await authReset.handler(makeEvent('POST', { step: 'complete', identifier: 'cashier_sokha', verificationToken: vTok, newPassword: 'CashierReset#2028' }));
      assert.strictEqual(okDone.statusCode, 200);

      // 7. Old password fails, new password succeeds!
      const oldPwLogin = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'CashierRotated#2027' }));
      assert.strictEqual(oldPwLogin.statusCode, 401);
      const newPwLogin = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'CashierReset#2028' }));
      assert.strictEqual(newPwLogin.statusCode, 200);
    } finally {
      authReset.__setTestDispatcher(null);
      delete process.env.GOOGLE_APPS_SCRIPT_URL;
      delete process.env.GOOGLE_APPS_SCRIPT_TOKEN;
    }
  });

  await test('11. Server-side OTP Password Reset via Telegram ONLY (/api/auth/reset, no email & no Google Apps Script)', async () => {
    delete process.env.GOOGLE_APPS_SCRIPT_URL;
    delete process.env.GOOGLE_APPS_SCRIPT_TOKEN;
    process.env.TELEGRAM_BOT_TOKEN = '123456:TEST_TELEGRAM_BOT_TOKEN_PLACEHOLDER';
    process.env.TELEGRAM_CHAT_ID = '-1001234567890';

    let tgCapturedText = '';
    let tgOtp = '';
    authReset.__setTestDispatcher((channel, payload) => {
      if (channel === 'telegram') {
        tgCapturedText = String(payload.text || '');
        const m = tgCapturedText.match(/<code>(\d{6})<\/code>/);
        if (m) tgOtp = m[1];
        return { attempted: true, ok: true, channel: 'telegram' };
      }
      return { attempted: false, ok: false };
    });

    try {
      // owner_pos has no recovery email required — Telegram-only OTP must still succeed!
      const reqRes = await authReset.handler(makeEvent('POST', { step: 'request', identifier: 'owner_pos' }));
      assert.strictEqual(reqRes.statusCode, 200);
      const reqBody = JSON.parse(reqRes.body);
      assert.strictEqual(reqBody.ok, true);
      assert.deepStrictEqual(reqBody.channels, ['telegram']);
      assert.strictEqual(tgOtp.length, 6, 'Telegram message must contain 6-digit OTP inside <code> tags');
      assert.ok(tgCapturedText.includes('/#input-otp'), 'Telegram message should include direct #input-otp link');
      assert.ok(!tgCapturedText.includes(`code=${tgOtp}`), 'OTP must never be placed in URL query string');
      assert.ok(!reqRes.body.includes(tgOtp), 'Plaintext OTP must never be returned in HTTP response');

      // Verify OTP from Telegram
      const verRes = await authReset.handler(makeEvent('POST', { step: 'verify', identifier: 'owner_pos', otp: tgOtp }));
      assert.strictEqual(verRes.statusCode, 200);
      const vTok = JSON.parse(verRes.body).verificationToken;
      assert.ok(vTok && vTok.startsWith('vtok_'));

      // Complete password reset using Telegram-verified token
      const doneRes = await authReset.handler(makeEvent('POST', {
        step: 'complete',
        identifier: 'owner_pos',
        verificationToken: vTok,
        newPassword: 'OwnerTelegramReset#2029'
      }));
      assert.strictEqual(doneRes.statusCode, 200);

      // Old password fails, new password succeeds
      const oldLogin = await authLogin.handler(makeEvent('POST', { username: 'owner_pos', password: 'OwnerStrong#2026' }));
      assert.strictEqual(oldLogin.statusCode, 401);
      const newLogin = await authLogin.handler(makeEvent('POST', { username: 'owner_pos', password: 'OwnerTelegramReset#2029' }));
      assert.strictEqual(newLogin.statusCode, 200);
    } finally {
      authReset.__setTestDispatcher(null);
      delete process.env.TELEGRAM_BOT_TOKEN;
      delete process.env.TELEGRAM_CHAT_ID;
    }
  });

  await test('12. Email login + Owner Super Admin Recovery via POS_RECOVERY_CODE resets username/password & clears lockouts', async () => {
    // 1. Login using recovery email address works cleanly
    const emailLogin = await authLogin.handler(makeEvent('POST', {
      username: 'cashier.sokha@example.com',
      password: 'CashierReset#2028'
    }));
    assert.strictEqual(emailLogin.statusCode, 200, 'Login by recovery email must succeed');

    // 2. Without POS_RECOVERY_CODE, recovery mode is disabled (403) and status.recoveryReady === false
    delete process.env.POS_RECOVERY_CODE;
    const stOff = JSON.parse((await authStatus.handler(makeEvent('GET'))).body);
    assert.strictEqual(stOff.recoveryReady, false);
    const disabledRes = await authSetup.handler(makeEvent('POST', {
      mode: 'recover',
      recoveryCode: 'ANY-CODE-123456',
      username: 'superadmin',
      password: 'NewOwnerStrong#2030'
    }));
    assert.strictEqual(disabledRes.statusCode, 403);

    // 3. Configure POS_RECOVERY_CODE -> status.recoveryReady === true
    process.env.POS_RECOVERY_CODE = 'REC-TEST-OWNER-CODE-2026';
    try {
      const stOn = JSON.parse((await authStatus.handler(makeEvent('GET'))).body);
      assert.strictEqual(stOn.recoveryReady, true);

      // Wrong recovery code -> 403
      const badCode = await authSetup.handler(makeEvent('POST', {
        mode: 'recover',
        recoveryCode: 'WRONG-CODE-999999',
        username: 'superadmin',
        password: 'NewOwnerStrong#2030'
      }));
      assert.strictEqual(badCode.statusCode, 403);

      // Weak password -> 400
      const weakPw = await authSetup.handler(makeEvent('POST', {
        mode: 'recover',
        recoveryCode: 'REC-TEST-OWNER-CODE-2026',
        username: 'superadmin',
        password: '1234'
      }));
      assert.strictEqual(weakPw.statusCode, 400);

      // Lock out old owner_pos first, then recover into username "superadmin"
      for (let i = 0; i < 5; i++) {
        await authLogin.handler(makeEvent('POST', { username: 'owner_pos', password: 'BadPassword#999' }));
      }
      const lockedAttempt = await authLogin.handler(makeEvent('POST', { username: 'owner_pos', password: 'OwnerTelegramReset#2029' }));
      assert.strictEqual(lockedAttempt.statusCode, 429);

      const recOk = await authSetup.handler(makeEvent('POST', {
        mode: 'recover',
        recoveryCode: 'REC-TEST-OWNER-CODE-2026',
        username: 'superadmin',
        name: 'Shop Owner',
        email: 'owner@cambodiaprint.kh',
        password: 'SuperAdminRecovered#2030'
      }));
      assert.strictEqual(recOk.statusCode, 200);
      const recBody = JSON.parse(recOk.body);
      assert.strictEqual(recBody.ok, true);
      assert.strictEqual(recBody.user.username, 'superadmin');
      assert.strictEqual(recBody.user.role, 'SUPER_ADMIN');
      const recCookie = extractCookiePair(recOk.headers['Set-Cookie']);
      assert.ok(recCookie.startsWith('pos_session='), 'Recovery must issue signed HttpOnly session cookie');

      // Verify recovered cookie authenticates immediately
      const stAfter = JSON.parse((await authStatus.handler(makeEvent('GET', null, { cookie: recCookie }))).body);
      assert.strictEqual(stAfter.authenticated, true);
      assert.strictEqual(stAfter.user.username, 'superadmin');

      // Verify fresh login as "superadmin" with new password works immediately (unlocked)
      const freshLogin = await authLogin.handler(makeEvent('POST', {
        username: 'superadmin',
        password: 'SuperAdminRecovered#2030'
      }));
      assert.strictEqual(freshLogin.statusCode, 200);
    } finally {
      delete process.env.POS_RECOVERY_CODE;
    }
  });

  await test('13. Staff Self-Registration (/api/auth/register): blocks login until Super Admin approves on Dashboard & clamps role', async () => {
    // Sign in as Super Admin (recovered in Test 12) and Cashier
    const saLogin = await authLogin.handler(makeEvent('POST', { username: 'superadmin', password: 'SuperAdminRecovered#2030' }));
    assert.strictEqual(saLogin.statusCode, 200);
    const saCookie = extractCookiePair(saLogin.headers['Set-Cookie']);

    const cLogin = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'CashierReset#2028' }));
    assert.strictEqual(cLogin.statusCode, 200);
    const cCookie = extractCookiePair(cLogin.headers['Set-Cookie']);

    // 1. New user registers — even if they send requested_role: 'SUPER_ADMIN', server clamps to 'CASHIER'
    const regRes = await authRegister.handler(makeEvent('POST', {
      name: 'Vanna Print',
      username: 'vanna_staff',
      email: 'vanna.staff@gmail.com',
      password: 'VannaStrong#2026',
      requested_role: 'SUPER_ADMIN'
    }));
    assert.strictEqual(regRes.statusCode, 201);
    const regBody = JSON.parse(regRes.body);
    assert.strictEqual(regBody.ok, true);
    assert.strictEqual(regBody.registration.status, 'PENDING');
    assert.strictEqual(regBody.registration.requested_role, 'CASHIER', 'Self-registration must never allow SUPER_ADMIN');
    assert.ok(!regRes.body.includes('scrypt$'), 'Password hash must never be returned');

    // 2. Pending user CANNOT log in yet (403 ACCOUNT_PENDING_APPROVAL)
    const pendingLogin = await authLogin.handler(makeEvent('POST', { username: 'vanna_staff', password: 'VannaStrong#2026' }));
    assert.strictEqual(pendingLogin.statusCode, 403);
    assert.strictEqual(JSON.parse(pendingLogin.body).code, 'ACCOUNT_PENDING_APPROVAL');

    // 3. Cashier CANNOT approve registrations (403)
    const cashierApprove = await authUsers.handler(makeEvent('POST', {
      action: 'approve_registration',
      registrationId: regBody.registration.id,
      role: 'CASHIER'
    }, { cookie: cCookie }));
    assert.strictEqual(cashierApprove.statusCode, 403);

    // 4. Super Admin sees pendingRegistrations in GET /api/auth/users (without hashes) & approves as MANAGER
    const listRes = await authUsers.handler(makeEvent('GET', null, { cookie: saCookie }));
    assert.strictEqual(listRes.statusCode, 200);
    const listBody = JSON.parse(listRes.body);
    assert.ok(Array.isArray(listBody.pendingRegistrations));
    assert.ok(listBody.pendingRegistrations.some(r => r.id === regBody.registration.id && r.status === 'PENDING'));
    assert.ok(!listRes.body.includes('scrypt$'), 'GET /api/auth/users must never expose password hashes');

    const approveRes = await authUsers.handler(makeEvent('POST', {
      action: 'approve_registration',
      registrationId: regBody.registration.id,
      role: 'MANAGER'
    }, { cookie: saCookie }));
    assert.strictEqual(approveRes.statusCode, 200);
    assert.strictEqual(JSON.parse(approveRes.body).user.role, 'MANAGER');

    // 5. Approved user can now log in immediately!
    const okLogin = await authLogin.handler(makeEvent('POST', { username: 'vanna_staff', password: 'VannaStrong#2026' }));
    assert.strictEqual(okLogin.statusCode, 200);

    // 6. Second applicant rejected by Super Admin -> blocked with 403 ACCOUNT_REJECTED
    const reg2 = JSON.parse((await authRegister.handler(makeEvent('POST', {
      name: 'Rejected Applicant',
      username: 'rejected_user',
      email: 'rejected@gmail.com',
      password: 'RejectedPass#2026'
    }))).body);
    const rejRes = await authUsers.handler(makeEvent('POST', {
      action: 'reject_registration',
      registrationId: reg2.registration.id,
      reason: 'Unknown applicant'
    }, { cookie: saCookie }));
    assert.strictEqual(rejRes.statusCode, 200);
    const rejLogin = await authLogin.handler(makeEvent('POST', { username: 'rejected_user', password: 'RejectedPass#2026' }));
    assert.strictEqual(rejLogin.statusCode, 403);
    assert.strictEqual(JSON.parse(rejLogin.body).code, 'ACCOUNT_REJECTED');
  });

  await test('14. Direct Google Mail OAuth (/api/auth/google): CSRF state, pending approval on Dashboard & direct sign-in after approval', async () => {
    process.env.GOOGLE_CLIENT_ID = 'test-google-client-id.apps.googleusercontent.com';
    process.env.GOOGLE_CLIENT_SECRET = 'test-google-client-secret-placeholder';
    const saLogin = await authLogin.handler(makeEvent('POST', { username: 'superadmin', password: 'SuperAdminRecovered#2030' }));
    const saCookie = extractCookiePair(saLogin.headers['Set-Cookie']);

    authGoogle.__setGoogleOAuthTestHook(async () => ({
      sub: 'google-sub-100200300',
      email: 'dara.google@gmail.com',
      email_verified: true,
      name: 'Dara Google'
    }));

    try {
      // 1. /api/auth/status reports googleOAuthReady === true
      const st = JSON.parse((await authStatus.handler(makeEvent('GET'))).body);
      assert.strictEqual(st.googleOAuthReady, true);

      // 2. Start Google OAuth -> 302 redirect to Google with signed HttpOnly state cookie
      const startRes = await authGoogle.handler(makeEvent('GET', null, { queryStringParameters: { action: 'start' } }));
      assert.strictEqual(startRes.statusCode, 302);
      assert.ok(startRes.headers.Location.startsWith('https://accounts.google.com/o/oauth2/v2/auth?'));
      const stateCookie = extractCookiePair(startRes.headers['Set-Cookie']);
      const stateParam = new URL(startRes.headers.Location).searchParams.get('state');
      assert.ok(stateCookie.startsWith('pos_google_state='));

      // 3. Callback with tampered state -> rejected (CSRF protection)
      const badState = await authGoogle.handler(makeEvent('GET', null, {
        cookie: stateCookie,
        queryStringParameters: { code: 'demo-code', state: 'forged.9999999999.deadbeef' }
      }));
      assert.strictEqual(badState.statusCode, 302);
      assert.ok(badState.headers.Location.includes('google_auth=invalid_state'));

      // 4. First-time Google user callback -> creates PENDING registration (NO session cookie issued!)
      const firstCb = await authGoogle.handler(makeEvent('GET', null, {
        cookie: stateCookie,
        queryStringParameters: { code: 'demo-code', state: stateParam }
      }));
      assert.strictEqual(firstCb.statusCode, 302);
      assert.ok(firstCb.headers.Location.includes('google_auth=submitted'), `Expected submitted, got ${firstCb.headers.Location}`);
      assert.ok(!JSON.stringify(firstCb.headers).includes('pos_session='), 'Pending Google user must NOT receive a session cookie');

      // 5. Repeat Google login before Super Admin approval -> still pending, NO session cookie
      const repeatCb = await authGoogle.handler(makeEvent('GET', null, {
        cookie: stateCookie,
        queryStringParameters: { code: 'demo-code', state: stateParam }
      }));
      assert.strictEqual(repeatCb.statusCode, 302);
      assert.ok(repeatCb.headers.Location.includes('google_auth=pending'));

      // 6. Super Admin sees Google registration on Dashboard list & approves it
      const listBody = JSON.parse((await authUsers.handler(makeEvent('GET', null, { cookie: saCookie }))).body);
      const gReg = listBody.pendingRegistrations.find(r => r.email === 'dara.google@gmail.com' && r.auth_provider === 'google');
      assert.ok(gReg, 'Google registration must appear in pendingRegistrations');

      const appRes = await authUsers.handler(makeEvent('POST', {
        action: 'approve_registration',
        registrationId: gReg.id,
        role: 'CASHIER'
      }, { cookie: saCookie }));
      assert.strictEqual(appRes.statusCode, 200);

      // 7. After Super Admin approval -> Google callback signs user directly into POS with HttpOnly session cookie!
      const approvedCb = await authGoogle.handler(makeEvent('GET', null, {
        cookie: stateCookie,
        queryStringParameters: { code: 'demo-code', state: stateParam }
      }));
      assert.strictEqual(approvedCb.statusCode, 302);
      assert.ok(approvedCb.headers.Location.includes('google_auth=signed_in'));
      const setCookies = (approvedCb.multiValueHeaders && approvedCb.multiValueHeaders['Set-Cookie']) || [approvedCb.headers['Set-Cookie']];
      const posSessCookie = setCookies.find(c => c && c.startsWith('pos_session='));
      assert.ok(posSessCookie, 'Approved Google user must receive pos_session cookie');

      const afterSt = JSON.parse((await authStatus.handler(makeEvent('GET', null, { cookie: extractCookiePair(posSessCookie) }))).body);
      assert.strictEqual(afterSt.authenticated, true);
      assert.strictEqual(afterSt.user.email, 'dara.google@gmail.com');
      assert.strictEqual(afterSt.user.role, 'CASHIER');
    } finally {
      authGoogle.__setGoogleOAuthTestHook(null);
      delete process.env.GOOGLE_CLIENT_ID;
      delete process.env.GOOGLE_CLIENT_SECRET;
    }
  });

  await test('15. Staff 4–6 digit PIN policy: allows non-weak 4-digit PIN for Cashier/Staff, blocks weak PINs & enforces 8+ chars for Admin/Super Admin', async () => {
    const saLogin = await authLogin.handler(makeEvent('POST', { username: 'superadmin', password: 'SuperAdminRecovered#2030' }));
    assert.strictEqual(saLogin.statusCode, 200);
    const saCookie = extractCookiePair(saLogin.headers['Set-Cookie']);

    // 1. Weak 4-digit PIN (1234 or sequential 2345) rejected even for Cashier
    const weakPinRes = await authUsers.handler(makeEvent('POST', {
      username: 'pin_cashier',
      name: 'Pin Cashier',
      role: 'CASHIER',
      password: '1234'
    }, { cookie: saCookie }));
    assert.strictEqual(weakPinRes.statusCode, 400);

    const seqPinRes = await authUsers.handler(makeEvent('POST', {
      username: 'pin_cashier',
      name: 'Pin Cashier',
      role: 'CASHIER',
      password: '2345'
    }, { cookie: saCookie }));
    assert.strictEqual(seqPinRes.statusCode, 400);

    // 2. Non-weak 4-digit PIN (4829) accepted for CASHIER and works on /api/auth/login
    const okPinRes = await authUsers.handler(makeEvent('POST', {
      username: 'pin_cashier',
      name: 'Pin Cashier',
      role: 'CASHIER',
      password: '4829'
    }, { cookie: saCookie }));
    assert.strictEqual(okPinRes.statusCode, 201);

    const pinLogin = await authLogin.handler(makeEvent('POST', {
      username: 'pin_cashier',
      password: '4829'
    }));
    assert.strictEqual(pinLogin.statusCode, 200);

    // 3. Updating existing approved Google user to also have a 4-digit quick PIN (7391) works!
    const allUsers = JSON.parse((await authUsers.handler(makeEvent('GET', null, { cookie: saCookie }))).body).users;
    const googleUser = allUsers.find(u => u.email === 'dara.google@gmail.com');
    assert.ok(googleUser, 'Approved Google user must appear in GET /api/auth/users');
    const setPinOnGoogle = await authUsers.handler(makeEvent('POST', {
      id: googleUser.id,
      name: googleUser.name,
      role: 'CASHIER',
      password: '7391'
    }, { cookie: saCookie }));
    assert.strictEqual(setPinOnGoogle.statusCode, 200);
    const googlePinLogin = await authLogin.handler(makeEvent('POST', { username: googleUser.username, password: '7391' }));
    assert.strictEqual(googlePinLogin.statusCode, 200);

    // 4. ADMIN role still strictly rejects 4-digit PIN (must be 8+ chars)
    const adminShortPin = await authUsers.handler(makeEvent('POST', {
      username: 'shop_admin',
      name: 'Shop Admin',
      role: 'ADMIN',
      password: '4829'
    }, { cookie: saCookie }));
    assert.strictEqual(adminShortPin.statusCode, 400);
  });

  await test('16. Email OTP Password Reset channel (Resend API + Apps Script HTML Mail + strict EMAIL_NOT_CONFIGURED check)', async () => {
    delete process.env.GOOGLE_APPS_SCRIPT_URL;
    delete process.env.GOOGLE_APPS_SCRIPT_TOKEN;
    delete process.env.RESEND_API_KEY;
    delete process.env.BREVO_API_KEY;
    process.env.TELEGRAM_BOT_TOKEN = '123456:TEST_TOKEN_ONLY';
    process.env.TELEGRAM_CHAT_ID = '-1001234567890';

    try {
      // 1. Even when Telegram is set, requesting channel="email" without an email provider returns 503 EMAIL_NOT_CONFIGURED
      const noEmailProv = await authReset.handler(makeEvent('POST', {
        step: 'request',
        identifier: 'cashier_sokha',
        channel: 'email'
      }));
      assert.strictEqual(noEmailProv.statusCode, 503);
      assert.strictEqual(JSON.parse(noEmailProv.body).code, 'EMAIL_NOT_CONFIGURED');

      // 2. Configure RESEND_API_KEY -> status.emailOtpReady === true & Email OTP succeeds with HTML + 6-digit OTP
      process.env.RESEND_API_KEY = 're_test_placeholder_key';
      const stEmail = JSON.parse((await authStatus.handler(makeEvent('GET'))).body);
      assert.strictEqual(stEmail.emailOtpReady, true);

      let sentHtml = '';
      let sentOtp = '';
      let sentTo = '';
      authReset.__setTestDispatcher((channel, payload) => {
        if (channel === 'resend_email') {
          sentTo = payload.toEmail;
          sentHtml = String(payload.html || '');
          const m = String(payload.text || '').match(/:\s*(\d{6})/);
          if (m) sentOtp = m[1];
          return { attempted: true, ok: true, channel: 'email' };
        }
        return { attempted: false, ok: false };
      });

      const reqEmail = await authReset.handler(makeEvent('POST', {
        step: 'request',
        identifier: 'cashier_sokha',
        channel: 'email'
      }));
      assert.strictEqual(reqEmail.statusCode, 200);
      const reqEmailBody = JSON.parse(reqEmail.body);
      assert.deepStrictEqual(reqEmailBody.channels, ['email']);
      assert.strictEqual(sentTo, 'cashier.sokha@example.com');
      assert.strictEqual(sentOtp.length, 6);
      assert.ok(sentHtml.includes(sentOtp) && sentHtml.includes('Cambodia Print'), 'HTML OTP email must include formatted 6-digit code');
      assert.ok(!reqEmail.body.includes(sentOtp), 'Plaintext OTP must never leak in HTTP response');

      // Complete full verify -> complete flow using Email OTP
      const ver = JSON.parse((await authReset.handler(makeEvent('POST', { step: 'verify', identifier: 'cashier_sokha', otp: sentOtp }))).body);
      assert.strictEqual(ver.ok, true);
      const comp = await authReset.handler(makeEvent('POST', {
        step: 'complete',
        identifier: 'cashier_sokha',
        verificationToken: ver.verificationToken,
        newPassword: 'CashierEmailOtp#2031'
      }));
      assert.strictEqual(comp.statusCode, 200);
      const loginOk = await authLogin.handler(makeEvent('POST', { username: 'cashier_sokha', password: 'CashierEmailOtp#2031' }));
      assert.strictEqual(loginOk.statusCode, 200);
    } finally {
      authReset.__setTestDispatcher(null);
      delete process.env.RESEND_API_KEY;
      delete process.env.TELEGRAM_BOT_TOKEN;
      delete process.env.TELEGRAM_CHAT_ID;
    }
  });

  // Clean up temporary test store & restore env
  try { if (fs.existsSync(TMP_STORE)) fs.unlinkSync(TMP_STORE); } catch (_) {}
  Object.assign(process.env, ORIG_ENV);

  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;
  console.log(`\n=============================================================`);
  console.log(`  SERVER-AUTH SECURITY SUITE: ${passed}/${results.length} PASSED (${failed} FAILED)`);
  console.log(`=============================================================\n`);
  if (failed > 0) process.exit(1);
  process.exit(0);
}

run().catch(err => {
  try { if (fs.existsSync(TMP_STORE)) fs.unlinkSync(TMP_STORE); } catch (_) {}
  console.error(err);
  process.exit(1);
});
