'use strict';

const core = require('./_lib/auth-core');

exports.handler = async function handler(event) {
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
    const username = String(body.username || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (!username || !password) {
      return core.jsonResponse(400, { ok: false, error: 'Username and password are required.' });
    }

    const scope = `login:${username}`;
    const lock = await core.checkLockout(scope);
    if (lock.locked) {
      return core.jsonResponse(
        429,
        { ok: false, code: 'LOCKED_OUT', remainingSeconds: lock.remainingSeconds, error: `Account temporarily locked. Try again in ${lock.remainingSeconds}s.` },
        { 'Retry-After': String(lock.remainingSeconds) }
      );
    }

    const users = await core.loadUsers();
    const user = users.find(u => u && String(u.username || '').toLowerCase() === username);

    // Always run scrypt verification to prevent timing-based username enumeration
    const hashToCheck = (user && user.password_hash) ? user.password_hash : core.DUMMY_HASH;
    const valid = core.verifyPassword(password, hashToCheck) && Boolean(user && user.active !== false);

    if (!valid) {
      const fail = await core.recordFailure(scope);
      return core.jsonResponse(
        fail.locked ? 429 : 401,
        {
          ok: false,
          code: fail.locked ? 'LOCKED_OUT' : 'INVALID_CREDENTIALS',
          remainingSeconds: fail.remainingSeconds,
          error: fail.locked
            ? `Too many failed attempts. Locked for ${fail.remainingSeconds}s.`
            : 'Invalid username or password.'
        },
        fail.locked ? { 'Retry-After': String(fail.remainingSeconds) } : {}
      );
    }

    await core.clearFailures(scope);
    const { token, ttl } = core.signSession(user);
    const cookie = core.buildSessionCookie(token, ttl, event);

    return core.jsonResponse(
      200,
      { ok: true, user: core.toPublicUser(user) },
      { 'Set-Cookie': cookie }
    );
  } catch (err) {
    return core.jsonResponse(err.statusCode || 500, {
      ok: false,
      error: err.statusCode ? err.message : 'Unable to process login.'
    });
  }
};
