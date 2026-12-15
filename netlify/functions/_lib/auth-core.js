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

const WEAK_SECRETS = new Set([
  '1234', '0000', '1111', '2222', '3333', '4444', '5555', '6666', '7777', '8888', '9999',
  '12345', '123456', '12345678', '123456789', '000000', '111111', '654321', '987654',
  'password', 'password123', 'admin', 'admin123', 'superadmin', 'qwerty', 'qwerty123', 'letmein'
]);

const VALID_ROLES = new Set(['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'CASHIER', 'ACCOUNTANT', 'INVENTORY_STAFF']);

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
  const nowSec = Math.floor(Date.now() / 1000);
  const ttl = getSessionTtlSeconds();
  const payload = {
    v: 1,
    uid: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    iat: nowSec,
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

function toPublicUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    username: u.username,
    name: u.name,
    role: u.role,
    email: u.email || '',
    active: u.active !== false,
    created_at: u.created_at || null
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

function getNetlifyBlobStore() {
  try {
    const blobs = require('@netlify/blobs');
    if (blobs && typeof blobs.getStore === 'function') {
      return blobs.getStore({ name: STORE_BLOB_NAME, consistency: 'strong' });
    }
  } catch (_) {}
  return null;
}

async function storeGet(key, fallback) {
  if (getLocalFileStorePath()) {
    const all = readLocalStoreJson();
    return all[key] !== undefined ? all[key] : fallback;
  }
  const blobStore = getNetlifyBlobStore();
  if (!blobStore) {
    throw new Error('Persistent server auth store unavailable. Enable Netlify Blobs or set POS_USERS_STORE_FILE locally.');
  }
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
  const blobStore = getNetlifyBlobStore();
  if (!blobStore) {
    throw new Error('Persistent server auth store unavailable. Enable Netlify Blobs or set POS_USERS_STORE_FILE locally.');
  }
  await blobStore.setJSON(key, value);
}

async function loadUsers() {
  const users = await storeGet(USERS_KEY, []);
  return Array.isArray(users) ? users : [];
}

async function saveUsers(users) {
  await storeSet(USERS_KEY, users);
}

async function checkLockout(scope) {
  const map = await storeGet(LOCKOUT_KEY, {});
  const rec = map && map[scope];
  if (!rec || !rec.lockedUntil) return { locked: false, remainingSeconds: 0, count: (rec && rec.count) || 0 };
  const now = Date.now();
  if (rec.lockedUntil > now) {
    return {
      locked: true,
      remainingSeconds: Math.ceil((rec.lockedUntil - now) / 1000),
      count: rec.count || MAX_FAILED_ATTEMPTS
    };
  }
  return { locked: false, remainingSeconds: 0, count: rec.count || 0 };
}

async function recordFailure(scope) {
  const map = (await storeGet(LOCKOUT_KEY, {})) || {};
  const prev = map[scope] || { count: 0, lockedUntil: 0, lockouts: 0 };
  const nextCount = (prev.count || 0) + 1;
  let lockedUntil = prev.lockedUntil || 0;
  let lockouts = prev.lockouts || 0;
  let locked = false;
  if (nextCount >= MAX_FAILED_ATTEMPTS) {
    lockouts += 1;
    const durationSec = Math.min(900, BASE_LOCKOUT_SECONDS * Math.pow(2, lockouts - 1));
    lockedUntil = Date.now() + durationSec * 1000;
    locked = true;
  }
  map[scope] = { count: locked ? 0 : nextCount, lockedUntil, lockouts, updatedAt: Date.now() };
  await storeSet(LOCKOUT_KEY, map);
  return {
    locked,
    count: nextCount,
    remainingSeconds: locked ? Math.ceil((lockedUntil - Date.now()) / 1000) : 0
  };
}

async function clearFailures(scope) {
  const map = (await storeGet(LOCKOUT_KEY, {})) || {};
  if (map[scope]) {
    delete map[scope];
    await storeSet(LOCKOUT_KEY, map);
  }
}

module.exports = {
  SESSION_COOKIE_NAME,
  VALID_ROLES,
  DUMMY_HASH,
  constantTimeEquals,
  getSessionSecret,
  getSetupCode,
  getSessionTtlSeconds,
  securityHeaders,
  jsonResponse,
  parseJsonBody,
  getHeader,
  checkSameOrigin,
  validateUsername,
  validateNewSecret,
  hashPassword,
  verifyPassword,
  signSession,
  verifySession,
  buildSessionCookie,
  buildClearCookie,
  toPublicUser,
  loadUsers,
  saveUsers,
  checkLockout,
  recordFailure,
  clearFailures
};
