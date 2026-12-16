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
    return core.jsonResponse(503, { ok: false, error: 'Server missing POS_SESSION_SECRET (min 32 chars).' });
  }
  const expectedSetupCode = core.getSetupCode();
  if (!expectedSetupCode) {
    return core.jsonResponse(503, { ok: false, error: 'Server missing POS_SETUP_CODE (min 12 chars).' });
  }

  try {
    const lock = await core.checkLockout('setup_bootstrap');
    if (lock.locked) {
      return core.jsonResponse(
        429,
        { ok: false, error: `Too many invalid setup attempts. Try again in ${lock.remainingSeconds}s.` },
        { 'Retry-After': String(lock.remainingSeconds) }
      );
    }

    const users = await core.loadUsers();
    const alreadyInitialized = users.some(u => u && u.role === 'SUPER_ADMIN' && u.active !== false);
    if (alreadyInitialized) {
      return core.jsonResponse(409, {
        ok: false,
        code: 'ALREADY_INITIALIZED',
        error: 'Super Admin account already exists. One-time setup is permanently disabled.'
      });
    }

    const body = core.parseJsonBody(event);
    const providedCode = String(body.setupCode || '').trim();
    if (!providedCode || !core.constantTimeEquals(providedCode, expectedSetupCode)) {
      const fail = await core.recordFailure('setup_bootstrap');
      return core.jsonResponse(403, {
        ok: false,
        error: fail.locked
          ? `Invalid setup code. Locked for ${fail.remainingSeconds}s.`
          : 'Invalid POS_SETUP_CODE.'
      });
    }

    const userCheck = core.validateUsername(body.username);
    if (!userCheck.valid) {
      return core.jsonResponse(400, { ok: false, error: userCheck.error });
    }

    const passCheck = core.validateNewSecret(body.password);
    if (!passCheck.valid) {
      return core.jsonResponse(400, { ok: false, error: passCheck.error });
    }

    const displayName = String(body.name || 'Super Admin').trim().slice(0, 80) || 'Super Admin';
    const email = String(body.email || '').trim().slice(0, 120);
    const newSuperAdmin = {
      id: `usr_${crypto.randomBytes(8).toString('hex')}`,
      username: userCheck.username,
      name: displayName,
      email,
      role: 'SUPER_ADMIN',
      password_hash: core.hashPassword(body.password),
      active: true,
      token_version: 1,
      created_at: new Date().toISOString()
    };

    users.push(newSuperAdmin);
    await core.saveUsers(users);
    await core.clearFailures('setup_bootstrap');

    const { token, ttl } = core.signSession(newSuperAdmin);
    const cookie = core.buildSessionCookie(token, ttl, event);

    return core.jsonResponse(
      201,
      {
        ok: true,
        user: core.toPublicUser(newSuperAdmin),
        message: 'First Super Admin created successfully. Remove POS_SETUP_CODE from Netlify environment variables now.'
      },
      { 'Set-Cookie': cookie }
    );
  } catch (err) {
    console.error('[auth-setup]', err && err.name, err && err.message);
    return core.jsonResponse(err.statusCode || 500, {
      ok: false,
      error: err.statusCode ? err.message : 'Unable to complete Super Admin setup.'
    });
  }
}

export default core.toWebHandler(handler);
