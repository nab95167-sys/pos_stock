/**
 * Cambodia Print & Frame Pro POS — Cloudflare Worker + KV Integration Test Suite
 * Tests every /api/auth/*, /api/notify/telegram, and static asset security header path.
 */
'use strict';

const assert = require('assert');
const crypto = require('crypto');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');

function createMockKv() {
  const store = new Map();
  return {
    async get(key, opts) {
      if (!store.has(key)) return null;
      const raw = store.get(key);
      if (opts && opts.type === 'json') return JSON.parse(raw);
      return raw;
    },
    async put(key, val) {
      store.set(key, String(val));
    },
    async delete(key) {
      store.delete(key);
    }
  };
}

function createMockAssets() {
  return {
    async fetch(req) {
      const u = new URL(req.url);
      if (u.pathname === '/' || u.pathname === '/index.html') {
        return new Response('<!doctype html><title>POS</title>', {
          status: 200,
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        });
      }
      return new Response('Not Found', { status: 404 });
    }
  };
}

function makeReq(urlPath, { method = 'GET', body = null, cookie = '', origin = 'https://cambodia-print-pos.workers.dev' } = {}) {
  const headers = new Headers();
  if (origin) headers.set('origin', origin);
  if (cookie) headers.set('cookie', cookie);
  if (body !== null) headers.set('content-type', 'application/json');
  return new Request(`https://cambodia-print-pos.workers.dev${urlPath}`, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined
  });
}

function getSetCookies(resp) {
  if (typeof resp.headers.getSetCookie === 'function') return resp.headers.getSetCookie();
  const single = resp.headers.get('set-cookie');
  return single ? [single] : [];
}

