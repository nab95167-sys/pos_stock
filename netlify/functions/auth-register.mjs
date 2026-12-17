import crypto from 'crypto';
import core from './_lib/auth-core.js';

export async function handler(event) {
  core.bindLambdaEvent(event);
  if (event.httpMethod !== 'POST') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }
  if (!core.checkSameOrigin(event)) {
    return core.jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
  }
  if (!core.getSessionSecret()) {
    return core.jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });
  }

  try {
    const body = core.parseJsonBody(event);
    const rateKey = 'register_submit';
    const lock = await core.checkLockout(rateKey, { maxAttempts: 10, lockoutSeconds: 300 });
    if (lock.locked) {
      return core.jsonResponse(
        429,
        { ok: false, code: 'RATE_LIMITED', error: `Too many registration requests. Try again in ${lock.remainingSeconds}s.` },
        { 'Retry-After': String(lock.remainingSeconds) }
      );
    }

    const name = String(body.name || '').trim().slice(0, 80);
    if (name.length < 2) {
      return core.jsonResponse(400, { ok: false, error: 'Full name must be at least 2 characters.' });
    }

    const uCheck = core.validateUsername(body.username);
    if (!uCheck.valid) {
      return core.jsonResponse(400, { ok: false, error: uCheck.error });
    }

    const eCheck = core.validateEmail(body.email);
    if (!eCheck.valid) {
      return core.jsonResponse(400, { ok: false, error: eCheck.error });
    }

    const cleanPassword = String(body.password || '').trim();
    const pwCheck = core.validateNewSecret(cleanPassword);
    if (!pwCheck.valid) {
      return core.jsonResponse(400, { ok: false, error: pwCheck.error });
    }

    // Security: self-registration can NEVER request SUPER_ADMIN or ADMIN
    const rawRole = String(body.requested_role || body.role || 'CASHIER').trim().toUpperCase();
    const requestedRole = core.SELF_REGISTER_ROLES.has(rawRole) ? rawRole : 'CASHIER';

    const users = await core.loadUsers();
    if (!users.some(u => u && u.role === 'SUPER_ADMIN' && u.active !== false)) {
      return core.jsonResponse(503, { ok: false, error: 'System is not initialized yet. Ask the owner to complete First-Time Super Admin Setup first.' });
    }

    if (users.some(u => u && String(u.username || '').toLowerCase() === uCheck.username)) {
      await core.recordFailure(rateKey, { maxAttempts: 10, lockoutSeconds: 300 });
      return core.jsonResponse(409, { ok: false, code: 'USERNAME_TAKEN', error: 'This username is already registered.' });
    }
    if (users.some(u => u && u.email && String(u.email).toLowerCase() === eCheck.email)) {
      await core.recordFailure(rateKey, { maxAttempts: 10, lockoutSeconds: 300 });
      return core.jsonResponse(409, { ok: false, code: 'EMAIL_TAKEN', error: 'This email is already registered.' });
    }

    const regs = await core.loadPendingRegistrations();
    const existingPending = regs.find(r => r && r.status === 'PENDING' && (
      String(r.username || '').toLowerCase() === uCheck.username ||
      String(r.email || '').toLowerCase() === eCheck.email
    ));
    if (existingPending) {
      return core.jsonResponse(409, {
        ok: false,
        code: 'ALREADY_PENDING',
        error: 'A registration request with this username or email is already waiting for Super Admin approval.'
      });
    }

    const nowIso = new Date().toISOString();
    const registration = {
      id: `reg_${crypto.randomBytes(8).toString('hex')}`,
      username: uCheck.username,
      name,
      email: eCheck.email,
      requested_role: requestedRole,
      auth_provider: 'password',
      google_sub: null,
      password_hash: core.hashPassword(cleanPassword),
      status: 'PENDING',
      created_at: nowIso,
      reviewed_by: null,
      reviewed_at: null,
      reject_reason: ''
    };

    regs.push(registration);
    await core.savePendingRegistrations(regs);

    // Notify Super Admin via Telegram (non-blocking)
    await core.sendTelegramNotification([
      `🆕 <b>[NEW STAFF REGISTRATION] Cambodia Print &amp; Frame Pro</b>`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 <b>Name / ឈ្មោះ:</b> ${name.replace(/[<>&]/g, '')}`,
      `🆔 <b>Username:</b> @${uCheck.username}`,
      `📧 <b>Email:</b> ${eCheck.email}`,
      `🛡️ <b>Requested Role:</b> ${requestedRole}`,
      `🔑 <b>Method:</b> Password Registration`,
      `⏳ <b>Status:</b> Waiting for Super Admin approval on Dashboard`,
      `━━━━━━━━━━━━━━━━━━━━`
    ].join('\n')).catch(() => {});

    return core.jsonResponse(201, {
      ok: true,
      status: 'PENDING',
      registration: core.toPublicRegistration(registration),
      message: 'Registration submitted! Please wait for Super Admin approval on the Dashboard before signing in.'
    });
  } catch (err) {
    console.error('[auth-register]', err && err.name, err && err.message);
    return core.jsonResponse(err.statusCode || 500, {
      ok: false,
      error: err.statusCode ? err.message : 'Unable to process registration.'
    });
  }
}

export default core.toWebHandler(handler);
