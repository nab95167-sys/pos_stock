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
    const identifier = String(body.username || body.identifier || '').trim().toLowerCase();
    const rawPassword = String(body.password || '');
    const trimmedPassword = rawPassword.trim();
    if (!identifier || !trimmedPassword) {
      return core.jsonResponse(400, { ok: false, error: 'Username and password are required.' });
    }

    const users = await core.loadUsers();
    const user = users.find(u => u && (
      String(u.username || '').trim().toLowerCase() === identifier ||
      (u.email && String(u.email).trim().toLowerCase() === identifier)
    ));

    // If not an approved user yet, check if they have a pending or rejected registration
    if (!user) {
      const pendingRegs = await core.loadPendingRegistrations().catch(() => []);
      const matchedReg = pendingRegs.find(r => r && (
        String(r.username || '').trim().toLowerCase() === identifier ||
        (r.email && String(r.email).trim().toLowerCase() === identifier)
      ));
      if (matchedReg && matchedReg.status === 'PENDING') {
        const regPassOk = matchedReg.password_hash
          ? (core.verifyPassword(rawPassword, matchedReg.password_hash) ||
             (trimmedPassword !== rawPassword && core.verifyPassword(trimmedPassword, matchedReg.password_hash)))
          : false;
        if (regPassOk || matchedReg.auth_provider === 'google') {
          return core.jsonResponse(403, {
            ok: false,
            code: 'ACCOUNT_PENDING_APPROVAL',
            error: 'Your account registration is waiting for Super Admin approval on the Dashboard.'
          });
        }
      }
      if (matchedReg && matchedReg.status === 'REJECTED') {
        return core.jsonResponse(403, {
          ok: false,
          code: 'ACCOUNT_REJECTED',
          error: 'Your registration request was not approved by Super Admin.'
        });
      }
    }

    if (user && user.active !== false && user.auth_provider === 'google' && !user.password_hash) {
      return core.jsonResponse(400, {
        ok: false,
        code: 'GOOGLE_ACCOUNT_ONLY',
        error: 'This account uses Google Sign-In. Please click "Continue with Google" to sign in.'
      });
    }

    const userPolicy = core.sanitizeAttemptPolicy(user || {});

    const canonicalKey = user ? String(user.username || identifier).trim().toLowerCase() : identifier;
    const scope = `login:${canonicalKey}`;
    const lock = await core.checkLockout(scope, userPolicy);
    if (lock.locked) {
      return core.jsonResponse(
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

    const hashToCheck = (user && user.password_hash) ? user.password_hash : core.DUMMY_HASH;
    const passwordMatches = core.verifyPassword(rawPassword, hashToCheck) ||
      (trimmedPassword !== rawPassword && core.verifyPassword(trimmedPassword, hashToCheck));
    const valid = passwordMatches && Boolean(user && user.active !== false);

    if (!valid) {
      const fail = await core.recordFailure(scope, userPolicy);
      return core.jsonResponse(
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

    await core.clearFailures(scope);
    const { token, ttl } = core.signSession(user);
    const cookie = core.buildSessionCookie(token, ttl, event);

    return core.jsonResponse(
      200,
      { ok: true, user: core.toPublicUser(user) },
      { 'Set-Cookie': cookie }
    );
  } catch (err) {
    console.error('[auth-login]', err && err.name, err && err.message);
    return core.jsonResponse(err.statusCode || 500, {
      ok: false,
      error: err.statusCode ? err.message : 'Unable to process login.'
    });
  }
}

export default core.toWebHandler(handler);
