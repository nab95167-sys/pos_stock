/**
 * Cambodia Print & Frame Pro POS — Cloudflare Workers Backend + Static Assets Server
 *
 * Implements full server-side authentication, RBAC, staff registration & Super Admin approvals,
 * direct Google Mail OAuth 2.0, Email OTP (Resend / Brevo / Google Apps Script Gmail),
 * Telegram OTP & sale alert relay, and enterprise security headers on Cloudflare Workers + KV.
 *
 * Uses Web Crypto API (PBKDF2-SHA256 @ 100,000 iterations + HMAC-SHA256) so every request
 * runs cleanly within Cloudflare Workers Free Plan CPU limits.
 */

const SESSION_COOKIE_NAME = 'pos_session';
const STATE_COOKIE_NAME = 'pos_google_state';
const DEFAULT_TTL_SECONDS = 8 * 60 * 60;
const STATE_TTL_SECONDS = 600;
const MAX_FAILED_ATTEMPTS = 5;
const BASE_LOCKOUT_SECONDS = 60;
const OTP_TTL_MS = 5 * 60 * 1000;
const VERIFY_TOKEN_TTL_MS = 5 * 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;
const PBKDF2_ITERATIONS = 100000; // Cloudflare Workers workerd max supported iterations

const USERS_KEY = 'users_v1';
const LOCKOUT_KEY = 'lockouts_v1';
const REVOKED_JTI_KEY = 'revoked_jti_v1';
const GLOBAL_REVOKE_KEY = 'global_revoked_before_v1';
const PASSWORD_RESETS_KEY = 'password_resets_v1';
const PENDING_REGISTRATIONS_KEY = 'pending_registrations_v1';

const VALID_ROLES = new Set(['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'CASHIER', 'ACCOUNTANT', 'INVENTORY_STAFF']);
const SELF_REGISTER_ROLES = new Set(['CASHIER', 'INVENTORY_STAFF', 'ACCOUNTANT', 'MANAGER']);
const WEAK_SECRETS = new Set([
  '1234', '0000', '1111', '2222', '3333', '4444', '5555', '6666', '7777', '8888', '9999',
  '12345', '123456', '12345678', '123456789', '000000', '111111', '654321', '987654',
  'password', 'password123', 'admin', 'admin123', 'superadmin', 'qwerty', 'qwerty123', 'letmein'
]);

const STATIC_SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'X-Permitted-Cross-Domain-Policies': 'none',
  'X-DNS-Prefetch-Control': 'off',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=(), payment=(), usb=(), bluetooth=(), interest-cohort=()',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://script.google.com https://script.googleusercontent.com https://api.telegram.org; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;"
};

// Optional test hooks for deterministic offline verification
let _testHooks = { googleExchange: null, dispatch: null };
export function __setWorkerTestHooks(hooks = {}) {
  _testHooks = {
    googleExchange: typeof hooks.googleExchange === 'function' ? hooks.googleExchange : null,
    dispatch: typeof hooks.dispatch === 'function' ? hooks.dispatch : null
  };
}

// ============================================================================
// Web Crypto Helpers (PBKDF2-SHA256, HMAC-SHA256, Constant-Time Compare)
// ============================================================================
const encoder = new TextEncoder();
const decoder = new TextDecoder();

function bytesToHex(bytes) {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

function hexToBytes(hex) {
  if (typeof hex !== 'string' || hex.length % 2 !== 0) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    const b = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    if (Number.isNaN(b)) return null;
    out[i] = b;
  }
  return out;
}

function base64UrlEncodeBytes(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlEncodeStr(str) {
  return base64UrlEncodeBytes(encoder.encode(String(str)));
}

function base64UrlDecodeStr(b64u) {
  const padded = String(b64u).replace(/-/g, '+').replace(/_/g, '/');
  const mod = padded.length % 4;
  const fixed = mod ? padded + '='.repeat(4 - mod) : padded;
  const bin = atob(fixed);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return decoder.decode(bytes);
}

function constantTimeEquals(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const ba = encoder.encode(a);
  const bb = encoder.encode(b);
  if (ba.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ba.length; i++) diff |= (ba[i] ^ bb[i]);
  return diff === 0;
}

function randomHex(byteLen) {
  const buf = new Uint8Array(byteLen);
  crypto.getRandomValues(buf);
  return bytesToHex(buf);
}

function randomOtp6() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return String(100000 + (buf[0] % 900000));
}

async function hmacSha256Bytes(secret, data) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(String(secret)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(String(data)));
  return new Uint8Array(sig);
}

async function hmacDigestHex(secret, data) {
  return bytesToHex(await hmacSha256Bytes(secret, data));
}

async function hashPassword(plain) {
  const saltBytes = new Uint8Array(16);
  crypto.getRandomValues(saltBytes);
  const keyMat = await crypto.subtle.importKey(
    'raw',
    encoder.encode(String(plain)),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: saltBytes, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    keyMat,
    256
  );
  return `pbkdf2_sha256$${PBKDF2_ITERATIONS}$${bytesToHex(saltBytes)}$${bytesToHex(new Uint8Array(bits))}`;
}

async function verifyPassword(plain, storedHash) {
  if (typeof plain !== 'string' || typeof storedHash !== 'string') return false;
  const parts = storedHash.split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2_sha256') return false;
  const iterations = parseInt(parts[1], 10);
  const saltBytes = hexToBytes(parts[2]);
  const expectedHex = parts[3];
  if (!Number.isFinite(iterations) || iterations < 10000 || iterations > PBKDF2_ITERATIONS || !saltBytes || !expectedHex) {
    return false;
  }
  try {
    const keyMat = await crypto.subtle.importKey(
      'raw',
      encoder.encode(plain),
      { name: 'PBKDF2' },
      false,
      ['deriveBits']
    );
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: saltBytes, iterations, hash: 'SHA-256' },
      keyMat,
      256
    );
    return constantTimeEquals(bytesToHex(new Uint8Array(bits)), expectedHex);
  } catch (_) {
    return false;
  }
}

let _dummyHashPromise = null;
function getDummyHash() {
  if (!_dummyHashPromise) _dummyHashPromise = hashPassword('dummy-timing-equalizer-cf-v1');
  return _dummyHashPromise;
}

// ============================================================================
// Validation & Env Helpers
// ============================================================================
function getSessionSecret(env) {
  const s = String((env && env.POS_SESSION_SECRET) || '').trim();
  return s.length >= 32 ? s : null;
}

function getSetupCode(env) {
  const c = String((env && env.POS_SETUP_CODE) || '').trim();
  return c.length >= 12 ? c : null;
}

function getRecoveryCode(env) {
  const c = String((env && env.POS_RECOVERY_CODE) || '').trim();
  return c.length >= 12 ? c : null;
}

function getGoogleOAuthConfig(env) {
  const clientId = String((env && env.GOOGLE_CLIENT_ID) || '').trim();
  const clientSecret = String((env && env.GOOGLE_CLIENT_SECRET) || '').trim();
  return (clientId && clientSecret) ? { clientId, clientSecret } : null;
}

function getSessionTtlSeconds(env) {
  const raw = parseInt(String((env && env.POS_SESSION_TTL_SECONDS) || DEFAULT_TTL_SECONDS), 10);
  if (!Number.isFinite(raw)) return DEFAULT_TTL_SECONDS;
  return Math.min(43200, Math.max(300, raw));
}

function hasEmailOtpProvider(env) {
  if (!env) return false;
  return Boolean(
    String(env.RESEND_API_KEY || '').trim() ||
    (String(env.BREVO_API_KEY || '').trim() && String(env.BREVO_SENDER_EMAIL || '').trim()) ||
    (String(env.GOOGLE_APPS_SCRIPT_URL || '').trim() && String(env.GOOGLE_APPS_SCRIPT_TOKEN || env.POS_SYNC_TOKEN || '').trim())
  );
}

function hasTelegramProvider(env) {
  if (!env) return false;
  return Boolean(String(env.TELEGRAM_BOT_TOKEN || '').trim() && String(env.TELEGRAM_CHAT_ID || '').trim());
}

function hasSheetsSyncProvider(env) {
  if (!env) return false;
  return Boolean(
    String(env.GOOGLE_APPS_SCRIPT_URL || '').trim() &&
    String(env.GOOGLE_APPS_SCRIPT_TOKEN || env.POS_SYNC_TOKEN || '').trim()
  );
}

function validateUsername(raw) {
  const clean = String(raw || '').trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,32}$/.test(clean)) {
    return { valid: false, error: 'Username must be 3–32 characters (letters, numbers, ., _, -).' };
  }
  return { valid: true, username: clean };
}

function validateEmail(raw) {
  const clean = String(raw || '').trim().toLowerCase();
  if (!clean || clean.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true, email: clean };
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

function maskEmail(email) {
  const s = String(email || '').trim();
  if (!s || !s.includes('@')) return '';
  const [local, domain] = s.split('@');
  const shown = local.length <= 2 ? local[0] : local.slice(0, 2);
  return `${shown}***@${domain}`;
}

// ============================================================================
// HTTP, Cookies & KV Store Helpers
// ============================================================================
function jsonResponse(status, body, extraHeaders = {}) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Pragma': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer'
  });
  for (const [k, v] of Object.entries(extraHeaders)) {
    if (Array.isArray(v)) {
      for (const item of v) headers.append(k, String(item));
    } else if (v !== undefined && v !== null) {
      headers.set(k, String(v));
    }
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function redirectResponse(location, cookies = []) {
  const headers = new Headers({
    Location: location,
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'X-Content-Type-Options': 'nosniff'
  });
  for (const c of cookies) {
    if (c) headers.append('Set-Cookie', c);
  }
  return new Response('', { status: 302, headers });
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of String(cookieHeader).split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try { out[key] = decodeURIComponent(val); } catch (_) { out[key] = val; }
    }
  }
  return out;
}

function isLocalHttp(request) {
  const u = new URL(request.url);
  return u.protocol === 'http:' && (u.hostname === 'localhost' || u.hostname === '127.0.0.1');
}