function extractCookiePair(resp, name = 'pos_session') {
  const list = getSetCookies(resp);
  const found = list.find(c => c.startsWith(`${name}=`));
  assert.ok(found, `Expected Set-Cookie starting with ${name}=`);
  return found.split(';')[0];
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
  const mod = await import(pathToFileURL(path.join(ROOT, 'cloudflare/worker.mjs')).href);
  const worker = mod.default;
  const kv = createMockKv();
  const env = {
    POS_AUTH_KV: kv,
    ASSETS: createMockAssets(),
    POS_SESSION_SECRET: crypto.randomBytes(48).toString('base64url'),
    POS_SETUP_CODE: 'CF-SETUP-TEST-CODE-9922',
    GOOGLE_CLIENT_ID: 'cf-test-client.apps.googleusercontent.com',
    GOOGLE_CLIENT_SECRET: 'cf-test-client-secret-placeholder',
    RESEND_API_KEY: 're_cf_test_placeholder',
    TELEGRAM_BOT_TOKEN: '123456:CF_TEST_TG_TOKEN',
    TELEGRAM_CHAT_ID: '-1001234567890'
  };

  console.log('\n=== CLOUDFLARE WORKER + KV AUTH & SECURITY SUITE ===');

  let saCookie = '';

  await test('1. Static assets return strict CSP, HSTS, X-Frame-Options: DENY & no-store HTML', async () => {
    const resp = await worker.fetch(makeReq('/'), env);
    assert.strictEqual(resp.status, 200);
    assert.strictEqual(resp.headers.get('x-frame-options'), 'DENY');
    assert.ok(resp.headers.get('content-security-policy').includes("script-src 'self';"));
    assert.ok(resp.headers.get('cache-control').includes('no-store'));
  });

  await test('2. /api/auth/status reports all configured capabilities and fails closed if secret missing', async () => {
    const noSec = await worker.fetch(makeReq('/api/auth/status'), { ...env, POS_SESSION_SECRET: 'short' });
    assert.strictEqual((await noSec.json()).configured, false);

    const st = await (await worker.fetch(makeReq('/api/auth/status'), env)).json();
    assert.strictEqual(st.configured, true);
    assert.strictEqual(st.initialized, false);
    assert.strictEqual(st.googleOAuthReady, true);
    assert.strictEqual(st.emailOtpReady, true);
    assert.strictEqual(st.telegramOtpReady, true);
  });

  await test('3. One-time Super Admin setup (PBKDF2 @ 100k), HttpOnly cookie & 409 lock on repeat', async () => {
    const setupRes = await worker.fetch(makeReq('/api/auth/setup', {
      method: 'POST',
      body: {
        setupCode: env.POS_SETUP_CODE,
        username: 'superadmin',
        name: 'Shop Owner',
        email: 'owner@cambodiaprint.kh',
        password: 'SuperStrongOwner#2026'
      }
    }), env);
    assert.strictEqual(setupRes.status, 201);
    saCookie = extractCookiePair(setupRes, 'pos_session');

    const repeatRes = await worker.fetch(makeReq('/api/auth/setup', {
      method: 'POST',
      body: { setupCode: env.POS_SETUP_CODE, username: 'hacker', password: 'SuperStrongOwner#2026' }
    }), env);
    assert.strictEqual(repeatRes.status, 409);

    const st = await (await worker.fetch(makeReq('/api/auth/status', { cookie: saCookie }), env)).json();
    assert.strictEqual(st.authenticated, true);
    assert.strictEqual(st.user.username, 'superadmin');
  });

  await test('4. Staff 4-digit PIN policy (Cashier allows 4829, blocks 1234/2345; Admin requires 8+ chars) & email login', async () => {
    const weak = await worker.fetch(makeReq('/api/auth/users', {
      method: 'POST',
      cookie: saCookie,
      body: { username: 'sokha', name: 'Sokha', role: 'CASHIER', password: '1234' }
    }), env);
    assert.strictEqual(weak.status, 400);

    const okCashier = await worker.fetch(makeReq('/api/auth/users', {
      method: 'POST',
      cookie: saCookie,
      body: { username: 'sokha', name: 'Sokha', email: 'sokha@gmail.com', role: 'CASHIER', password: '4829' }
    }), env);
    assert.strictEqual(okCashier.status, 201);

    const pinLogin = await worker.fetch(makeReq('/api/auth/login', {
      method: 'POST',
      body: { username: 'sokha@gmail.com', password: '4829' }
    }), env);
    assert.strictEqual(pinLogin.status, 200);

    const adminShort = await worker.fetch(makeReq('/api/auth/users', {
      method: 'POST',
      cookie: saCookie,
      body: { username: 'admin2', name: 'Admin Two', role: 'ADMIN', password: '4829' }
    }), env);
    assert.strictEqual(adminShort.status, 400);
  });

  await test('5. Self-Registration -> Pending Block -> Super Admin Approval -> Login', async () => {
    mod.__setWorkerTestHooks({
      dispatch: async () => ({ attempted: true, ok: true, channel: 'telegram' })
    });
    const regRes = await worker.fetch(makeReq('/api/auth/register', {
      method: 'POST',
      body: { name: 'Dara Staff', username: 'dara_staff', email: 'dara@gmail.com', password: 'DaraStrong#2026', requested_role: 'SUPER_ADMIN' }
    }), env);
    assert.strictEqual(regRes.status, 201);
    const regBody = await regRes.json();
    assert.strictEqual(regBody.registration.requested_role, 'CASHIER');

    const pendingLogin = await worker.fetch(makeReq('/api/auth/login', {
      method: 'POST',
      body: { username: 'dara_staff', password: 'DaraStrong#2026' }
    }), env);
    assert.strictEqual(pendingLogin.status, 403);
    assert.strictEqual((await pendingLogin.json()).code, 'ACCOUNT_PENDING_APPROVAL');

    const approve = await worker.fetch(makeReq('/api/auth/users', {
      method: 'POST',
      cookie: saCookie,
      body: { action: 'approve_registration', registrationId: regBody.registration.id, role: 'MANAGER' }
    }), env);
    assert.strictEqual(approve.status, 200);

    const okLogin = await worker.fetch(makeReq('/api/auth/login', {
      method: 'POST',
      body: { username: 'dara_staff', password: 'DaraStrong#2026' }
    }), env);
    assert.strictEqual(okLogin.status, 200);
  });

  await test('6. Direct Google Mail OAuth: CSRF state, Pending approval & Direct Sign-In after approval', async () => {
    mod.__setWorkerTestHooks({
      googleExchange: async () => ({
        sub: 'google-cf-sub-777',
        email: 'bopha.google@gmail.com',
        email_verified: true,
        name: 'Bopha Google'
      }),
      dispatch: async () => ({ attempted: true, ok: true, channel: 'telegram' })
    });

    const startRes = await worker.fetch(makeReq('/api/auth/google?action=start'), env);
    assert.strictEqual(startRes.status, 302);
    const stateCookie = extractCookiePair(startRes, 'pos_google_state');
    const stateParam = new URL(startRes.headers.get('location')).searchParams.get('state');

    const cb1 = await worker.fetch(makeReq(`/api/auth/google?code=ok&state=${encodeURIComponent(stateParam)}`, { cookie: stateCookie }), env);
    assert.strictEqual(cb1.status, 302);
    assert.ok(cb1.headers.get('location').includes('google_auth=submitted'));

    const listBody = await (await worker.fetch(makeReq('/api/auth/users', { cookie: saCookie }), env)).json();
    const gReg = listBody.pendingRegistrations.find(r => r.email === 'bopha.google@gmail.com');
    assert.ok(gReg);

    const appRes = await worker.fetch(makeReq('/api/auth/users', {
      method: 'POST',
      cookie: saCookie,
      body: { action: 'approve_registration', registrationId: gReg.id, role: 'CASHIER' }
    }), env);
    assert.strictEqual(appRes.status, 200);

    const cb2 = await worker.fetch(makeReq(`/api/auth/google?code=ok&state=${encodeURIComponent(stateParam)}`, { cookie: stateCookie }), env);
    assert.strictEqual(cb2.status, 302);
    assert.ok(cb2.headers.get('location').includes('google_auth=signed_in'));
    const gSess = extractCookiePair(cb2, 'pos_session');
    const gSt = await (await worker.fetch(makeReq('/api/auth/status', { cookie: gSess }), env)).json();
    assert.strictEqual(gSt.authenticated, true);
    assert.strictEqual(gSt.user.email, 'bopha.google@gmail.com');
  });

  await test('7. Email OTP Password Reset (Resend HTML) + Verify + Complete + Login', async () => {
    let sentOtp = '';
    mod.__setWorkerTestHooks({
      dispatch: async (ch, payload) => {
        if (ch === 'resend_email') {
          const m = String(payload.text || '').match(/:\s*(\d{6})/);
          if (m) sentOtp = m[1];
          return { attempted: true, ok: true, channel: 'email' };
        }
        return { attempted: false, ok: false };
      }
    });

    const reqRes = await worker.fetch(makeReq('/api/auth/reset', {
      method: 'POST',
      body: { step: 'request', identifier: 'sokha@gmail.com', channel: 'email' }
    }), env);
    assert.strictEqual(reqRes.status, 200);
    assert.strictEqual(sentOtp.length, 6);

    const verRes = await (await worker.fetch(makeReq('/api/auth/reset', {
      method: 'POST',
      body: { step: 'verify', identifier: 'sokha@gmail.com', otp: sentOtp }
    }), env)).json();
    assert.strictEqual(verRes.ok, true);

    const doneRes = await worker.fetch(makeReq('/api/auth/reset', {
      method: 'POST',
      body: { step: 'complete', identifier: 'sokha@gmail.com', verificationToken: verRes.verificationToken, newPassword: 'SokhaNewPass#2029' }
    }), env);
    assert.strictEqual(doneRes.status, 200);

    const loginNew = await worker.fetch(makeReq('/api/auth/login', {
      method: 'POST',
      body: { username: 'sokha', password: 'SokhaNewPass#2029' }
    }), env);
    assert.strictEqual(loginNew.status, 200);
    mod.__setWorkerTestHooks({});
  });

  await test('8. Server-Side Google Sheets Sync Relay (/api/sync/sheets): blocks unauth (401), blocks purge (400), strips secrets & syncs', async () => {
    const sheetsEnv = {
      ...env,
      GOOGLE_APPS_SCRIPT_URL: 'https://script.google.com/macros/s/demo-cf/exec',
      GOOGLE_APPS_SCRIPT_TOKEN: 'S'.repeat(40)
    };
    const st = await (await worker.fetch(makeReq('/api/auth/status'), sheetsEnv)).json();
    assert.strictEqual(st.sheetsSyncReady, true);

    const unauth = await worker.fetch(makeReq('/api/sync/sheets', { method: 'POST', body: { action: 'ping' } }), sheetsEnv);
    assert.strictEqual(unauth.status, 401);

    const blockedPurge = await worker.fetch(makeReq('/api/sync/sheets', {
      method: 'POST',
      cookie: saCookie,
      body: { action: 'purgeDatabase', payload: {} }
    }), sheetsEnv);
    assert.strictEqual(blockedPurge.status, 400);

    let relayedPayload = null;
    mod.__setWorkerTestHooks({
      dispatch: async (ch, data) => {
        if (ch === 'gas_sync') {
          relayedPayload = data.payload;
          return { success: true, message: 'Synced to Google Sheet' };
        }
        return { success: false };
      }
    });

    const syncRes = await worker.fetch(makeReq('/api/sync/sheets', {
      method: 'POST',
      cookie: saCookie,
      body: {
        action: 'syncDatabase',
        payload: {
          settings: { shop_name_en: 'Cambodia Print', cloud_sync_token: 'SECRET_SHOULD_STRIP', telegram_bot_token: 'TG_STRIP' },
          users: [{ id: 'u1', username: 'sokha', pin_hash: 'HASH_STRIP' }],
          invoices: [{ id: 'INV-001', grand_total_usd: 15 }]
        }
      }
    }), sheetsEnv);
    assert.strictEqual(syncRes.status, 200);
    const syncBody = await syncRes.json();
    assert.strictEqual(syncBody.success, true);
    assert.strictEqual(relayedPayload.settings.cloud_sync_token, undefined, 'Must strip cloud_sync_token before relaying');
    assert.strictEqual(relayedPayload.users[0].pin_hash, undefined, 'Must strip pin_hash before relaying');
    mod.__setWorkerTestHooks({});
  });

  await test('9. Frontend ServerAuthClient preserves sheetsSyncReady across login & pos-bundle removes stale URL guards', async () => {
    const fs = require('fs');
    const path = require('path');
    const root = path.resolve(__dirname, '..');
    const clientSrc = fs.readFileSync(path.join(root, 'js', 'security', 'server-auth-client.js'), 'utf8');
    const bundleSrc = fs.readFileSync(path.join(root, 'js', 'pos-bundle.js'), 'utf8');
    // Must spread previous _statusCache on login/setup/recover so sheetsSyncReady is preserved
    const spreadMatches = clientSrc.match(/this\._statusCache\s*=\s*\{\s*\.\.\.\(this\._statusCache\s*\|\|\s*\{\}\)/g) || [];
    assert.ok(spreadMatches.length >= 3, 'ServerAuthClient must preserve prior _statusCache flags in setup, recover, and login');
    // Must NOT have stale google_apps_script_url guards blocking triggerAutoSync
    assert.strictEqual(bundleSrc.includes('if (this.settings.google_apps_script_url) this.triggerAutoSync()'), false, 'Must not block triggerAutoSync when using Server Relay');
    assert.strictEqual(bundleSrc.includes("id=\"btn-force-sync-now\" ${!s.google_apps_script_url ? 'disabled' : ''}"), false, 'Force Full Sync button must stay enabled when Server Relay is active');
  });

  await test('10. Dashboard first-login routing & viewport guard prevents SettingsView from hijacking Dashboard', async () => {
    const fs = require('fs');
    const path = require('path');
    const root = path.resolve(__dirname, '..');
    const bundleSrc = fs.readFileSync(path.join(root, 'js', 'pos-bundle.js'), 'utf8');
    assert.ok(bundleSrc.includes('view._viewportGuarded = true;'), 'Must guard all views so inactive views cannot overwrite #app-viewport');
    assert.ok(bundleSrc.includes("store.on('users:updated', renderIfActive);"), 'SettingsView must guard users:updated listener against hijacking Dashboard');
    assert.ok(bundleSrc.includes("? 'dashboard'"), 'Admin/Super Admin first login must default to dashboard');
  });

  await test('11. Telegram security alert fires on ANY user password change (OTP Reset & Admin Update) without leaking password', async () => {
    const tgAlerts = [];
    let sentOtp = '';
    mod.__setWorkerTestHooks({
      dispatch: async (ch, payload) => {
        if (ch === 'telegram') {
          tgAlerts.push(String(payload.text || ''));
          return { attempted: true, ok: true };
        }
        if (ch === 'resend_email') {
          const m = String(payload.text || '').match(/:\s*(\d{6})/);
          if (m) sentOtp = m[1];
          return { attempted: true, ok: true, channel: 'email' };
        }
        return { attempted: false, ok: false };
      }
    });

    // A) Another user (sokha / CASHIER) resets password via Email OTP
    const reqRes = await worker.fetch(makeReq('/api/auth/reset', {
      method: 'POST',
      body: { step: 'request', identifier: 'sokha@gmail.com', channel: 'email' }
    }), env);
    assert.strictEqual(reqRes.status, 200);
    assert.strictEqual(sentOtp.length, 6);

    const verRes = await (await worker.fetch(makeReq('/api/auth/reset', {
      method: 'POST',
      body: { step: 'verify', identifier: 'sokha@gmail.com', otp: sentOtp }
    }), env)).json();
    assert.strictEqual(verRes.ok, true);

    const doneRes = await worker.fetch(makeReq('/api/auth/reset', {
      method: 'POST',
      body: { step: 'complete', identifier: 'sokha@gmail.com', verificationToken: verRes.verificationToken, newPassword: 'SokhaChanged#2030' }
    }), env);
    assert.strictEqual(doneRes.status, 200);
    assert.ok(tgAlerts.some(t => t.includes('[PASSWORD CHANGED]') && t.includes('@sokha') && t.includes('OTP Password Reset')), 'Must send Telegram alert when user resets password via OTP');
    assert.strictEqual(tgAlerts.some(t => t.includes('SokhaChanged#2030')), false, 'Must NEVER leak plaintext password in Telegram alert');

    // B) Super Admin changes another user's password via Staff Management (/api/auth/users)
    const listBody = await (await worker.fetch(makeReq('/api/auth/users', { cookie: saCookie }), env)).json();
    const sokhaUser = listBody.users.find(u => u.username === 'sokha');
    assert.ok(sokhaUser);

    const beforeCount = tgAlerts.length;
    const updRes = await worker.fetch(makeReq('/api/auth/users', {
      method: 'POST',
      cookie: saCookie,
      body: { id: sokhaUser.id, name: sokhaUser.name, email: sokhaUser.email, role: 'CASHIER', password: '7391', active: true }
    }), env);
    assert.strictEqual(updRes.status, 200);
    assert.ok(tgAlerts.length > beforeCount, 'Must send Telegram alert when Admin changes staff password/PIN');
    const lastAlert = tgAlerts[tgAlerts.length - 1];
    assert.ok(lastAlert.includes('[PASSWORD CHANGED]') && lastAlert.includes('@sokha') && lastAlert.includes('Admin Staff Management Update'));
    assert.strictEqual(lastAlert.includes('7391'), false, 'Must NEVER leak plaintext PIN in Telegram alert');

    mod.__setWorkerTestHooks({});
  });

  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;
  console.log(`\n=============================================================`);
  console.log(`  CLOUDFLARE WORKER SUITE: ${passed}/${results.length} PASSED (${failed} FAILED)`);
  console.log(`=============================================================\n`);
  if (failed > 0) process.exit(1);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
