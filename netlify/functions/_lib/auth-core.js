/**
 * Cambodia Print & Frame Pro POS — Server-Side Auth & Security Core (Netlify Functions)
 *
 * Environment variables read:
 * - POS_SESSION_SECRET      (REQUIRED, >= 32 chars) — HMAC-SHA256 signing key for HttpOnly session cookies
 * - POS_SETUP_CODE          (REQUIRED for 1st Super Admin setup, >= 12 chars) — one-time bootstrap code
 * - POS_SESSION_TTL_SECONDS (OPTIONAL, default 28800 = 8h, clamped 300..43200)
 * - POS_ALLOWED_ORIGIN      (OPTIONAL, strict Origin check for POST/DELETE requests)
 * - POS_USERS_STORE_FILE    (OPTIONAL, local/test JSON file store path when Netlify Blobs is not present)
 */
'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const SESSION_COOKIE_NAME = 'pos_session';
const DEFAULT_TTL_SECONDS = 8 * 60 * 60; // 8 hours
const MAX_FAILED_ATTEMPTS = 5;
const BASE_LOCKOUT_SECONDS = 60;
const STORE_BLOB_NAME = 'pos-auth-store';
const USERS_KEY = 'users_v1';
const LOCKOUT_KEY = 'lockouts_v1';
const REVOKED_JTI_KEY = 'revoked_jti_v1';
const GLOBAL_REVOKE_KEY = 'global_revoked_before_v1';
const PASSWORD_RESETS_KEY = 'password_resets_v1';
const PENDING_REGISTRATIONS_KEY = 'pending_registrations_v1';

const WEAK_SECRETS = new Set([
  '1234', '0000', '1111', '2222', '3333', '4444', '5555', '6666', '7777', '8888', '9999',
  '12345', '123456', '12345678', '123456789', '000000', '111111', '654321', '987654',
  'password', 'password123', 'admin', 'admin123', 'superadmin', 'qwerty', 'qwerty123', 'letmein'
]);

const VALID_ROLES = new Set(['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'CASHIER', 'ACCOUNTANT', 'INVENTORY_STAFF']);
const SELF_REGISTER_ROLES = new Set(['CASHIER', 'INVENTORY_STAFF', 'ACCOUNTANT', 'MANAGER']);

function constantTimeEquals(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getSessionSecret() {
  const secret = String(process.env.POS_SESSION_SECRET || '').trim();
  if (secret.length < 32) return null;
  return secret;
}

function getSetupCode() {
  const code = String(process.env.POS_SETUP_CODE || '').trim();
  if (code.length < 12) return null;
  return code;
}

function getRecoveryCode() {
  const code = String(process.env.POS_RECOVERY_CODE || '').trim();
  if (code.length < 12) return null;
  return code;
}

function getGoogleOAuthConfig() {
  const clientId = String(process.env.GOOGLE_CLIENT_ID || '').trim();
  const clientSecret = String(process.env.GOOGLE_CLIENT_SECRET || '').trim();
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

function validateEmail(raw) {
  const clean = String(raw || '').trim().toLowerCase();
  if (!clean || clean.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true, email: clean };
}

function getSessionTtlSeconds() {
  const raw = parseInt(process.env.POS_SESSION_TTL_SECONDS || String(DEFAULT_TTL_SECONDS), 10);
  if (!Number.isFinite(raw)) return DEFAULT_TTL_SECONDS;
  return Math.min(43200, Math.max(300, raw));
}

function securityHeaders(extra = {}) {
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Pragma': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    ...extra
  };
}

function jsonResponse(statusCode, body, extraHeaders = {}) {
  return {
    statusCode,
    headers: securityHeaders(extraHeaders),
    body: JSON.stringify(body)
  };
}

function parseJsonBody(event) {
  if (!event || !event.body) return {};
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, 'base64').toString('utf8')
    : String(event.body);
  if (raw.length > 64 * 1024) {
    const err = new Error('Request body too large');
    err.statusCode = 413;
    throw err;
  }
  try {
    return raw.trim() ? JSON.parse(raw) : {};
  } catch (_) {
    const err = new Error('Invalid JSON payload');
    err.statusCode = 400;
    throw err;
  }
}

function getHeader(event, name) {
  const headers = (event && event.headers) || {};
  const target = name.toLowerCase();
  for (const k of Object.keys(headers)) {
    if (k.toLowerCase() === target) return headers[k];
  }
  return '';
}

function checkSameOrigin(event) {
  const allowedOrigin = String(process.env.POS_ALLOWED_ORIGIN || '').trim();
  const origin = String(getHeader(event, 'origin') || '').trim();
  if (!origin) return true; // Non-browser / same-origin fetch without Origin header
  if (allowedOrigin) {
    return origin === allowedOrigin;
  }
  const host = String(getHeader(event, 'host') || '').trim();
  if (!host) return true;
  try {
    const parsed = new URL(origin);
    return parsed.host === host;
  } catch (_) {
    return false;
  }
}

function validateUsername(raw) {
  const clean = String(raw || '').trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,32}$/.test(clean)) {
    return { valid: false, error: 'Username must be 3–32 characters (letters, numbers, ., _, -).' };
  }
  return { valid: true, username: clean };
}