function buildSessionCookie(token, maxAgeSeconds, request) {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`
  ];
  if (!isLocalHttp(request)) parts.push('Secure');
  return parts.join('; ');
}

function buildClearSessionCookie(request) {
  return buildSessionCookie('', 0, request);
}

function buildStateCookie(val, maxAgeSeconds, request) {
  const parts = [
    `${STATE_COOKIE_NAME}=${encodeURIComponent(val)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`
  ];
  if (!isLocalHttp(request)) parts.push('Secure');
  return parts.join('; ');
}

function checkSameOrigin(request, env) {
  const origin = String(request.headers.get('origin') || '').trim();
  if (!origin) return true;
  const allowed = String((env && env.POS_ALLOWED_ORIGIN) || '').trim();
  if (allowed) return origin === allowed;
  try {
    const reqUrl = new URL(request.url);
    const origUrl = new URL(origin);
    return origUrl.host === reqUrl.host;
  } catch (_) {
    return false;
  }
}

async function parseJsonBody(request, maxBytes = 64 * 1024) {
  const raw = await request.text();
  if (raw.length > maxBytes) {
    const err = new Error('Request body too large');
    err.statusCode = 413;
    throw err;
  }
  if (!raw.trim()) return {};
  try {
    return JSON.parse(raw);
  } catch (_) {
    const err = new Error('Invalid JSON payload');
    err.statusCode = 400;
    throw err;
  }
}

async function kvGetJson(env, key, fallback) {
  if (!env || !env.POS_AUTH_KV) {
    const err = new Error('POS_AUTH_KV binding is not configured.');
    err.statusCode = 503;
    throw err;
  }
  const val = await env.POS_AUTH_KV.get(key, { type: 'json' });
  return val !== null && val !== undefined ? val : fallback;
}

async function kvPutJson(env, key, value) {
  if (!env || !env.POS_AUTH_KV) {
    const err = new Error('POS_AUTH_KV binding is not configured.');
    err.statusCode = 503;
    throw err;
  }
  await env.POS_AUTH_KV.put(key, JSON.stringify(value));
}

async function loadUsers(env) {
  const u = await kvGetJson(env, USERS_KEY, []);
  return Array.isArray(u) ? u : [];
}
async function saveUsers(env, users) {
  await kvPutJson(env, USERS_KEY, Array.isArray(users) ? users : []);
}
async function loadPendingRegistrations(env) {
  const list = await kvGetJson(env, PENDING_REGISTRATIONS_KEY, []);
  return Array.isArray(list) ? list : [];
}
async function savePendingRegistrations(env, list) {
  await kvPutJson(env, PENDING_REGISTRATIONS_KEY, Array.isArray(list) ? list : []);
}
async function loadPasswordResets(env) {
  const m = await kvGetJson(env, PASSWORD_RESETS_KEY, {});
  return (m && typeof m === 'object') ? m : {};
}
async function savePasswordResets(env, map) {
  await kvPutJson(env, PASSWORD_RESETS_KEY, map || {});
}

// ============================================================================
// Session Signing, Verification & Lockout Tracking
// ============================================================================
async function signSession(user, env) {
  const secret = getSessionSecret(env);
  if (!secret) throw new Error('POS_SESSION_SECRET is not configured.');
  const nowMs = Date.now();
  const nowSec = Math.floor(nowMs / 1000);
  const ttl = getSessionTtlSeconds(env);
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
    jti: randomHex(12)
  };
  const payloadB64 = base64UrlEncodeStr(JSON.stringify(payload));
  const sigB64 = base64UrlEncodeBytes(await hmacSha256Bytes(secret, payloadB64));
  return { token: `${payloadB64}.${sigB64}`, payload, ttl };
}

async function verifySessionToken(request, env) {
  const secret = getSessionSecret(env);
  if (!secret) return null;
  const cookies = parseCookies(request.headers.get('cookie'));
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, providedSig] = parts;
  const expectedSig = base64UrlEncodeBytes(await hmacSha256Bytes(secret, payloadB64));
  if (!constantTimeEquals(providedSig, expectedSig)) return null;
  try {
    const payload = JSON.parse(base64UrlDecodeStr(payloadB64));
    const nowSec = Math.floor(Date.now() / 1000);
    if (!payload || !payload.uid || !payload.role || !payload.exp || payload.exp <= nowSec) return null;
    return payload;
  } catch (_) {
    return null;
  }
}

async function verifySessionAsync(request, env, preloadedUsers = null) {
  const payload = await verifySessionToken(request, env);
  if (!payload) return null;
  const globalRev = await kvGetJson(env, GLOBAL_REVOKE_KEY, null);
  if (globalRev) {
    const revMs = Number(globalRev.revokedBeforeMs) || (Number(globalRev.revokedBeforeSec || 0) * 1000);
    const tokMs = Number(payload.iatMs) || (Number(payload.iat || 0) * 1000);
    if (revMs > 0 && tokMs <= revMs) return null;
  }
  if (payload.jti) {
    const revokedMap = await kvGetJson(env, REVOKED_JTI_KEY, {});
    if (revokedMap && revokedMap[payload.jti]) return null;
  }
  const users = Array.isArray(preloadedUsers) ? preloadedUsers : await loadUsers(env);
  const user = users.find(u => u && u.id === payload.uid && u.active !== false);
  if (!user) return null;
  if ((Number(payload.tv) || 1) !== (Number(user.token_version) || 1)) return null;
  return { ...payload, role: user.role, username: user.username, name: user.name, user };
}

async function revokeSessionJti(env, jti, expSec) {
  if (!jti) return;
  const nowSec = Math.floor(Date.now() / 1000);
  const map = (await kvGetJson(env, REVOKED_JTI_KEY, {})) || {};
  for (const k of Object.keys(map)) {
    if (!map[k] || map[k] <= nowSec) delete map[k];
  }
  map[String(jti)] = Number(expSec) || (nowSec + DEFAULT_TTL_SECONDS);
  await kvPutJson(env, REVOKED_JTI_KEY, map);
}

async function revokeAllSessions(env) {
  const nowMs = Date.now();
  await kvPutJson(env, GLOBAL_REVOKE_KEY, { revokedBeforeMs: nowMs, revokedBeforeSec: Math.floor(nowMs / 1000) });
  return Math.floor(nowMs / 1000);
}

async function checkLockout(env, scope, policy = {}) {
  const { maxAttempts, lockoutSeconds } = sanitizeAttemptPolicy(policy);
  const map = (await kvGetJson(env, LOCKOUT_KEY, {})) || {};
  const rec = map[scope];
  if (!rec) {
    return { locked: false, remainingSeconds: 0, count: 0, maxAttempts, lockoutSeconds, remainingAttempts: maxAttempts, lockouts: 0 };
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

async function getAllLockouts(env) {
  const map = (await kvGetJson(env, LOCKOUT_KEY, {})) || {};
  const now = Date.now();
  const out = {};
  for (const key of Object.keys(map)) {
    const rec = map[key];
    if (!rec) continue;
    const locked = Boolean(rec.lockedUntil && rec.lockedUntil > now);
    const maxA = rec.maxAttempts || MAX_FAILED_ATTEMPTS;
    const attemptsUsed = locked ? maxA : (rec.count || 0);
    out[key] = {
      locked,
      remainingSeconds: locked ? Math.ceil((rec.lockedUntil - now) / 1000) : 0,
      attemptsUsed,
      maxAttempts: maxA,
      remainingAttempts: Math.max(0, maxA - attemptsUsed),
      lockouts: rec.lockouts || 0,
      updatedAt: rec.updatedAt || null
    };
  }
  return out;
}

async function recordFailure(env, scope, policy = {}) {
  const { maxAttempts, lockoutSeconds } = sanitizeAttemptPolicy(policy);
  const map = (await kvGetJson(env, LOCKOUT_KEY, {})) || {};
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
  await kvPutJson(env, LOCKOUT_KEY, map);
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

async function clearFailures(env, scope) {
  const map = (await kvGetJson(env, LOCKOUT_KEY, {})) || {};
  if (map[scope]) {
    delete map[scope];
    await kvPutJson(env, LOCKOUT_KEY, map);
  }
}

// ============================================================================
// Notification & Email Dispatchers (Telegram, Resend, Brevo, Google Apps Script)
// ============================================================================
async function sendTelegramMessage(env, htmlText) {
  const botToken = String((env && env.TELEGRAM_BOT_TOKEN) || '').trim();
  const chatId = String((env && env.TELEGRAM_CHAT_ID) || '').trim();
  if (!botToken || !chatId || !htmlText) return { attempted: false, ok: false };
  if (_testHooks.dispatch) {
    return _testHooks.dispatch('telegram', { text: htmlText });
  }
  try {
    const resp = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: String(htmlText).slice(0, 4096),
        parse_mode: 'HTML',
        disable_web_page_preview: true
      })
    });
    const data = await resp.json().catch(() => ({}));
    const detail = (!resp.ok || !data || !data.ok) ? String((data && data.description) || `HTTP ${resp.status}`).slice(0, 160) : '';
    return { attempted: true, ok: Boolean(resp.ok && data && data.ok), channel: 'telegram', messageId: data && data.result && data.result.message_id, detail };
  } catch (err) {
    return { attempted: true, ok: false, channel: 'telegram', detail: err && err.message ? String(err.message).slice(0, 120) : 'Network error' };
  }
}

async function dispatchResendEmail(env, { toEmail, subject, text, html }) {
  const apiKey = String((env && env.RESEND_API_KEY) || '').trim();
  const fromEmail = String((env && env.RESEND_FROM_EMAIL) || 'Cambodia Print POS <onboarding@resend.dev>').trim();
  if (!apiKey || !toEmail) return { attempted: false, ok: false };
  if (_testHooks.dispatch) {
    return _testHooks.dispatch('resend_email', { toEmail, fromEmail, subject, text, html });
  }
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ from: fromEmail, to: [toEmail], subject, text, html })
    });
    const data = await resp.json().catch(() => ({}));
    const detail = (!resp.ok || !data || !data.id) ? String((data && (data.message || data.name)) || `HTTP ${resp.status}`).slice(0, 160) : '';
    return { attempted: true, ok: Boolean(resp.ok && data && data.id), channel: 'email', detail };
  } catch (err) {
    return { attempted: true, ok: false, channel: 'email', detail: err && err.message ? String(err.message).slice(0, 120) : 'Network error' };
  }
}

async function dispatchBrevoEmail(env, { toEmail, subject, text, html }) {
  const apiKey = String((env && env.BREVO_API_KEY) || '').trim();
  const senderEmail = String((env && env.BREVO_SENDER_EMAIL) || '').trim();
  if (!apiKey || !senderEmail || !toEmail) return { attempted: false, ok: false };
  if (_testHooks.dispatch) {
    return _testHooks.dispatch('brevo_email', { toEmail, senderEmail, subject, text, html });
  }
  try {
    const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api-key': apiKey },
      body: JSON.stringify({
        sender: { name: 'Cambodia Print & Frame Pro', email: senderEmail },
        to: [{ email: toEmail }],
        subject,
        textContent: text,
        htmlContent: html
      })
    });
    const data = await resp.json().catch(() => ({}));
    const detail = !resp.ok ? String((data && data.message) || `HTTP ${resp.status}`).slice(0, 160) : '';
    return { attempted: true, ok: Boolean(resp.ok), channel: 'email', detail };
  } catch (err) {
    return { attempted: true, ok: false, channel: 'email', detail: err && err.message ? String(err.message).slice(0, 120) : 'Network error' };
  }
}

async function dispatchGasEmail(env, { toEmail, subject, text, html, accountLabel }) {
  const gasUrl = String((env && env.GOOGLE_APPS_SCRIPT_URL) || '').trim();
  const gasToken = String((env && (env.GOOGLE_APPS_SCRIPT_TOKEN || env.POS_SYNC_TOKEN)) || '').trim();
  if (!gasUrl || !gasToken || !toEmail) return { attempted: false, ok: false };
  if (_testHooks.dispatch) {
    return _testHooks.dispatch('gas_email', { toEmail, subject, text, html, accountLabel });
  }
  try {
    const resp = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        token: gasToken,
        action: 'sendEmail',
        payload: { to: toEmail, subject, text, htmlBody: html || '', account: accountLabel }
      })
    });
    const raw = await resp.text();
    let parsed = null;
    try { parsed = JSON.parse(raw); } catch (_) {}
    const detail = (!resp.ok || !parsed || !(parsed.ok || parsed.success))
      ? String((parsed && parsed.message) || `HTTP ${resp.status}`).slice(0, 160)
      : '';
    return { attempted: true, ok: Boolean(resp.ok && parsed && (parsed.ok || parsed.success)), channel: 'google_sheets_email', detail };
  } catch (err) {
    return { attempted: true, ok: false, channel: 'google_sheets_email', detail: err && err.message ? String(err.message).slice(0, 120) : 'Network error' };
  }
}

function isCustomPublicDomain(originUrl) {
  try {
    const host = new URL(String(originUrl || '')).hostname.toLowerCase();
    if (!host || host === 'localhost' || host === '127.0.0.1') return false;
    if (host.endsWith('.workers.dev') || host.endsWith('.pages.dev') || host.endsWith('.netlify.app')) return false;
    return host.includes('.');
  } catch (_) {
    return false;
  }
}

function formatPhnomPenhTime(tsMs) {
  try {
    const dt = new Date(Number(tsMs) || Date.now());
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Phnom_Penh',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(dt);
    return `${formatted} (Phnom Penh)`;
  } catch (_) {
    const dt = new Date((Number(tsMs) || Date.now()) + 7 * 60 * 60 * 1000);
    return `${dt.toISOString().replace('T', ' ').slice(0, 19)} UTC+7`;
  }
}

function notifyPasswordChangedTelegram(env, { targetUser, actorUser = null, method = 'Password Update' }) {
  if (!hasTelegramProvider(env) || !targetUser) return Promise.resolve({ attempted: false, ok: false });
  const esc = (v) => String(v || '').replace(/[<>&]/g, '');
  const targetName = esc(targetUser.name || targetUser.username || 'User');
  const targetUsername = esc(targetUser.username || '');
  const targetRole = esc(targetUser.role || 'STAFF');
  const emailLine = targetUser.email ? `📧 <b>Email:</b> ${maskEmail(targetUser.email)}` : '';
  const changedBy = actorUser
    ? `${esc(actorUser.name || actorUser.username)} (@${esc(actorUser.username)} • ${esc(actorUser.role)})`
    : `${targetName} (@${targetUsername} • Self)`;
  const timeText = formatPhnomPenhTime(Date.now());
  const msg = [
    `🔐 <b>[PASSWORD CHANGED] Cambodia Print &amp; Frame Pro</b>`,
    `<i>Security Audit Alert / ដំណឹងសុវត្ថិភាពប្ដូរពាក្យសម្ងាត់</i>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `👤 <b>Account / គណនី:</b> ${targetName} (@${targetUsername})`,
    `🛡️ <b>Role / តួនាទី:</b> ${targetRole}`,
    emailLine,
    `🔧 <b>Changed By / កែដោយ:</b> ${changedBy}`,
    `📋 <b>Method / វិធីសាស្ត្រ:</b> ${esc(method)}`,
    `🕒 <b>Time / ម៉ោង:</b> ${timeText}`,
    `🔒 <b>Sessions / វគ្គចាស់:</b> All previous sessions revoked`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `<i>Password value hidden for security. / ពាក្យសម្ងាត់ត្រូវបានលាក់ដើម្បីសុវត្ថិភាព។</i>`
  ].filter(Boolean).join('\n');
  return sendTelegramMessage(env, msg).catch(() => ({ attempted: true, ok: false }));
}

