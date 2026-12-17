import crypto from 'crypto';
import core from './_lib/auth-core.js';

const STATE_COOKIE_NAME = 'pos_google_state';
const STATE_TTL_SECONDS = 600; // 10 minutes

let _testGoogleExchangeHook = null;
export function __setGoogleOAuthTestHook(fn) {
  _testGoogleExchangeHook = typeof fn === 'function' ? fn : null;
}

function getBaseOrigin(event) {
  const configured = String(process.env.POS_ALLOWED_ORIGIN || '').trim().replace(/\/+$/, '');
  if (configured) return configured;
  const host = String(core.getHeader(event, 'x-forwarded-host') || core.getHeader(event, 'host') || '').trim();
  const protoHeader = String(core.getHeader(event, 'x-forwarded-proto') || '').trim().toLowerCase();
  const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');
  const proto = protoHeader === 'http' || (isLocal && protoHeader !== 'https') ? 'http' : 'https';
  return host ? `${proto}://${host}` : 'https://cambodia-print-pos.netlify.app';
}

function signState(nonce, expSec) {
  const payload = `${nonce}.${expSec}`;
  const sig = core.hmacDigest(`google_oauth_state:${payload}`).slice(0, 32);
  return `${payload}.${sig}`;
}

function verifyState(stateStr) {
  if (!stateStr || typeof stateStr !== 'string') return false;
  const parts = stateStr.split('.');
  if (parts.length !== 3) return false;
  const [nonce, expStr, providedSig] = parts;
  const expSec = parseInt(expStr, 10);
  if (!nonce || !Number.isFinite(expSec) || expSec < Math.floor(Date.now() / 1000)) return false;
  const expectedSig = core.hmacDigest(`google_oauth_state:${nonce}.${expStr}`).slice(0, 32);
  return core.constantTimeEquals(providedSig, expectedSig);
}

function buildStateCookie(val, maxAge, event) {
  const host = String(core.getHeader(event, 'host') || '').toLowerCase();
  const proto = String(core.getHeader(event, 'x-forwarded-proto') || '').toLowerCase();
  const isLocal = proto !== 'https' && (host.startsWith('localhost') || host.startsWith('127.0.0.1'));
  const parts = [
    `${STATE_COOKIE_NAME}=${encodeURIComponent(val)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`
  ];
  if (!isLocal) parts.push('Secure');
  return parts.join('; ');
}

function redirectResponse(location, cookies = []) {
  const out = {
    statusCode: 302,
    headers: {
      Location: location,
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'X-Content-Type-Options': 'nosniff'
    },
    body: ''
  };
  if (cookies.length === 1) {
    out.headers['Set-Cookie'] = cookies[0];
  } else if (cookies.length > 1) {
    out.multiValueHeaders = { 'Set-Cookie': cookies };
  }
  return out;
}

function deriveUniqueUsername(email, existingUsers, existingRegs) {
  const taken = new Set();
  for (const u of existingUsers || []) {
    if (u && u.username) taken.add(String(u.username).toLowerCase());
  }
  for (const r of existingRegs || []) {
    if (r && r.username) taken.add(String(r.username).toLowerCase());
  }
  let base = String(email || 'staff').split('@')[0].toLowerCase().replace(/[^a-z0-9._-]/g, '');
  if (base.length < 3) base = `user_${base || 'google'}`;
  base = base.slice(0, 24);
  if (!taken.has(base)) return base;
  for (let i = 2; i < 1000; i++) {
    const candidate = `${base.slice(0, 26)}_${i}`;
    if (!taken.has(candidate)) return candidate;
  }
  return `g_${crypto.randomBytes(4).toString('hex')}`;
}