function validateNewSecret(secret) {
  const s = String(secret || '').trim();
  if (s.length < 8 || s.length > 128) {
    return { valid: false, error: 'Password / PIN must be at least 8 characters long.' };
  }
  if (WEAK_SECRETS.has(s.toLowerCase())) {
    return { valid: false, error: 'This password or default PIN is too weak and is blocked.' };
  }
  if (/^(.)\1+$/.test(s)) {
    return { valid: false, error: 'Repeated single-character passwords are not allowed.' };
  }
  return { valid: true };
}

function isSequentialDigits(s) {
  if (!/^\d{4,6}$/.test(s)) return false;
  let asc = true;
  let desc = true;
  for (let i = 1; i < s.length; i++) {
    const prev = s.charCodeAt(i - 1);
    const cur = s.charCodeAt(i);
    if (cur !== prev + 1) asc = false;
    if (cur !== prev - 1) desc = false;
  }
  return asc || desc;
}

/**
 * Staff credential validation for Admin/Super Admin user management:
 * - SUPER_ADMIN / ADMIN MUST always use a strong 8+ char password.
 * - Non-admin staff (CASHIER, MANAGER, ACCOUNTANT, INVENTORY_STAFF) may use either
 *   a strong 8+ char password OR a non-weak 4–6 digit numeric quick POS PIN.
 */
function validateStaffSecret(secret, role = 'CASHIER') {
  const s = String(secret || '').trim();
  const normRole = String(role || 'CASHIER').trim().toUpperCase();
  if (normRole === 'SUPER_ADMIN' || normRole === 'ADMIN') {
    return validateNewSecret(s);
  }
  if (s.length >= 8) {
    return validateNewSecret(s);
  }
  if (/^\d{4,6}$/.test(s)) {
    if (WEAK_SECRETS.has(s) || /^(.)\1+$/.test(s) || isSequentialDigits(s)) {
      return { valid: false, error: 'This 4–6 digit PIN is too weak (e.g. 1234, 0000, or sequential digits are blocked). Choose a stronger PIN.' };
    }
    return { valid: true };
  }
  return { valid: false, error: 'Staff credential must be a 4–6 digit numeric PIN (no weak PINs) or an 8+ character password.' };
}

function hashPassword(plain) {
  const salt = crypto.randomBytes(16).toString('hex');
  const N = 16384;
  const r = 8;
  const p = 1;
  const derived = crypto.scryptSync(String(plain), salt, 64, { N, r, p }).toString('hex');
  return `scrypt$${N}$${r}$${p}$${salt}$${derived}`;
}