function buildOtpEmailHtml({ accountLabel, role, otpCode, otpInputUrl, issuedAtText, expiresAtText, ttlMinutes = 5, maxAttempts = 5 }) {
  const safeAccount = String(accountLabel || '').replace(/[<>&"]/g, '');
  const safeRole = String(role || '').replace(/[<>&"]/g, '');
  const safeIssued = String(issuedAtText || '').replace(/[<>&"]/g, '');
  const safeExpires = String(expiresAtText || '').replace(/[<>&"]/g, '');
  const includeLink = isCustomPublicDomain(otpInputUrl);
  const safeUrl = includeLink ? String(otpInputUrl || '').replace(/[<>&"]/g, '') : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verification Code — Cambodia Print &amp; Frame Pro</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0f172a;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="540" cellspacing="0" cellpadding="0" border="0" style="max-width:540px;width:100%;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
          <!-- Top Executive Accent Bar -->
          <tr>
            <td style="height:5px;background-color:#1e3a8a;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Brand Header -->
          <tr>
            <td style="padding:26px 30px 18px 30px;border-bottom:1px solid #f1f5f9;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="44" valign="middle">
                    <div style="width:40px;height:40px;border-radius:10px;background-color:#1e3a8a;color:#ffffff;font-weight:800;font-size:15px;line-height:40px;text-align:center;letter-spacing:0.5px;">PF</div>
                  </td>
                  <td valign="middle" style="padding-left:12px;">
                    <div style="font-size:16px;font-weight:700;color:#0f172a;letter-spacing:-0.2px;">Cambodia Print &amp; Frame Pro</div>
                    <div style="font-size:11px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;margin-top:2px;">Security Verification &bull; ការផ្ទៀងផ្ទាត់សុវត្ថិភាព</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:24px 30px 10px 30px;">
              <p style="margin:0 0 8px 0;font-size:15px;font-weight:600;color:#0f172a;">Password Reset Verification Code</p>
              <p style="margin:0 0 14px 0;font-size:13.5px;color:#475569;line-height:1.6;">
                Hello <strong>${safeAccount}</strong>, use the 6-digit verification code below to reset your password.<br>
                <span style="color:#64748b;">សួស្តី! សូមប្រើលេខកូដផ្ទៀងផ្ទាត់ ៦ ខ្ទង់ខាងក្រោម ដើម្បីកំណត់ពាក្យសម្ងាត់របស់អ្នកឡើងវិញ។</span>
              </p>

              <!-- Premium OTP Code Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:18px 0 20px 0;background-color:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;">
                <tr>
                  <td align="center" style="padding:22px 16px 20px 16px;">
                    <div style="font-size:11px;font-weight:700;color:#475569;text-transform:uppercase;letter-spacing:1.4px;margin-bottom:10px;">
                      One-Time Verification Code &bull; លេខកូដ OTP
                    </div>
                    <div style="font-family:'Courier New',Courier,monospace;font-size:36px;font-weight:800;letter-spacing:10px;color:#1e3a8a;line-height:1.2;padding-left:10px;">
                      ${otpCode}
                    </div>
                    <div style="margin-top:12px;">
                      <span style="display:inline-block;background-color:#e0e7ff;color:#1e40af;font-size:11.5px;font-weight:600;padding:4px 12px;border-radius:999px;">
                        Valid for ${ttlMinutes} minutes &bull; មានសុពលភាព ${ttlMinutes} នាទី
                      </span>
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Structured Verification Details -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #e2e8f0;border-radius:10px;margin-bottom:18px;font-size:12.5px;">
                <tr>
                  <td style="padding:10px 14px;color:#64748b;border-bottom:1px solid #f1f5f9;width:44%;">Account / គណនី</td>
                  <td style="padding:10px 14px;color:#0f172a;font-weight:600;border-bottom:1px solid #f1f5f9;text-align:right;">${safeAccount}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;color:#64748b;border-bottom:1px solid #f1f5f9;">Role / តួនាទី</td>
                  <td style="padding:10px 14px;color:#0f172a;font-weight:600;border-bottom:1px solid #f1f5f9;text-align:right;">${safeRole}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;color:#64748b;border-bottom:1px solid #f1f5f9;">Issued At / ម៉ោងផ្ញើ</td>
                  <td style="padding:10px 14px;color:#0f172a;font-weight:600;border-bottom:1px solid #f1f5f9;text-align:right;">${safeIssued}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;color:#64748b;border-bottom:1px solid #f1f5f9;">Expires At / ផុតកំណត់</td>
                  <td style="padding:10px 14px;color:#b91c1c;font-weight:700;border-bottom:1px solid #f1f5f9;text-align:right;">${safeExpires}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;color:#64748b;">Validity / សុពលភាព</td>
                  <td style="padding:10px 14px;color:#0f172a;font-weight:600;text-align:right;">${ttlMinutes} min (max ${maxAttempts} attempts)</td>
                </tr>
              </table>

              <p style="margin:0 0 14px 0;font-size:13px;color:#334155;line-height:1.55;">
                Return to your <strong>Cambodia Print &amp; Frame Pro</strong> sign-in page and enter this 6-digit code before <strong>${safeExpires}</strong>.<br>
                <span style="color:#64748b;">សូមត្រឡប់ទៅផ្ទាំងចូលប្រព័ន្ធ ហើយបញ្ចូលលេខកូដ ៦ ខ្ទង់នេះមុនម៉ោងផុតកំណត់។</span>
              </p>
              ${safeUrl ? `<p style="margin:0 0 14px 0;font-size:13px;color:#334155;">Sign-in page: <a href="${safeUrl}" style="color:#1d4ed8;font-weight:600;">${safeUrl}</a></p>` : ''}

              <!-- Security Notice -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border-left:3px solid #64748b;border-radius:0 6px 6px 0;margin:8px 0 16px 0;">
                <tr>
                  <td style="padding:10px 14px;font-size:12px;color:#475569;line-height:1.55;">
                    <strong>Security Notice:</strong> Never share this verification code with anyone, including staff. If you did not request a password reset, you can safely ignore this email.<br>
                    <span style="color:#64748b;">សូមកុំចែករំលែកលេខកូដ OTP នេះជាមួយអ្នកដទៃឡើយ។ ប្រសិនបើអ្នកមិនបានស្នើសុំកំណត់ពាក្យសម្ងាត់ឡើងវិញទេ សូមមិនបាច់អើពើនឹងអ៊ីមែលនេះទេ។</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:16px 30px 22px 30px;background-color:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;">
              <div style="font-size:12px;font-weight:600;color:#334155;">Cambodia Print &amp; Frame Pro &bull; Enterprise POS &amp; ERP</div>
              <div style="font-size:11px;color:#94a3b8;margin-top:4px;">Phnom Penh, Cambodia &bull; Automated Account Security Notification</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
}

// ============================================================================
// Route Handlers (/api/auth/* & /api/notify/telegram)
// ============================================================================
async function handleAuthStatus(request, env) {
  if (request.method !== 'GET') return jsonResponse(405, { ok: false, error: 'Method not allowed' });
  const configured = Boolean(getSessionSecret(env));
  const setupCodeReady = Boolean(getSetupCode(env));
  const recoveryReady = Boolean(getRecoveryCode(env));
  const googleOAuthReady = Boolean(getGoogleOAuthConfig(env));
  const emailOtpReady = hasEmailOtpProvider(env);
  const telegramOtpReady = hasTelegramProvider(env);
  const sheetsSyncReady = hasSheetsSyncProvider(env);

  if (!configured) {
    return jsonResponse(200, {
      ok: true,
      serverAuth: true,
      configured: false,
      setupCodeReady,
      recoveryReady,
      googleOAuthReady,
      emailOtpReady,
      telegramOtpReady,
      sheetsSyncReady,
      initialized: false,
      authenticated: false,
      user: null,
      message: 'POS_SESSION_SECRET environment variable must be configured (min 32 chars).'
    });
  }

  const users = await loadUsers(env);
  const initialized = users.some(u => u && u.role === 'SUPER_ADMIN' && u.active !== false);
  const session = await verifySessionAsync(request, env, users);
  const activeUser = (session && session.user) ? toPublicUser(session.user) : null;
  let pendingRegistrationsCount = 0;
  if (activeUser && (activeUser.role === 'SUPER_ADMIN' || activeUser.role === 'ADMIN')) {
    const pending = await loadPendingRegistrations(env).catch(() => []);
    pendingRegistrationsCount = pending.filter(r => r && r.status === 'PENDING').length;
  }

  return jsonResponse(200, {
    ok: true,
    serverAuth: true,
    configured: true,
    setupCodeReady,
    recoveryReady,
    googleOAuthReady,
    emailOtpReady,
    telegramOtpReady,
    sheetsSyncReady,
    initialized,
    authenticated: Boolean(activeUser),
    user: activeUser,
    ...(activeUser && (activeUser.role === 'SUPER_ADMIN' || activeUser.role === 'ADMIN') ? { pendingRegistrationsCount } : {})
  });
}

async function handleAuthSetup(request, env) {
  if (request.method !== 'POST') return jsonResponse(405, { ok: false, error: 'Method not allowed' });
  if (!checkSameOrigin(request, env)) return jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
  if (!getSessionSecret(env)) return jsonResponse(503, { ok: false, error: 'Server missing POS_SESSION_SECRET (min 32 chars).' });

  const body = await parseJsonBody(request);
  const mode = String(body.mode || '').trim().toLowerCase();

  // Owner Recovery Mode (POS_RECOVERY_CODE)
  if (mode === 'recover' || body.recoveryCode) {
    const expectedRecovery = getRecoveryCode(env);
    if (!expectedRecovery) {
      return jsonResponse(403, { ok: false, code: 'RECOVERY_DISABLED', error: 'Owner recovery is disabled. Set POS_RECOVERY_CODE to enable.' });
    }
    const recLock = await checkLockout(env, 'owner_recovery');
    if (recLock.locked) {
      return jsonResponse(429, { ok: false, error: `Too many invalid recovery attempts. Try again in ${recLock.remainingSeconds}s.` }, { 'Retry-After': String(recLock.remainingSeconds) });
    }
    const providedRec = String(body.recoveryCode || '').trim();
    if (!providedRec || !constantTimeEquals(providedRec, expectedRecovery)) {
      const fail = await recordFailure(env, 'owner_recovery');
      return jsonResponse(403, { ok: false, error: fail.locked ? `Invalid recovery code. Locked for ${fail.remainingSeconds}s.` : 'Invalid POS_RECOVERY_CODE.' });
    }
    const userCheck = validateUsername(body.username || 'superadmin');
    if (!userCheck.valid) return jsonResponse(400, { ok: false, error: userCheck.error });
    const cleanPass = String(body.password || '').trim();
    const passCheck = validateNewSecret(cleanPass);
    if (!passCheck.valid) return jsonResponse(400, { ok: false, error: passCheck.error });

    const users = await loadUsers(env);
    const conflict = users.find(u => u && u.role !== 'SUPER_ADMIN' && String(u.username || '').toLowerCase() === userCheck.username);
    if (conflict) return jsonResponse(409, { ok: false, error: `Username "${userCheck.username}" is already used by another account.` });

    let superIdx = users.findIndex(u => u && u.role === 'SUPER_ADMIN');
    const nowIso = new Date().toISOString();
    const displayName = String(body.name || (superIdx !== -1 ? users[superIdx].name : 'Super Admin')).trim().slice(0, 80) || 'Super Admin';
    const email = String(body.email !== undefined ? body.email : (superIdx !== -1 ? users[superIdx].email : '')).trim().slice(0, 120);
    let oldUsername = '';
    const pwHash = await hashPassword(cleanPass);

    if (superIdx === -1) {
      users.push({
        id: `usr_${randomHex(8)}`,
        username: userCheck.username,
        name: displayName,
        email,
        role: 'SUPER_ADMIN',
        password_hash: pwHash,
        active: true,
        token_version: 1,
        created_at: nowIso,
        updated_at: nowIso
      });
      superIdx = users.length - 1;
    } else {
      oldUsername = String(users[superIdx].username || '').trim().toLowerCase();
      users[superIdx] = {
        ...users[superIdx],
        username: userCheck.username,
        name: displayName,
        email,
        role: 'SUPER_ADMIN',
        password_hash: pwHash,
        active: true,
        token_version: (Number(users[superIdx].token_version) || 1) + 1,
        updated_at: nowIso
      };
    }

    await saveUsers(env, users);
    await clearFailures(env, 'owner_recovery');
    await clearFailures(env, `login:${userCheck.username}`);
    if (oldUsername && oldUsername !== userCheck.username) await clearFailures(env, `login:${oldUsername}`);

    const activeSuper = users[superIdx];
    await notifyPasswordChangedTelegram(env, {
      targetUser: activeSuper,
      actorUser: null,
      method: 'Owner Recovery (POS_RECOVERY_CODE)'
    });
    const { token, ttl } = await signSession(activeSuper, env);
    return jsonResponse(
      200,
      { ok: true, recovered: true, user: toPublicUser(activeSuper), message: 'Super Admin recovered! Remove POS_RECOVERY_CODE now.' },
      { 'Set-Cookie': buildSessionCookie(token, ttl, request) }
    );
  }

  // First-Time Super Admin Bootstrap (POS_SETUP_CODE)
  const expectedSetupCode = getSetupCode(env);
  if (!expectedSetupCode) return jsonResponse(503, { ok: false, error: 'Server missing POS_SETUP_CODE (min 12 chars).' });

  const lock = await checkLockout(env, 'setup_bootstrap');
  if (lock.locked) {
    return jsonResponse(429, { ok: false, error: `Too many invalid setup attempts. Try again in ${lock.remainingSeconds}s.` }, { 'Retry-After': String(lock.remainingSeconds) });
  }

  const users = await loadUsers(env);
  if (users.some(u => u && u.role === 'SUPER_ADMIN' && u.active !== false)) {
    return jsonResponse(409, { ok: false, code: 'ALREADY_INITIALIZED', error: 'Super Admin account already exists. One-time setup is permanently disabled.' });
  }

  const providedCode = String(body.setupCode || '').trim();
  if (!providedCode || !constantTimeEquals(providedCode, expectedSetupCode)) {
    const fail = await recordFailure(env, 'setup_bootstrap');
    return jsonResponse(403, { ok: false, error: fail.locked ? `Invalid setup code. Locked for ${fail.remainingSeconds}s.` : 'Invalid POS_SETUP_CODE.' });
  }

  const userCheck = validateUsername(body.username);
  if (!userCheck.valid) return jsonResponse(400, { ok: false, error: userCheck.error });

  const cleanPassword = String(body.password || '').trim();
  const passCheck = validateNewSecret(cleanPassword);
  if (!passCheck.valid) return jsonResponse(400, { ok: false, error: passCheck.error });

  const newSuperAdmin = {
    id: `usr_${randomHex(8)}`,
    username: userCheck.username,
    name: String(body.name || 'Super Admin').trim().slice(0, 80) || 'Super Admin',
    email: String(body.email || '').trim().slice(0, 120),
    role: 'SUPER_ADMIN',
    password_hash: await hashPassword(cleanPassword),
    active: true,
    token_version: 1,
    created_at: new Date().toISOString()
  };

  users.push(newSuperAdmin);
  await saveUsers(env, users);
  await clearFailures(env, 'setup_bootstrap');

  const { token, ttl } = await signSession(newSuperAdmin, env);
  return jsonResponse(
    201,
    { ok: true, user: toPublicUser(newSuperAdmin), message: 'First Super Admin created successfully. Remove POS_SETUP_CODE now.' },
    { 'Set-Cookie': buildSessionCookie(token, ttl, request) }
  );
}

async function handleAuthLogin(request, env) {
  if (request.method !== 'POST') return jsonResponse(405, { ok: false, error: 'Method not allowed' });
  if (!checkSameOrigin(request, env)) return jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
  if (!getSessionSecret(env)) return jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });

  const body = await parseJsonBody(request);
  const identifier = String(body.username || body.identifier || '').trim().toLowerCase();
  const rawPassword = String(body.password || '');
  const trimmedPassword = rawPassword.trim();
  if (!identifier || !trimmedPassword) {
    return jsonResponse(400, { ok: false, error: 'Username and password are required.' });
  }

  const users = await loadUsers(env);
  const user = users.find(u => u && (
    String(u.username || '').trim().toLowerCase() === identifier ||
    (u.email && String(u.email).trim().toLowerCase() === identifier)
  ));

  if (!user) {
    const pendingRegs = await loadPendingRegistrations(env).catch(() => []);
    const matchedReg = pendingRegs.find(r => r && (
      String(r.username || '').trim().toLowerCase() === identifier ||
      (r.email && String(r.email).trim().toLowerCase() === identifier)
    ));
    if (matchedReg && matchedReg.status === 'PENDING') {
      const regPassOk = matchedReg.password_hash
        ? (await verifyPassword(rawPassword, matchedReg.password_hash) ||
           (trimmedPassword !== rawPassword && await verifyPassword(trimmedPassword, matchedReg.password_hash)))
        : false;
      if (regPassOk || matchedReg.auth_provider === 'google') {
        return jsonResponse(403, { ok: false, code: 'ACCOUNT_PENDING_APPROVAL', error: 'Your account registration is waiting for Super Admin approval on the Dashboard.' });
      }
    }
    if (matchedReg && matchedReg.status === 'REJECTED') {
      return jsonResponse(403, { ok: false, code: 'ACCOUNT_REJECTED', error: 'Your registration request was not approved by Super Admin.' });
    }
  }

  if (user && user.active !== false && user.auth_provider === 'google' && !user.password_hash) {
    return jsonResponse(400, { ok: false, code: 'GOOGLE_ACCOUNT_ONLY', error: 'This account uses Google Sign-In. Please click "Continue with Google Mail".' });
  }

  const userPolicy = sanitizeAttemptPolicy(user || {});
  const canonicalKey = user ? String(user.username || identifier).trim().toLowerCase() : identifier;
  const scope = `login:${canonicalKey}`;
  const lock = await checkLockout(env, scope, userPolicy);
  if (lock.locked) {
    return jsonResponse(
      429,
      {
        ok: false,
        code: 'LOCKED_OUT',
        attemptsUsed: lock.maxAttempts,
        maxAttempts: lock.maxAttempts,
        remainingAttempts: 0,
        remainingSeconds: lock.remainingSeconds,
        error: `Account temporarily locked due to too many wrong password attempts. Try again in ${lock.remainingSeconds}s.`
      },
      { 'Retry-After': String(lock.remainingSeconds) }
    );
  }

  const hashToCheck = (user && user.password_hash) ? user.password_hash : await getDummyHash();
  const passwordMatches = (await verifyPassword(rawPassword, hashToCheck)) ||
    (trimmedPassword !== rawPassword && await verifyPassword(trimmedPassword, hashToCheck));
  const valid = passwordMatches && Boolean(user && user.active !== false);

  if (!valid) {
    const fail = await recordFailure(env, scope, userPolicy);
    return jsonResponse(
      fail.locked ? 429 : 401,
      {
        ok: false,
        code: fail.locked ? 'LOCKED_OUT' : 'INVALID_CREDENTIALS',
        attemptsUsed: fail.attemptsUsed,
        maxAttempts: fail.maxAttempts,
        remainingAttempts: fail.remainingAttempts,
        remainingSeconds: fail.remainingSeconds,
        error: fail.locked
          ? `Too many failed attempts (${fail.attemptsUsed}/${fail.maxAttempts}). Account locked for ${fail.remainingSeconds}s.`
          : `Invalid username or password. (${fail.remainingAttempts} of ${fail.maxAttempts} attempts remaining)`
      },
      fail.locked ? { 'Retry-After': String(fail.remainingSeconds) } : {}
    );
  }

  await clearFailures(env, scope);
  const { token, ttl } = await signSession(user, env);
  return jsonResponse(200, { ok: true, user: toPublicUser(user) }, { 'Set-Cookie': buildSessionCookie(token, ttl, request) });
}

async function handleAuthLogout(request, env) {
  if (request.method !== 'POST') return jsonResponse(405, { ok: false, error: 'Method not allowed' });
  if (!checkSameOrigin(request, env)) return jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
  const payload = await verifySessionToken(request, env);
  if (payload && payload.jti) {
    await revokeSessionJti(env, payload.jti, payload.exp).catch(() => {});
  }
  return jsonResponse(200, { ok: true, authenticated: false }, { 'Set-Cookie': buildClearSessionCookie(request) });
}

async function handleAuthRegister(request, env) {
  if (request.method !== 'POST') return jsonResponse(405, { ok: false, error: 'Method not allowed' });
  if (!checkSameOrigin(request, env)) return jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
  if (!getSessionSecret(env)) return jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });

  const lock = await checkLockout(env, 'register_submit', { maxAttempts: 10, lockoutSeconds: 300 });
  if (lock.locked) {
    return jsonResponse(429, { ok: false, code: 'RATE_LIMITED', error: `Too many registration requests. Try again in ${lock.remainingSeconds}s.` }, { 'Retry-After': String(lock.remainingSeconds) });
  }

  const body = await parseJsonBody(request);
  const name = String(body.name || '').trim().slice(0, 80);
  if (name.length < 2) return jsonResponse(400, { ok: false, error: 'Full name must be at least 2 characters.' });

  const uCheck = validateUsername(body.username);
  if (!uCheck.valid) return jsonResponse(400, { ok: false, error: uCheck.error });

  const eCheck = validateEmail(body.email);
  if (!eCheck.valid) return jsonResponse(400, { ok: false, error: eCheck.error });

  const cleanPassword = String(body.password || '').trim();
  const pwCheck = validateNewSecret(cleanPassword);
  if (!pwCheck.valid) return jsonResponse(400, { ok: false, error: pwCheck.error });

  const rawRole = String(body.requested_role || body.role || 'CASHIER').trim().toUpperCase();
  const requestedRole = SELF_REGISTER_ROLES.has(rawRole) ? rawRole : 'CASHIER';

  const users = await loadUsers(env);
  if (!users.some(u => u && u.role === 'SUPER_ADMIN' && u.active !== false)) {
    return jsonResponse(503, { ok: false, error: 'System is not initialized yet. Ask the owner to complete First-Time Super Admin Setup first.' });
  }
  if (users.some(u => u && String(u.username || '').toLowerCase() === uCheck.username)) {
    await recordFailure(env, 'register_submit', { maxAttempts: 10, lockoutSeconds: 300 });
    return jsonResponse(409, { ok: false, code: 'USERNAME_TAKEN', error: 'This username is already registered.' });
  }
  if (users.some(u => u && u.email && String(u.email).toLowerCase() === eCheck.email)) {
    await recordFailure(env, 'register_submit', { maxAttempts: 10, lockoutSeconds: 300 });
    return jsonResponse(409, { ok: false, code: 'EMAIL_TAKEN', error: 'This email is already registered.' });
  }

  const regs = await loadPendingRegistrations(env);
  if (regs.some(r => r && r.status === 'PENDING' && (String(r.username || '').toLowerCase() === uCheck.username || String(r.email || '').toLowerCase() === eCheck.email))) {
    return jsonResponse(409, { ok: false, code: 'ALREADY_PENDING', error: 'A registration request with this username or email is already waiting for Super Admin approval.' });
  }

  const registration = {
    id: `reg_${randomHex(8)}`,
    username: uCheck.username,
    name,
    email: eCheck.email,
    requested_role: requestedRole,
    auth_provider: 'password',
    google_sub: null,
    password_hash: await hashPassword(cleanPassword),
    status: 'PENDING',
    created_at: new Date().toISOString(),
    reviewed_by: null,
    reviewed_at: null,
    reject_reason: ''
  };
  regs.push(registration);
  await savePendingRegistrations(env, regs);

  await sendTelegramMessage(env, [
    `🆕 <b>[NEW STAFF REGISTRATION] Cambodia Print &amp; Frame Pro</b>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `👤 <b>Name / ឈ្មោះ:</b> ${name.replace(/[<>&]/g, '')}`,
    `🆔 <b>Username:</b> @${uCheck.username}`,
    `📧 <b>Email:</b> ${eCheck.email}`,
    `🛡️ <b>Requested Role:</b> ${requestedRole}`,
    `⏳ <b>Status:</b> Waiting for Super Admin approval on Dashboard`,
    `━━━━━━━━━━━━━━━━━━━━`
  ].join('\n')).catch(() => {});

  return jsonResponse(201, {
    ok: true,
    status: 'PENDING',
    registration: toPublicRegistration(registration),
    message: 'Registration submitted! Please wait for Super Admin approval on the Dashboard before signing in.'
  });
}

async function handleAuthUsers(request, env) {
  if (!getSessionSecret(env)) return jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });

  const users = await loadUsers(env);
  const session = await verifySessionAsync(request, env, users);
  if (!session) return jsonResponse(401, { ok: false, error: 'Authentication required.' });
  if (session.role !== 'SUPER_ADMIN' && session.role !== 'ADMIN') {
    return jsonResponse(403, { ok: false, error: 'Administrator permission required.' });
  }
  const actor = session.user;

  if (request.method === 'GET') {
    const lockouts = await getAllLockouts(env);
    const pendingRegistrations = (await loadPendingRegistrations(env).catch(() => []))
      .map(toPublicRegistration)
      .filter(Boolean)
      .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));

    return jsonResponse(200, {
      ok: true,
      users: users.map(u => {
        const pub = toPublicUser(u);
        const lockRaw = lockouts[`login:${String(u.username || '').toLowerCase()}`];
        const maxAtt = pub.max_login_attempts;
        const lockInfo = lockRaw
          ? { ...lockRaw, maxAttempts: maxAtt, remainingAttempts: lockRaw.locked ? 0 : Math.max(0, maxAtt - (lockRaw.attemptsUsed || 0)) }
          : { locked: false, remainingSeconds: 0, attemptsUsed: 0, maxAttempts: maxAtt, remainingAttempts: maxAtt };
        return { ...pub, loginSecurity: lockInfo };
      }),
      pendingRegistrations
    });
  }

  if (!checkSameOrigin(request, env)) return jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });

  if (request.method === 'POST') {
    const body = await parseJsonBody(request);
    const action = String(body.action || '').toLowerCase();

    if (action === 'revoke_all_sessions') {
      if (actor.role !== 'SUPER_ADMIN') return jsonResponse(403, { ok: false, error: 'Only Super Admin can revoke all sessions.' });
      const revokedAt = await revokeAllSessions(env);
      return jsonResponse(200, { ok: true, revokedAll: true, revokedBeforeSec: revokedAt });
    }

    if (action === 'approve_registration') {
      if (actor.role !== 'SUPER_ADMIN') return jsonResponse(403, { ok: false, error: 'Only Super Admin can approve new account registrations.' });
      const regId = String(body.registrationId || body.id || '').trim();
      if (!regId) return jsonResponse(400, { ok: false, error: 'registrationId is required.' });
      const regs = await loadPendingRegistrations(env);
      const rIdx = regs.findIndex(r => r && r.id === regId);
      if (rIdx === -1) return jsonResponse(404, { ok: false, error: 'Registration request not found.' });
      const reg = regs[rIdx];
      if (reg.status !== 'PENDING') return jsonResponse(409, { ok: false, error: `Registration is already ${reg.status}.` });

      let assignedRole = String(body.role || reg.requested_role || 'CASHIER').trim().toUpperCase();
      if (assignedRole === 'STOCK_MANAGER') assignedRole = 'INVENTORY_STAFF';
      if (!VALID_ROLES.has(assignedRole) || assignedRole === 'SUPER_ADMIN') {
        return jsonResponse(400, { ok: false, error: 'Invalid role for approved registration.' });
      }
      if (users.some(u => u && String(u.username || '').toLowerCase() === String(reg.username || '').toLowerCase())) {
        return jsonResponse(409, { ok: false, error: `Username "${reg.username}" already exists in active staff.` });
      }
      if (reg.email && users.some(u => u && u.email && String(u.email).toLowerCase() === String(reg.email).toLowerCase())) {
        return jsonResponse(409, { ok: false, error: `Email "${reg.email}" already exists in active staff.` });
      }

      const nowIso = new Date().toISOString();
      const newUser = {
        id: `usr_${randomHex(8)}`,
        username: reg.username,
        name: reg.name,
        email: reg.email || '',
        role: assignedRole,
        auth_provider: reg.auth_provider || 'password',
        google_sub: reg.google_sub || null,
        password_hash: reg.password_hash || null,
        max_login_attempts: 5,
        lockout_seconds: 60,
        token_version: 1,
        active: true,
        approved_by: actor.username,
        approved_at: nowIso,
        created_at: nowIso
      };
      users.push(newUser);
      await saveUsers(env, users);

      regs[rIdx] = { ...reg, password_hash: null, status: 'APPROVED', approved_role: assignedRole, reviewed_by: actor.username, reviewed_at: nowIso };
      await savePendingRegistrations(env, regs);

      sendTelegramMessage(env, [
        `✅ <b>[ACCOUNT APPROVED] Cambodia Print &amp; Frame Pro</b>`,
        `👤 <b>Staff:</b> ${String(newUser.name || '').replace(/[<>&]/g, '')} (@${String(newUser.username || '').replace(/[<>&]/g, '')})`,
        `🛡️ <b>Role:</b> ${assignedRole}`,
        `🔑 <b>Login Type:</b> ${newUser.auth_provider === 'google' ? 'Google Mail' : 'Password / PIN'}`,
        `👮 <b>Approved by:</b> @${String(actor.username || '').replace(/[<>&]/g, '')}`
      ].join('\n')).catch(() => {});

      return jsonResponse(200, { ok: true, approved: true, user: toPublicUser(newUser), registration: toPublicRegistration(regs[rIdx]) });
    }

    if (action === 'reject_registration') {
      if (actor.role !== 'SUPER_ADMIN') return jsonResponse(403, { ok: false, error: 'Only Super Admin can reject account registrations.' });
      const regId = String(body.registrationId || body.id || '').trim();
      if (!regId) return jsonResponse(400, { ok: false, error: 'registrationId is required.' });
      const regs = await loadPendingRegistrations(env);
      const rIdx = regs.findIndex(r => r && r.id === regId);
      if (rIdx === -1) return jsonResponse(404, { ok: false, error: 'Registration request not found.' });
      const reg = regs[rIdx];
      if (reg.status !== 'PENDING') return jsonResponse(409, { ok: false, error: `Registration is already ${reg.status}.` });
      regs[rIdx] = {
        ...reg,
        password_hash: null,
        status: 'REJECTED',
        reject_reason: String(body.reason || 'Declined by Super Admin').trim().slice(0, 200),
        reviewed_by: actor.username,
        reviewed_at: new Date().toISOString()
      };
      await savePendingRegistrations(env, regs);
      return jsonResponse(200, { ok: true, rejected: true, registration: toPublicRegistration(regs[rIdx]) });
    }

    if (action === 'unlock') {
      const targetUsername = String(body.username || '').trim().toLowerCase();
      if (!targetUsername) return jsonResponse(400, { ok: false, error: 'Username is required to unlock.' });
      const target = users.find(u => String(u.username || '').toLowerCase() === targetUsername);
      if (target && target.role === 'SUPER_ADMIN' && actor.role !== 'SUPER_ADMIN') {
        return jsonResponse(403, { ok: false, error: 'Only Super Admin can unlock a Super Admin account.' });
      }
      await clearFailures(env, `login:${targetUsername}`);
      return jsonResponse(200, { ok: true, unlocked: true, username: targetUsername });
    }

    let role = String(body.role || 'CASHIER').trim().toUpperCase();
    if (role === 'STOCK_MANAGER') role = 'INVENTORY_STAFF';
    if (!VALID_ROLES.has(role)) return jsonResponse(400, { ok: false, error: 'Invalid staff role.' });
    if (role === 'SUPER_ADMIN' && actor.role !== 'SUPER_ADMIN') {
      return jsonResponse(403, { ok: false, error: 'Only Super Admin can manage Super Admin accounts.' });
    }

    const existingIdx = body.id ? users.findIndex(u => u.id === body.id) : -1;
    if (existingIdx !== -1) {
      const target = users[existingIdx];
      if (target.role === 'SUPER_ADMIN' && actor.role !== 'SUPER_ADMIN') {
        return jsonResponse(403, { ok: false, error: 'Only Super Admin can modify a Super Admin account.' });
      }
      const activeSuperAdmins = users.filter(u => u.role === 'SUPER_ADMIN' && u.active !== false);
      if (target.role === 'SUPER_ADMIN' && activeSuperAdmins.length <= 1 && (role !== 'SUPER_ADMIN' || body.active === false)) {
        return jsonResponse(409, { ok: false, error: 'Cannot demote or deactivate the last active Super Admin.' });
      }
      let changed = false;
      let passwordChanged = false;
      if (body.password) {
        const cleanPw = String(body.password).trim();
        const pwCheck = validateStaffSecret(cleanPw, role);
        if (!pwCheck.valid) return jsonResponse(400, { ok: false, error: pwCheck.error });
        target.password_hash = await hashPassword(cleanPw);
        changed = true;
        passwordChanged = true;
      }
      target.name = String(body.name || target.name).trim().slice(0, 80);
      target.email = String(body.email !== undefined ? body.email : target.email || '').trim().slice(0, 120);
      if (target.role !== role) changed = true;
      target.role = role;
      if (body.active !== undefined) {
        if (Boolean(body.active) !== (target.active !== false)) changed = true;
        target.active = Boolean(body.active);
      }
      if (changed) target.token_version = (Number(target.token_version) || 1) + 1;
      if (body.max_login_attempts !== undefined || body.lockout_seconds !== undefined) {
        const policy = sanitizeAttemptPolicy({
          max_login_attempts: body.max_login_attempts !== undefined ? body.max_login_attempts : target.max_login_attempts,
          lockout_seconds: body.lockout_seconds !== undefined ? body.lockout_seconds : target.lockout_seconds
        });
        target.max_login_attempts = policy.maxAttempts;
        target.lockout_seconds = policy.lockoutSeconds;
      }
      target.updated_at = new Date().toISOString();
      users[existingIdx] = target;
      await saveUsers(env, users);
      if (passwordChanged) {
        await notifyPasswordChangedTelegram(env, {
          targetUser: target,
          actorUser: actor,
          method: 'Admin Staff Management Update'
        });
      }
      return jsonResponse(200, { ok: true, user: toPublicUser(target) });
    }

    const uCheck = validateUsername(body.username);
    if (!uCheck.valid) return jsonResponse(400, { ok: false, error: uCheck.error });
    if (users.some(u => u.username === uCheck.username)) return jsonResponse(409, { ok: false, error: 'Username already exists.' });
    const cleanNewPw = String(body.password || '').trim();
    const pwCheck = validateStaffSecret(cleanNewPw, role);
    if (!pwCheck.valid) return jsonResponse(400, { ok: false, error: pwCheck.error });

    const newPolicy = sanitizeAttemptPolicy(body);
    const created = {
      id: `usr_${randomHex(8)}`,
      username: uCheck.username,
      name: String(body.name || uCheck.username).trim().slice(0, 80),
      email: String(body.email || '').trim().slice(0, 120),
      role,
      password_hash: await hashPassword(cleanNewPw),
      max_login_attempts: newPolicy.maxAttempts,
      lockout_seconds: newPolicy.lockoutSeconds,
      token_version: 1,
      active: true,
      created_at: new Date().toISOString()
    };
    users.push(created);
    await saveUsers(env, users);
    return jsonResponse(201, { ok: true, user: toPublicUser(created) });
  }

  if (request.method === 'DELETE') {
    const body = await parseJsonBody(request);
    const id = String(body.id || '').trim();
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return jsonResponse(404, { ok: false, error: 'User not found.' });
    const target = users[idx];
    if (target.role === 'SUPER_ADMIN') {
      if (actor.role !== 'SUPER_ADMIN') return jsonResponse(403, { ok: false, error: 'Only Super Admin can remove a Super Admin.' });
      if (users.filter(u => u.role === 'SUPER_ADMIN' && u.active !== false).length <= 1) {
        return jsonResponse(409, { ok: false, error: 'Cannot remove the last active Super Admin.' });
      }
    }
    users.splice(idx, 1);
    await saveUsers(env, users);
    return jsonResponse(200, { ok: true, removedId: id });
  }

  return jsonResponse(405, { ok: false, error: 'Method not allowed' });
}

function pruneExpiredResets(map) {
  const now = Date.now();
  const out = {};
  for (const key of Object.keys(map || {})) {
    const rec = map[key];
    if (!rec) continue;
    if (Math.max(Number(rec.expiresAt || 0), Number(rec.verifyExpiresAt || 0)) > now) out[key] = rec;
  }
  return out;
}

async function handleAuthReset(request, env) {
  if (request.method !== 'POST') return jsonResponse(405, { ok: false, error: 'Method not allowed' });
  if (!checkSameOrigin(request, env)) return jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
  const secret = getSessionSecret(env);
  if (!secret) return jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });

  const body = await parseJsonBody(request);
  const step = String(body.step || '').trim().toLowerCase();
  const identifier = String(body.identifier || body.username || body.email || '').trim().toLowerCase();
  if (!identifier) return jsonResponse(400, { ok: false, error: 'Username or email is required.' });

  const users = await loadUsers(env);
  const user = users.find(u => u && u.active !== false && (
    String(u.username || '').toLowerCase() === identifier ||
    (u.email && String(u.email).toLowerCase() === identifier)
  ));

  if (step === 'request') {
    const rateScope = `reset_req:${identifier}`;
    const lock = await checkLockout(env, rateScope, { maxAttempts: 5, lockoutSeconds: 300 });
    if (lock.locked) {
      return jsonResponse(429, { ok: false, code: 'RATE_LIMITED', remainingSeconds: lock.remainingSeconds, error: `Too many reset requests. Try again in ${lock.remainingSeconds}s.` }, { 'Retry-After': String(lock.remainingSeconds) });
    }

    const requestedChannel = String(body.channel || 'auto').trim().toLowerCase();
    const wantEmail = requestedChannel === 'email' || requestedChannel === 'auto' || requestedChannel === 'both';
    const wantTelegram = requestedChannel === 'telegram' || requestedChannel === 'auto' || requestedChannel === 'both';

    const hasResend = Boolean(String(env.RESEND_API_KEY || '').trim());
    const hasBrevo = Boolean(String(env.BREVO_API_KEY || '').trim() && String(env.BREVO_SENDER_EMAIL || '').trim());
    const hasGas = Boolean(String(env.GOOGLE_APPS_SCRIPT_URL || '').trim() && String(env.GOOGLE_APPS_SCRIPT_TOKEN || env.POS_SYNC_TOKEN || '').trim());
    const hasAnyEmail = hasResend || hasBrevo || hasGas;
    const hasTg = hasTelegramProvider(env);

    if (requestedChannel === 'email' && !hasAnyEmail) {
      return jsonResponse(503, { ok: false, code: 'EMAIL_NOT_CONFIGURED', error: 'Email OTP delivery is not configured on the server yet.' });
    }
    if (requestedChannel === 'telegram' && !hasTg) {
      return jsonResponse(503, { ok: false, code: 'DELIVERY_NOT_CONFIGURED', error: 'Telegram OTP delivery is not configured on the server yet.' });
    }
    if (!hasAnyEmail && !hasTg) {
      return jsonResponse(503, { ok: false, code: 'DELIVERY_NOT_CONFIGURED', error: 'No OTP delivery channel is configured on the server yet.' });
    }

    if (!user) {
      await recordFailure(env, rateScope, { maxAttempts: 5, lockoutSeconds: 300 });
      return jsonResponse(404, { ok: false, code: 'ACCOUNT_NOT_FOUND', error: 'Account not found. Check your username or email.' });
    }

    const fallbackEmail = String(env.POS_ADMIN_EMAIL || '').trim();
    const targetEmail = String(user.email || (identifier.includes('@') ? identifier : fallbackEmail)).trim();
    if (requestedChannel === 'email' && !targetEmail) {
      return jsonResponse(400, { ok: false, code: 'NO_RECOVERY_EMAIL', error: 'No recovery email is saved on this account.' });
    }

    const otpCode = randomOtp6();
    const issuedAt = Date.now();
    const expiresAt = issuedAt + OTP_TTL_MS;
    const ttlMinutes = Math.round(OTP_TTL_MS / 60000);
    const issuedAtText = formatPhnomPenhTime(issuedAt);
    const expiresAtText = formatPhnomPenhTime(expiresAt);
    const resets = pruneExpiredResets(await loadPasswordResets(env));
    resets[user.id] = {
      userId: user.id,
      username: user.username,
      otpHash: await hmacDigestHex(secret, `${user.id}:${otpCode}`),
      expiresAt,
      attemptsLeft: MAX_OTP_ATTEMPTS,
      verified: false,
      verifyTokenHash: null,
      verifyExpiresAt: 0,
      createdAt: issuedAt
    };
    await savePasswordResets(env, resets);

    const reqUrl = new URL(request.url);
    const otpInputUrl = `${reqUrl.origin}/#input-otp`;
    const accountLabel = `${user.name} (@${user.username})`;
    const subject = 'Verification code for Cambodia Print & Frame Pro';
    const plainText = [
      `Cambodia Print & Frame Pro — Security Verification`,
      ``,
      `Hello ${accountLabel} (${user.role}),`,
      `Use this 6-digit verification code to reset your password:`,
      `Verification Code (OTP): ${otpCode}`,
      ``,
      `Issued At: ${issuedAtText}`,
      `Expires At: ${expiresAtText}`,
      `Validity: ${ttlMinutes} minutes (maximum ${MAX_OTP_ATTEMPTS} attempts)`,
      ``,
      `Return to your Cambodia Print & Frame Pro sign-in page and enter this code before it expires.`,
      ...(isCustomPublicDomain(otpInputUrl) ? [`Sign-in page: ${otpInputUrl}`] : []),
      ``,
      `Security Notice: Never share this verification code with anyone. If you did not request a password reset, you can safely ignore this email.`
    ].join('\n');
    const emailHtml = buildOtpEmailHtml({
      accountLabel,
      role: user.role,
      otpCode,
      otpInputUrl,
      issuedAtText,
      expiresAtText,
      ttlMinutes,
      maxAttempts: MAX_OTP_ATTEMPTS
    });
    const tgHtml = [
      `<b>Cambodia Print &amp; Frame Pro</b>`,
      `<i>Security Verification / ការផ្ទៀងផ្ទាត់សុវត្ថិភាព</i>`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 <b>Account / គណនី:</b> ${String(user.name || '').replace(/[<>&]/g, '')} (@${String(user.username || '').replace(/[<>&]/g, '')})`,
      `🛡️ <b>Role / តួនាទី:</b> ${String(user.role || '')}`,
      targetEmail ? `📧 <b>Email:</b> ${maskEmail(targetEmail)}` : '',
      `🕒 <b>Issued / ម៉ោងផ្ញើ:</b> ${issuedAtText}`,
      `⏰ <b>Expires / ផុតកំណត់:</b> ${expiresAtText} (${ttlMinutes} min / ${ttlMinutes} នាទី)`,
      ``,
      `<blockquote><b>Verification Code (OTP):</b> <code>${otpCode}</code>\n<i>Valid for ${ttlMinutes} minutes (max ${MAX_OTP_ATTEMPTS} attempts)</i></blockquote>`,
      `🔗 <b>Enter OTP / បញ្ចូលកូដ:</b> ${otpInputUrl}`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `<i>Never share this OTP code with anyone. / សូមកុំចែករំលែកលេខកូដនេះជាមួយអ្នកដទៃ។</i>`
    ].filter(Boolean).join('\n');

    const deliveredChannels = [];
    const emailErrors = [];
    if (wantEmail && hasAnyEmail && targetEmail) {
      let sent = false;
      if (hasResend && !sent) {
        const r = await dispatchResendEmail(env, { toEmail: targetEmail, subject, text: plainText, html: emailHtml });
        if (r.ok) { deliveredChannels.push('email'); sent = true; } else if (r.detail) emailErrors.push(`Resend: ${r.detail}`);
      }
      if (hasBrevo && !sent) {
        const b = await dispatchBrevoEmail(env, { toEmail: targetEmail, subject, text: plainText, html: emailHtml });
        if (b.ok) { deliveredChannels.push('email'); sent = true; } else if (b.detail) emailErrors.push(`Brevo: ${b.detail}`);
      }
      if (hasGas && !sent) {
        const g = await dispatchGasEmail(env, { toEmail: targetEmail, subject, text: plainText, html: emailHtml, accountLabel });
        if (g.ok) { deliveredChannels.push('google_sheets_email'); sent = true; } else if (g.detail) emailErrors.push(`Apps Script Mail: ${g.detail}`);
      }
    }
    const emailErr = emailErrors.join(' | ');

    let tgRes = { ok: false, detail: '' };
    if (wantTelegram && hasTg) {
      tgRes = await sendTelegramMessage(env, tgHtml);
      if (tgRes.ok) deliveredChannels.push('telegram');
    }

    if (deliveredChannels.length === 0) {
      return jsonResponse(502, {
        ok: false,
        code: 'OTP_DELIVERY_FAILED',
        error: `Could not deliver OTP.${emailErr ? ` ${emailErr}.` : ''}${tgRes.detail ? ` Telegram: ${tgRes.detail}.` : ''}`
      });
    }

    return jsonResponse(200, {
      ok: true,
      user: toPublicUser(user),
      maskedEmail: maskEmail(targetEmail),
      channels: deliveredChannels,
      expiresInSeconds: Math.floor(OTP_TTL_MS / 1000)
    });
  }

  if (step === 'verify') {
    const otp = String(body.otp || '').replace(/\D/g, '').trim();
    if (otp.length !== 6) return jsonResponse(400, { ok: false, error: 'Please enter the 6-digit verification code.' });
    if (!user) return jsonResponse(400, { ok: false, code: 'INVALID_OTP', error: 'Invalid or expired verification code.' });

    const resets = pruneExpiredResets(await loadPasswordResets(env));
    const rec = resets[user.id];
    if (!rec || Date.now() > Number(rec.expiresAt || 0)) {
      delete resets[user.id];
      await savePasswordResets(env, resets);
      return jsonResponse(400, { ok: false, code: 'OTP_EXPIRED', error: 'Verification code has expired. Please request a new code.' });
    }

    const expectedHash = await hmacDigestHex(secret, `${user.id}:${otp}`);
    if (!constantTimeEquals(expectedHash, String(rec.otpHash || ''))) {
      rec.attemptsLeft = Math.max(0, Number(rec.attemptsLeft || 1) - 1);
      if (rec.attemptsLeft <= 0) {
        delete resets[user.id];
        await savePasswordResets(env, resets);
        return jsonResponse(429, { ok: false, code: 'OTP_INVALIDATED', attemptsLeft: 0, error: 'Too many invalid attempts. Please request a new code.' });
      }
      resets[user.id] = rec;
      await savePasswordResets(env, resets);
      return jsonResponse(401, { ok: false, code: 'INVALID_OTP', attemptsLeft: rec.attemptsLeft, error: `Invalid verification code. (${rec.attemptsLeft} attempts remaining)` });
    }

    const verificationToken = `vtok_${randomHex(24)}`;
    rec.verified = true;
    rec.otpHash = null;
    rec.verifyTokenHash = await hmacDigestHex(secret, `${user.id}:${verificationToken}`);
    rec.verifyExpiresAt = Date.now() + VERIFY_TOKEN_TTL_MS;
    resets[user.id] = rec;
    await savePasswordResets(env, resets);
    return jsonResponse(200, { ok: true, verified: true, verificationToken, user: toPublicUser(user) });
  }

  if (step === 'complete') {
    const verificationToken = String(body.verificationToken || '').trim();
    const newPassword = String(body.newPassword || '').trim();
    if (!verificationToken || !newPassword) return jsonResponse(400, { ok: false, error: 'Verification token and new password are required.' });
    if (!user) return jsonResponse(400, { ok: false, error: 'Invalid password reset session.' });

    const pwCheck = validateStaffSecret(newPassword, user.role);
    if (!pwCheck.valid) return jsonResponse(400, { ok: false, error: pwCheck.error });

    const resets = pruneExpiredResets(await loadPasswordResets(env));
    const rec = resets[user.id];
    if (!rec || !rec.verified || !rec.verifyTokenHash || Date.now() > Number(rec.verifyExpiresAt || 0)) {
      delete resets[user.id];
      await savePasswordResets(env, resets);
      return jsonResponse(401, { ok: false, code: 'RESET_SESSION_EXPIRED', error: 'Reset session expired. Please request a new OTP code.' });
    }

    const providedHash = await hmacDigestHex(secret, `${user.id}:${verificationToken}`);
    if (!constantTimeEquals(providedHash, String(rec.verifyTokenHash))) {
      return jsonResponse(403, { ok: false, code: 'INVALID_RESET_TOKEN', error: 'Invalid reset verification token.' });
    }

    const idx = users.findIndex(u => u && u.id === user.id);
    if (idx === -1) return jsonResponse(404, { ok: false, error: 'Account not found.' });

    users[idx].password_hash = await hashPassword(newPassword);
    users[idx].token_version = (Number(users[idx].token_version) || 1) + 1;
    users[idx].updated_at = new Date().toISOString();
    await saveUsers(env, users);

    delete resets[user.id];
    await savePasswordResets(env, resets);
    await clearFailures(env, `login:${String(user.username || '').toLowerCase()}`);
    await clearFailures(env, `reset_req:${identifier}`);

    await notifyPasswordChangedTelegram(env, {
      targetUser: users[idx],
      actorUser: null,
      method: 'OTP Password Reset'
    });

    return jsonResponse(200, { ok: true, user: toPublicUser(users[idx]), message: 'Password reset successfully. All prior sessions have been revoked.' });
  }

  return jsonResponse(400, { ok: false, error: 'Unsupported reset step. Use request, verify, or complete.' });
}

function deriveUniqueUsername(email, existingUsers, existingRegs) {
  const taken = new Set();
  for (const u of existingUsers || []) if (u && u.username) taken.add(String(u.username).toLowerCase());
  for (const r of existingRegs || []) if (r && r.username) taken.add(String(r.username).toLowerCase());
  let base = String(email || 'staff').split('@')[0].toLowerCase().replace(/[^a-z0-9._-]/g, '');
  if (base.length < 3) base = `user_${base || 'google'}`;
  base = base.slice(0, 24);
  if (!taken.has(base)) return base;
  for (let i = 2; i < 1000; i++) {
    const c = `${base.slice(0, 26)}_${i}`;
    if (!taken.has(c)) return c;
  }
  return `g_${randomHex(4)}`;
}

async function handleAuthGoogle(request, env) {
  if (request.method !== 'GET') return jsonResponse(405, { ok: false, error: 'Method not allowed' });
  const secret = getSessionSecret(env);
  if (!secret) return jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });

  const reqUrl = new URL(request.url);
  const origin = String((env && env.POS_ALLOWED_ORIGIN) || reqUrl.origin).trim().replace(/\/+$/, '');
  const redirectUri = `${origin}/api/auth/google`;
  const oauth = getGoogleOAuthConfig(env);
  if (!oauth) return redirectResponse(`${origin}/?google_auth=not_configured#login`);

  const qs = reqUrl.searchParams;
  if (qs.get('error')) {
    return redirectResponse(`${origin}/?google_auth=cancelled#login`, [buildStateCookie('', 0, request)]);
  }

  const code = qs.get('code');
  if (!code) {
    const nonce = randomHex(16);
    const expSec = Math.floor(Date.now() / 1000) + STATE_TTL_SECONDS;
    const sig = (await hmacDigestHex(secret, `google_oauth_state:${nonce}.${expSec}`)).slice(0, 32);
    const state = `${nonce}.${expSec}.${sig}`;
    const params = new URLSearchParams({
      client_id: oauth.clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'openid email profile',
      state,
      prompt: 'select_account'
    });
    return redirectResponse(
      `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`,
      [buildStateCookie(state, STATE_TTL_SECONDS, request)]
    );
  }

  try {
    const cookies = parseCookies(request.headers.get('cookie'));
    const cookieState = String(cookies[STATE_COOKIE_NAME] || '');
    const queryState = String(qs.get('state') || '');
    const parts = queryState.split('.');
    const expSec = parts.length === 3 ? parseInt(parts[1], 10) : 0;
    const expectedSig = parts.length === 3
      ? (await hmacDigestHex(secret, `google_oauth_state:${parts[0]}.${parts[1]}`)).slice(0, 32)
      : '';
    const stateValid = Boolean(
      cookieState && queryState && constantTimeEquals(cookieState, queryState) &&
      parts.length === 3 && Number.isFinite(expSec) && expSec >= Math.floor(Date.now() / 1000) &&
      constantTimeEquals(parts[2], expectedSig)
    );
    if (!stateValid) {
      return redirectResponse(`${origin}/?google_auth=invalid_state#login`, [buildStateCookie('', 0, request)]);
    }

    let profile = null;
    if (_testHooks.googleExchange) {
      profile = await _testHooks.googleExchange({ code, redirectUri, clientId: oauth.clientId, clientSecret: oauth.clientSecret });
    } else {
      const tokenResp = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code,
          client_id: oauth.clientId,
          client_secret: oauth.clientSecret,
          redirect_uri: redirectUri,
          grant_type: 'authorization_code'
        }).toString()
      });
      const tokenData = await tokenResp.json().catch(() => ({}));
      if (!tokenResp.ok || !tokenData || !tokenData.access_token) throw new Error('Google token exchange failed');
      const userResp = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
        headers: { Authorization: `Bearer ${tokenData.access_token}` }
      });
      const rawProf = await userResp.json().catch(() => ({}));
      if (!userResp.ok || !rawProf || !rawProf.sub || !rawProf.email) throw new Error('Google profile verify failed');
      profile = {
        sub: String(rawProf.sub),
        email: String(rawProf.email).trim().toLowerCase(),
        email_verified: Boolean(rawProf.email_verified),
        name: String(rawProf.name || rawProf.given_name || rawProf.email.split('@')[0]).trim().slice(0, 80)
      };
    }

    if (!profile || !profile.email_verified) {
      return redirectResponse(`${origin}/?google_auth=email_unverified#login`, [buildStateCookie('', 0, request)]);
    }

    const users = await loadUsers(env);
    const matchedIdx = users.findIndex(u => u && (
      (u.google_sub && u.google_sub === profile.sub) ||
      (u.email && String(u.email).trim().toLowerCase() === profile.email)
    ));

    if (matchedIdx !== -1) {
      const user = users[matchedIdx];
      if (user.active === false) {
        return redirectResponse(`${origin}/?google_auth=disabled#login`, [buildStateCookie('', 0, request)]);
      }
      if (!user.google_sub) {
        users[matchedIdx] = { ...user, google_sub: profile.sub, updated_at: new Date().toISOString() };
        await saveUsers(env, users);
      }
      await clearFailures(env, `login:${String(user.username || '').toLowerCase()}`);
      const { token, ttl } = await signSession(users[matchedIdx], env);
      return redirectResponse(`${origin}/?google_auth=signed_in`, [
        buildStateCookie('', 0, request),
        buildSessionCookie(token, ttl, request)
      ]);
    }

    const regs = await loadPendingRegistrations(env);
    const existingReg = regs.find(r => r && (
      (r.google_sub && r.google_sub === profile.sub) ||
      (r.email && String(r.email).trim().toLowerCase() === profile.email)
    ));
    if (existingReg) {
      const flag = existingReg.status === 'REJECTED' ? 'rejected' : 'pending';
      return redirectResponse(`${origin}/?google_auth=${flag}&email=${encodeURIComponent(profile.email)}#login`, [buildStateCookie('', 0, request)]);
    }

    const newUsername = deriveUniqueUsername(profile.email, users, regs);
    regs.push({
      id: `reg_${randomHex(8)}`,
      username: newUsername,
      name: profile.name,
      email: profile.email,
      requested_role: 'CASHIER',
      auth_provider: 'google',
      google_sub: profile.sub,
      password_hash: null,
      status: 'PENDING',
      created_at: new Date().toISOString(),
      reviewed_by: null,
      reviewed_at: null,
      reject_reason: ''
    });
    await savePendingRegistrations(env, regs);

    await sendTelegramMessage(env, [
      `🔵 <b>[NEW GOOGLE REGISTRATION] Cambodia Print &amp; Frame Pro</b>`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 <b>Name / ឈ្មោះ:</b> ${profile.name.replace(/[<>&]/g, '')}`,
      `🆔 <b>Username:</b> @${newUsername}`,
      `📧 <b>Google Mail:</b> ${profile.email}`,
      `⏳ <b>Status:</b> Waiting for Super Admin approval on Dashboard`,
      `━━━━━━━━━━━━━━━━━━━━`
    ].join('\n')).catch(() => {});

    return redirectResponse(`${origin}/?google_auth=submitted&email=${encodeURIComponent(profile.email)}#login`, [buildStateCookie('', 0, request)]);
  } catch (err) {
    console.error('[cf-auth-google]', err && err.message);
    return redirectResponse(`${origin}/?google_auth=error#login`, [buildStateCookie('', 0, request)]);
  }
}

async function handleNotifyTelegram(request, env) {
  if (request.method !== 'POST') return jsonResponse(405, { ok: false, error: 'Method not allowed' });
  if (!checkSameOrigin(request, env)) return jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
  const session = await verifySessionAsync(request, env);
  if (!session) return jsonResponse(401, { ok: false, error: 'Authentication required to send Telegram notifications.' });

  if (!hasTelegramProvider(env)) {
    return jsonResponse(503, { ok: false, error: 'Telegram server relay is not configured.' });
  }
  const body = await parseJsonBody(request);
  const messageHtml = String(body.message_html || body.text || '').trim();
  if (!messageHtml || messageHtml.length > 4096) {
    return jsonResponse(400, { ok: false, error: 'message_html is required (1..4096 chars).' });
  }
  const sent = await sendTelegramMessage(env, messageHtml);
  if (!sent.ok) return jsonResponse(502, { ok: false, error: sent.detail || 'Telegram API rejected message.' });
  return jsonResponse(200, { ok: true, channel: 'CLOUDFLARE_SERVER_RELAY', messageId: sent.messageId || null });
}

async function handleSyncSheets(request, env) {
  if (request.method !== 'POST') return jsonResponse(405, { ok: false, success: false, message: 'Method not allowed' });
  if (!checkSameOrigin(request, env)) return jsonResponse(403, { ok: false, success: false, message: 'Cross-origin request rejected' });
  const session = await verifySessionAsync(request, env);
  if (!session) return jsonResponse(401, { ok: false, success: false, message: 'Authentication required to sync with Google Sheets.' });

  const gasUrl = String((env && env.GOOGLE_APPS_SCRIPT_URL) || '').trim();
  const gasToken = String((env && (env.GOOGLE_APPS_SCRIPT_TOKEN || env.POS_SYNC_TOKEN)) || '').trim();
  if (!gasUrl || !gasToken) {
    return jsonResponse(503, {
      ok: false,
      success: false,
      message: 'Google Sheets server relay is not configured (missing GOOGLE_APPS_SCRIPT_URL or GOOGLE_APPS_SCRIPT_TOKEN).'
    });
  }

  const body = await parseJsonBody(request, 5 * 1024 * 1024);
  const action = String(body.action || '').trim();
  const allowedActions = new Set(['ping', 'syncDatabase', 'appendInvoice']);
  if (!allowedActions.has(action)) {
    return jsonResponse(400, { ok: false, success: false, message: 'Unsupported sync action.' });
  }

  // Strip sensitive tokens/hashes from payload before relaying to Google Sheets
  let safePayload = body.payload && typeof body.payload === 'object' ? { ...body.payload } : {};
  if (safePayload.settings && typeof safePayload.settings === 'object') {
    safePayload.settings = { ...safePayload.settings };
    delete safePayload.settings.cloud_sync_token;
    delete safePayload.settings.telegram_bot_token;
  }
  if (Array.isArray(safePayload.users)) {
    safePayload.users = safePayload.users.map(u => {
      if (!u || typeof u !== 'object') return u;
      const clean = { ...u };
      delete clean.pin;
      delete clean.pin_hash;
      delete clean.password;
      delete clean.password_hash;
      return clean;
    });
  }

  if (_testHooks.dispatch) {
    const mocked = await _testHooks.dispatch('gas_sync', { action, payload: safePayload });
    return jsonResponse(mocked && mocked.success ? 200 : 502, {
      ok: Boolean(mocked && mocked.success),
      success: Boolean(mocked && mocked.success),
      channel: 'CLOUDFLARE_SHEETS_RELAY',
      message: (mocked && mocked.message) || (mocked && mocked.success ? 'Synced' : 'Sync failed'),
      details: mocked && mocked.details,
      synced_at: new Date().toISOString()
    });
  }

  try {
    const resp = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      redirect: 'follow',
      body: JSON.stringify({ action, token: gasToken, payload: safePayload })
    });
    const text = await resp.text();
    let data = null;
    try { data = JSON.parse(text); } catch (_) {}
    if (!data) {
      if (text.includes('<!DOCTYPE') || text.includes('accounts.google.com')) {
        return jsonResponse(502, {
          ok: false,
          success: false,
          message: 'Google Apps Script permission error: Deploy Web App with "Who has access: Anyone".'
        });
      }
      return jsonResponse(502, { ok: false, success: false, message: `Invalid response from Google Apps Script (HTTP ${resp.status}).` });
    }
    const ok = Boolean(data.success === true || data.status === 'ok' || data.ok === true);
    return jsonResponse(ok ? 200 : (Number(data.code) >= 400 && Number(data.code) < 600 ? Number(data.code) : 502), {
      ok,
      success: ok,
      channel: 'CLOUDFLARE_SHEETS_RELAY',
      message: data.message || (ok ? 'Synced to Google Sheets' : 'Google Sheets sync failed'),
      details: data.details || null,
      data,
      synced_at: data.synced_at || new Date().toISOString()
    });
  } catch (err) {
    return jsonResponse(502, { ok: false, success: false, message: err && err.message ? err.message : 'Unable to reach Google Apps Script.' });
  }
}

// ============================================================================
// Main Cloudflare Worker Fetch Entrypoint
// ============================================================================
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;

    try {
      if (p === '/api/auth/status') return await handleAuthStatus(request, env);
      if (p === '/api/auth/setup') return await handleAuthSetup(request, env);
      if (p === '/api/auth/login') return await handleAuthLogin(request, env);
      if (p === '/api/auth/logout') return await handleAuthLogout(request, env);
      if (p === '/api/auth/users') return await handleAuthUsers(request, env);
      if (p === '/api/auth/register') return await handleAuthRegister(request, env);
      if (p === '/api/auth/reset') return await handleAuthReset(request, env);
      if (p === '/api/auth/google') return await handleAuthGoogle(request, env);
      if (p === '/api/notify/telegram') return await handleNotifyTelegram(request, env);
      if (p === '/api/sync/sheets') return await handleSyncSheets(request, env);
      if (p.startsWith('/api/')) {
        return jsonResponse(404, { ok: false, error: 'API endpoint not found.' });
      }
    } catch (err) {
      console.error('[cf-worker-api]', p, err && err.name, err && err.message);
      return jsonResponse(err.statusCode || 500, {
        ok: false,
        error: err.statusCode ? err.message : 'Internal server error.'
      });
    }

    // Serve static POS frontend from Cloudflare Static Assets with strict security headers
    if (!env || !env.ASSETS || typeof env.ASSETS.fetch !== 'function') {
      return new Response('Static assets binding unavailable.', { status: 503 });
    }

    let assetResp = await env.ASSETS.fetch(request);
    if (assetResp.status === 404 && !p.includes('.')) {
      const indexReq = new Request(new URL('/index.html', url.origin), request);
      assetResp = await env.ASSETS.fetch(indexReq);
    }

    const outHeaders = new Headers(assetResp.headers);
    for (const [k, v] of Object.entries(STATIC_SECURITY_HEADERS)) {
      outHeaders.set(k, v);
    }
    const contentType = String(outHeaders.get('content-type') || '');
    if (p === '/' || p === '/index.html' || contentType.includes('text/html')) {
      outHeaders.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    }

    return new Response(assetResp.body, {
      status: assetResp.status,
      statusText: assetResp.statusText,
      headers: outHeaders
    });
  }
};