async function exchangeGoogleCodeForProfile({ code, redirectUri, clientId, clientSecret }) {
  if (_testGoogleExchangeHook) {
    return _testGoogleExchangeHook({ code, redirectUri, clientId, clientSecret });
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const tokenResp = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: controller.signal,
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code'
      }).toString()
    });
    const tokenData = await tokenResp.json().catch(() => ({}));
    if (!tokenResp.ok || !tokenData || !tokenData.access_token) {
      throw new Error(tokenData && tokenData.error_description ? tokenData.error_description : 'Failed to exchange Google OAuth code.');
    }

    const userResp = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      method: 'GET',
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
      signal: controller.signal
    });
    const profile = await userResp.json().catch(() => ({}));
    if (!userResp.ok || !profile || !profile.sub || !profile.email) {
      throw new Error('Failed to verify Google account profile.');
    }
    return {
      sub: String(profile.sub),
      email: String(profile.email).trim().toLowerCase(),
      email_verified: Boolean(profile.email_verified),
      name: String(profile.name || profile.given_name || profile.email.split('@')[0]).trim().slice(0, 80)
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function handler(event) {
  core.bindLambdaEvent(event);
  if (event.httpMethod !== 'GET') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }
  if (!core.getSessionSecret()) {
    return core.jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });
  }

  const origin = getBaseOrigin(event);
  const redirectUri = `${origin}/api/auth/google`;
  const oauth = core.getGoogleOAuthConfig();
  const qs = event.queryStringParameters || {};

  if (!oauth) {
    return redirectResponse(`${origin}/?google_auth=not_configured#login`);
  }

  // 1. OAuth error / user cancelled
  if (qs.error) {
    return redirectResponse(`${origin}/?google_auth=cancelled#login`, [
      buildStateCookie('', 0, event)
    ]);
  }

  // 2. Start OAuth redirect to Google
  if (!qs.code) {
    const nonce = crypto.randomBytes(16).toString('hex');
    const expSec = Math.floor(Date.now() / 1000) + STATE_TTL_SECONDS;
    const state = signState(nonce, expSec);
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
      [buildStateCookie(state, STATE_TTL_SECONDS, event)]
    );
  }

  // 3. Callback from Google: verify CSRF state cookie + exchange code
  try {
    const cookies = core.parseCookies(core.getHeader(event, 'cookie'));
    const cookieState = String(cookies[STATE_COOKIE_NAME] || '');
    const queryState = String(qs.state || '');
    if (!cookieState || !queryState || !core.constantTimeEquals(cookieState, queryState) || !verifyState(queryState)) {
      return redirectResponse(`${origin}/?google_auth=invalid_state#login`, [
        buildStateCookie('', 0, event)
      ]);
    }

    const profile = await exchangeGoogleCodeForProfile({
      code: String(qs.code),
      redirectUri,
      clientId: oauth.clientId,
      clientSecret: oauth.clientSecret
    });

    if (!profile.email_verified) {
      return redirectResponse(`${origin}/?google_auth=email_unverified#login`, [
        buildStateCookie('', 0, event)
      ]);
    }

    const users = await core.loadUsers();
    const matchedIdx = users.findIndex(u => u && (
      (u.google_sub && u.google_sub === profile.sub) ||
      (u.email && String(u.email).trim().toLowerCase() === profile.email)
    ));

    // Case A: Already approved active staff user -> sign in directly!
    if (matchedIdx !== -1) {
      const user = users[matchedIdx];
      if (user.active === false) {
        return redirectResponse(`${origin}/?google_auth=disabled#login`, [
          buildStateCookie('', 0, event)
        ]);
      }
      if (!user.google_sub) {
        users[matchedIdx] = {
          ...user,
          google_sub: profile.sub,
          updated_at: new Date().toISOString()
        };
        await core.saveUsers(users);
      }
      await core.clearFailures(`login:${String(user.username || '').toLowerCase()}`);
      const { token, ttl } = core.signSession(users[matchedIdx]);
      const sessionCookie = core.buildSessionCookie(token, ttl, event);
      return redirectResponse(`${origin}/?google_auth=signed_in`, [
        buildStateCookie('', 0, event),
        sessionCookie
      ]);
    }

    // Case B: Not yet approved -> check pending registrations or create new PENDING request
    const regs = await core.loadPendingRegistrations();
    const existingReg = regs.find(r => r && (
      (r.google_sub && r.google_sub === profile.sub) ||
      (r.email && String(r.email).trim().toLowerCase() === profile.email)
    ));

    if (existingReg) {
      const statusFlag = existingReg.status === 'REJECTED' ? 'rejected' : 'pending';
      return redirectResponse(
        `${origin}/?google_auth=${statusFlag}&email=${encodeURIComponent(profile.email)}#login`,
        [buildStateCookie('', 0, event)]
      );
    }

    const newUsername = deriveUniqueUsername(profile.email, users, regs);
    const nowIso = new Date().toISOString();
    const reg = {
      id: `reg_${crypto.randomBytes(8).toString('hex')}`,
      username: newUsername,
      name: profile.name,
      email: profile.email,
      requested_role: 'CASHIER',
      auth_provider: 'google',
      google_sub: profile.sub,
      password_hash: null,
      status: 'PENDING',
      created_at: nowIso,
      reviewed_by: null,
      reviewed_at: null,
      reject_reason: ''
    };
    regs.push(reg);
    await core.savePendingRegistrations(regs);

    await core.sendTelegramNotification([
      `🔵 <b>[NEW GOOGLE REGISTRATION] Cambodia Print &amp; Frame Pro</b>`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 <b>Name / ឈ្មោះ:</b> ${profile.name.replace(/[<>&]/g, '')}`,
      `🆔 <b>Username:</b> @${newUsername}`,
      `📧 <b>Google Mail:</b> ${profile.email}`,
      `🛡️ <b>Requested Role:</b> CASHIER`,
      `⏳ <b>Status:</b> Waiting for Super Admin approval on Dashboard`,
      `━━━━━━━━━━━━━━━━━━━━`
    ].join('\n')).catch(() => {});

    return redirectResponse(
      `${origin}/?google_auth=submitted&email=${encodeURIComponent(profile.email)}#login`,
      [buildStateCookie('', 0, event)]
    );
  } catch (err) {
    console.error('[auth-google]', err && err.name, err && err.message);
    return redirectResponse(`${origin}/?google_auth=error#login`, [
      buildStateCookie('', 0, event)
    ]);
  }
}

export default core.toWebHandler(handler);