function verifyPassword(plain, storedHash) {
  if (typeof plain !== 'string' || typeof storedHash !== 'string') return false;
  const parts = storedHash.split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
  const N = parseInt(parts[1], 10);
  const r = parseInt(parts[2], 10);
  const p = parseInt(parts[3], 10);
  const salt = parts[4];
  const expectedHex = parts[5];
  if (!N || !r || !p || !salt || !expectedHex) return false;
  try {
    const actualBuf = crypto.scryptSync(plain, salt, 64, { N, r, p });
    const expectedBuf = Buffer.from(expectedHex, 'hex');
    if (actualBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(actualBuf, expectedBuf);
  } catch (_) {
    return false;
  }
}

// Dummy hash used to equalize response time when a username does not exist
const DUMMY_HASH = hashPassword('dummy-timing-equalizer-secret-v1');

function base64UrlEncode(input) {
  return Buffer.from(input, 'utf8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function base64UrlDecode(input) {
  const padded = String(input).replace(/-/g, '+').replace(/_/g, '/');
  const mod = padded.length % 4;
  const fixed = mod ? padded + '='.repeat(4 - mod) : padded;
  return Buffer.from(fixed, 'base64').toString('utf8');
}

function signSession(user) {
  const secret = getSessionSecret();
  if (!secret) throw new Error('POS_SESSION_SECRET is not configured (min 32 chars required).');
  const nowMs = Date.now();
  const nowSec = Math.floor(nowMs / 1000);
  const ttl = getSessionTtlSeconds();
  const payload = {
    v: 2,
    uid: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    tv: Number(user.token_version) || 1,
    iat: nowSec,
    iatMs: nowMs,
    exp: nowSec + ttl,
    jti: crypto.randomBytes(12).toString('hex')
  };
  const payloadB64 = base64UrlEncode(JSON.stringify(payload));
  const sig = crypto
    .createHmac('sha256', secret)
    .update(payloadB64)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
  return { token: `${payloadB64}.${sig}`, payload, ttl };
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of String(cookieHeader).split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  }
  return out;
}

function verifySession(event) {
  const secret = getSessionSecret();
  if (!secret) return null;
  const cookies = parseCookies(getHeader(event, 'cookie'));
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(payloadB64)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
  if (!constantTimeEquals(providedSig, expectedSig)) return null;
  try {
    const payload = JSON.parse(base64UrlDecode(payloadB64));
    const nowSec = Math.floor(Date.now() / 1000);
    if (!payload || !payload.uid || !payload.role || !payload.exp || payload.exp <= nowSec) {
      return null;
    }
    return payload;
  } catch (_) {
    return null;
  }
}

function isLocalHttp(event) {
  const host = String(getHeader(event, 'host') || '').toLowerCase();
  const proto = String(getHeader(event, 'x-forwarded-proto') || '').toLowerCase();
  return proto !== 'https' && (host.startsWith('localhost') || host.startsWith('127.0.0.1'));
}

function buildSessionCookie(token, maxAgeSeconds, event) {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`
  ];
  if (!isLocalHttp(event)) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

function buildClearCookie(event) {
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    'Max-Age=0'
  ];
  if (!isLocalHttp(event)) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

function sanitizeAttemptPolicy(input = {}) {
  const rawMax = parseInt(input && (input.maxAttempts ?? input.max_login_attempts), 10);
  const maxAttempts = Number.isFinite(rawMax) ? Math.min(20, Math.max(1, rawMax)) : MAX_FAILED_ATTEMPTS;
  const rawLock = parseInt(input && (input.lockoutSeconds ?? input.lockout_seconds), 10);
  const lockoutSeconds = Number.isFinite(rawLock) ? Math.min(3600, Math.max(30, rawLock)) : BASE_LOCKOUT_SECONDS;
  return { maxAttempts, lockoutSeconds };
}

function toPublicUser(u) {
  if (!u) return null;
  const policy = sanitizeAttemptPolicy(u);
  return {
    id: u.id,
    username: u.username,
    name: u.name,
    role: u.role,
    email: u.email || '',
    auth_provider: u.auth_provider || 'password',
    active: u.active !== false,
    max_login_attempts: policy.maxAttempts,
    lockout_seconds: policy.lockoutSeconds,
    created_at: u.created_at || null
  };
}

function toPublicRegistration(r) {
  if (!r) return null;
  return {
    id: r.id,
    username: r.username,
    name: r.name,
    email: r.email || '',
    requested_role: r.requested_role || 'CASHIER',
    auth_provider: r.auth_provider || 'password',
    status: r.status || 'PENDING',
    created_at: r.created_at || null,
    reviewed_by: r.reviewed_by || null,
    reviewed_at: r.reviewed_at || null,
    reject_reason: r.reject_reason || ''
  };
}

// ============================================================================
// Persistent Auth Store (Netlify Blobs in Production / File Store in Local Tests)
// ============================================================================
function getLocalFileStorePath() {
  return String(process.env.POS_USERS_STORE_FILE || '').trim();
}

function readLocalStoreJson() {
  const filePath = getLocalFileStorePath();
  if (!filePath || !fs.existsSync(filePath)) return {};
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) || {};
  } catch (_) {
    return {};
  }
}

function writeLocalStoreJson(data) {
  const filePath = getLocalFileStorePath();
  if (!filePath) throw new Error('Local store path not set');
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmp, filePath);
}

function bindLambdaEvent(event) {
  if (!event) return;
  try {
    const blobs = require('@netlify/blobs');
    if (blobs && typeof blobs.connectLambda === 'function' && event.blobs) {
      blobs.connectLambda(event);
    }
  } catch (_) {}
}

async function getNetlifyBlobStore() {
  let blobs = null;
  let loadErr = null;
  try {
    blobs = require('@netlify/blobs');
  } catch (e1) {
    loadErr = e1;
    try {
      blobs = await import('@netlify/blobs');
    } catch (e2) {
      loadErr = e2;
    }
  }
  if (!blobs || typeof blobs.getStore !== 'function') {
    const err = new Error(`Blobs module unavailable (${loadErr ? loadErr.name : 'missing'})`);
    err.name = (loadErr && loadErr.name) || 'BlobsModuleUnavailable';
    throw err;
  }
  return blobs.getStore({ name: STORE_BLOB_NAME, consistency: 'strong' });
}

function toWebHandler(lambdaHandler) {
  return async function netlifyV2Handler(req) {
    const headers = {};
    if (req && req.headers && typeof req.headers.forEach === 'function') {
      req.headers.forEach((v, k) => { headers[k.toLowerCase()] = v; });
    }
    const method = String((req && req.method) || 'GET').toUpperCase();
    const body = (method === 'GET' || method === 'HEAD') ? '' : await req.text();
    const queryStringParameters = {};
    const rawUrl = (req && req.url) ? String(req.url) : '';
    if (rawUrl) {
      try {
        const parsed = new URL(rawUrl);
        parsed.searchParams.forEach((v, k) => { queryStringParameters[k] = v; });
      } catch (_) {}
    }
    const event = { httpMethod: method, headers, body, rawUrl, queryStringParameters, isBase64Encoded: false };
    const res = await lambdaHandler(event);
    const outHeaders = new Headers();
    const rawHeaders = (res && res.headers) || {};
    for (const k of Object.keys(rawHeaders)) {
      if (rawHeaders[k] !== undefined && rawHeaders[k] !== null) {
        outHeaders.set(k, String(rawHeaders[k]));
      }
    }
    const multi = (res && res.multiValueHeaders) || {};
    for (const k of Object.keys(multi)) {
      const vals = Array.isArray(multi[k]) ? multi[k] : [multi[k]];
      for (const v of vals) {
        if (v !== undefined && v !== null) outHeaders.append(k, String(v));
      }
    }
    return new Response(res && res.body ? res.body : '', {
      status: (res && res.statusCode) || 200,
      headers: outHeaders
    });
  };
}

async function storeGet(key, fallback) {
  if (getLocalFileStorePath()) {
    const all = readLocalStoreJson();
    return all[key] !== undefined ? all[key] : fallback;
  }
  const blobStore = await getNetlifyBlobStore();
  const data = await blobStore.get(key, { type: 'json' });
  return data !== null && data !== undefined ? data : fallback;
}

async function storeSet(key, value) {
  if (getLocalFileStorePath()) {
    const all = readLocalStoreJson();
    all[key] = value;
    writeLocalStoreJson(all);
    return;
  }
  const blobStore = await getNetlifyBlobStore();
  await blobStore.setJSON(key, value);
}

async function loadUsers() {
  const users = await storeGet(USERS_KEY, []);
  return Array.isArray(users) ? users : [];
}

async function saveUsers(users) {
  await storeSet(USERS_KEY, users);
}

async function checkLockout(scope, policy = {}) {
  const { maxAttempts, lockoutSeconds } = sanitizeAttemptPolicy(policy);
  const map = await storeGet(LOCKOUT_KEY, {});
  const rec = map && map[scope];
  if (!rec) {
    return {
      locked: false,
      remainingSeconds: 0,
      count: 0,
      maxAttempts,
      lockoutSeconds,
      remainingAttempts: maxAttempts,
      lockouts: 0
    };
  }
  const now = Date.now();
  if (rec.lockedUntil && rec.lockedUntil > now) {
    return {
      locked: true,
      remainingSeconds: Math.ceil((rec.lockedUntil - now) / 1000),
      count: maxAttempts,
      maxAttempts,
      lockoutSeconds,
      remainingAttempts: 0,
      lockouts: rec.lockouts || 1
    };
  }
  const activeCount = rec.count || 0;
  return {
    locked: false,
    remainingSeconds: 0,
    count: activeCount,
    maxAttempts,
    lockoutSeconds,
    remainingAttempts: Math.max(0, maxAttempts - activeCount),
    lockouts: rec.lockouts || 0
  };
}

async function getAllLockouts() {
  const map = (await storeGet(LOCKOUT_KEY, {})) || {};
  const now = Date.now();
  const out = {};
  for (const key of Object.keys(map)) {
    const rec = map[key];
    if (!rec) continue;
    const locked = Boolean(rec.lockedUntil && rec.lockedUntil > now);
    const remainingSeconds = locked ? Math.ceil((rec.lockedUntil - now) / 1000) : 0;
    const attemptsUsed = locked ? (rec.maxAttempts || MAX_FAILED_ATTEMPTS) : (rec.count || 0);
    out[key] = {
      locked,
      remainingSeconds,
      attemptsUsed,
      maxAttempts: rec.maxAttempts || MAX_FAILED_ATTEMPTS,
      remainingAttempts: Math.max(0, (rec.maxAttempts || MAX_FAILED_ATTEMPTS) - attemptsUsed),
      lockouts: rec.lockouts || 0,
      updatedAt: rec.updatedAt || null
    };
  }
  return out;
}

async function recordFailure(scope, policy = {}) {
  const { maxAttempts, lockoutSeconds } = sanitizeAttemptPolicy(policy);
  const map = (await storeGet(LOCKOUT_KEY, {})) || {};
  const prev = map[scope] || { count: 0, lockedUntil: 0, lockouts: 0 };
  const nextCount = (prev.count || 0) + 1;
  let lockedUntil = prev.lockedUntil || 0;
  let lockouts = prev.lockouts || 0;
  let locked = false;
  if (nextCount >= maxAttempts) {
    lockouts += 1;
    const durationSec = Math.min(3600, lockoutSeconds * Math.pow(2, lockouts - 1));
    lockedUntil = Date.now() + durationSec * 1000;
    locked = true;
  }
  map[scope] = { count: locked ? 0 : nextCount, lockedUntil, lockouts, maxAttempts, lockoutSeconds, updatedAt: Date.now() };
  await storeSet(LOCKOUT_KEY, map);
  return {
    locked,
    count: nextCount,
    attemptsUsed: nextCount,
    maxAttempts,
    lockoutSeconds,
    remainingAttempts: locked ? 0 : Math.max(0, maxAttempts - nextCount),
    remainingSeconds: locked ? Math.ceil((lockedUntil - Date.now()) / 1000) : 0,
    lockouts
  };
}

async function clearFailures(scope) {
  const map = (await storeGet(LOCKOUT_KEY, {})) || {};
  if (map[scope]) {
    delete map[scope];
    await storeSet(LOCKOUT_KEY, map);
  }
}

async function revokeSessionJti(jti, expSec) {
  if (!jti) return;
  const nowSec = Math.floor(Date.now() / 1000);
  const map = (await storeGet(REVOKED_JTI_KEY, {})) || {};
  // Prune already-expired JTIs to keep store compact
  for (const k of Object.keys(map)) {
    if (!map[k] || map[k] <= nowSec) delete map[k];
  }
  map[String(jti)] = Number(expSec) || (nowSec + DEFAULT_TTL_SECONDS);
  await storeSet(REVOKED_JTI_KEY, map);
}

async function revokeAllSessions() {
  const nowMs = Date.now();
  await storeSet(GLOBAL_REVOKE_KEY, { revokedBeforeMs: nowMs, revokedBeforeSec: Math.floor(nowMs / 1000) });
  return Math.floor(nowMs / 1000);
}

async function verifySessionAsync(event, preloadedUsers = null) {
  const payload = verifySession(event);
  if (!payload) return null;

  // 1. Check global revocation timestamp (ms precision prevents same-second lockout on fresh login)
  const globalRev = await storeGet(GLOBAL_REVOKE_KEY, null);
  if (globalRev) {
    const revMs = Number(globalRev.revokedBeforeMs) || (Number(globalRev.revokedBeforeSec || 0) * 1000);
    const tokMs = Number(payload.iatMs) || (Number(payload.iat || 0) * 1000);
    if (revMs > 0 && tokMs <= revMs) {
      return null;
    }
  }

  // 2. Check individual JTI revocation (logout)
  if (payload.jti) {
    const revokedMap = (await storeGet(REVOKED_JTI_KEY, {})) || {};
    if (revokedMap[payload.jti]) {
      return null;
    }
  }

  // 3. Verify user still exists, is active, and token_version matches (revokes tokens on password/role/status change)
  const users = Array.isArray(preloadedUsers) ? preloadedUsers : await loadUsers();
  const user = users.find(u => u && u.id === payload.uid && u.active !== false);
  if (!user) return null;
  const currentTv = Number(user.token_version) || 1;
  const tokenTv = Number(payload.tv) || 1;
  if (tokenTv !== currentTv) return null;

  return { ...payload, role: user.role, username: user.username, name: user.name, user };
}

async function loadPasswordResets() {
  const map = await storeGet(PASSWORD_RESETS_KEY, {});
  return (map && typeof map === 'object') ? map : {};
}

async function savePasswordResets(map) {
  await storeSet(PASSWORD_RESETS_KEY, map || {});
}

async function loadPendingRegistrations() {
  const list = await storeGet(PENDING_REGISTRATIONS_KEY, []);
  return Array.isArray(list) ? list : [];
}

async function savePendingRegistrations(list) {
  await storeSet(PENDING_REGISTRATIONS_KEY, Array.isArray(list) ? list : []);
}

async function sendTelegramNotification(htmlText) {
  const botToken = String(process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const chatId = String(process.env.TELEGRAM_CHAT_ID || '').trim();
  if (!botToken || !chatId || !htmlText) return { ok: false, skipped: true };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const resp = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        chat_id: chatId,
        text: String(htmlText).slice(0, 4096),
        parse_mode: 'HTML',
        disable_web_page_preview: true
      })
    });
    const data = await resp.json().catch(() => ({}));
    return { ok: Boolean(resp.ok && data && data.ok) };
  } catch (_) {
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
}

function hmacDigest(value) {
  const secret = getSessionSecret() || 'fallback-disabled';
  return crypto.createHmac('sha256', secret).update(String(value || '')).digest('hex');
}

function maskEmail(email) {
  const s = String(email || '').trim();
  if (!s || !s.includes('@')) return '';
  const [local, domain] = s.split('@');
  const shown = local.length <= 2 ? local[0] : local.slice(0, 2);
  return `${shown}***@${domain}`;
}

module.exports = {
  SESSION_COOKIE_NAME,
  MAX_FAILED_ATTEMPTS,
  VALID_ROLES,
  SELF_REGISTER_ROLES,
  DUMMY_HASH,
  constantTimeEquals,
  getSessionSecret,
  getSetupCode,
  getRecoveryCode,
  getGoogleOAuthConfig,
  getSessionTtlSeconds,
  securityHeaders,
  jsonResponse,
  parseJsonBody,
  parseCookies,
  getHeader,
  checkSameOrigin,
  validateUsername,
  validateEmail,
  validateNewSecret,
  validateStaffSecret,
  hashPassword,
  verifyPassword,
  signSession,
  verifySession,
  verifySessionAsync,
  revokeSessionJti,
  revokeAllSessions,
  buildSessionCookie,
  buildClearCookie,
  sanitizeAttemptPolicy,
  toPublicUser,
  toPublicRegistration,
  bindLambdaEvent,
  toWebHandler,
  loadUsers,
  saveUsers,
  loadPasswordResets,
  savePasswordResets,
  loadPendingRegistrations,
  savePendingRegistrations,
  sendTelegramNotification,
  hmacDigest,
  maskEmail,
  checkLockout,
  getAllLockouts,
  recordFailure,
  clearFailures
};
