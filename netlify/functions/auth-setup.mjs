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

  try {
    const body = core.parseJsonBody(event);
    const mode = String(body.mode || '').trim().toLowerCase();

    // -------------------------------------------------------------------------
    // OWNER RECOVERY MODE (requires explicit POS_RECOVERY_CODE >= 12 chars in Netlify env)
    // Allows the site owner to safely reset Super Admin username/password and unlock lockouts.
    // -------------------------------------------------------------------------
    if (mode === 'recover' || body.recoveryCode) {
      const expectedRecovery = core.getRecoveryCode();
      if (!expectedRecovery) {
        return core.jsonResponse(403, {
          ok: false,
          code: 'RECOVERY_DISABLED',
          error: 'Owner recovery is disabled. Set POS_RECOVERY_CODE (min 12 chars) in Netlify Environment Variables to enable one-time recovery.'
        });
      }

      const recLock = await core.checkLockout('owner_recovery');
      if (recLock.locked) {
        return core.jsonResponse(
          429,
          { ok: false, error: `Too many invalid recovery attempts. Try again in ${recLock.remainingSeconds}s.` },
          { 'Retry-After': String(recLock.remainingSeconds) }
        );
      }

      const providedRec = String(body.recoveryCode || '').trim();
      if (!providedRec || !core.constantTimeEquals(providedRec, expectedRecovery)) {
        const fail = await core.recordFailure('owner_recovery');
        return core.jsonResponse(403, {
          ok: false,
          error: fail.locked
            ? `Invalid recovery code. Locked for ${fail.remainingSeconds}s.`
            : 'Invalid POS_RECOVERY_CODE.'
        });
      }

      const userCheck = core.validateUsername(body.username || 'superadmin');
      if (!userCheck.valid) {
        return core.jsonResponse(400, { ok: false, error: userCheck.error });
      }

      const cleanPass = String(body.password || '').trim();
      const passCheck = core.validateNewSecret(cleanPass);
      if (!passCheck.valid) {
        return core.jsonResponse(400, { ok: false, error: passCheck.error });
      }

      const users = await core.loadUsers();
      const conflict = users.find(u => u && u.role !== 'SUPER_ADMIN' && String(u.username || '').toLowerCase() === userCheck.username);
      if (conflict) {
        return core.jsonResponse(409, { ok: false, error: `Username "${userCheck.username}" is already used by another staff account.` });
      }

      let superIdx = users.findIndex(u => u && u.role === 'SUPER_ADMIN');
      const nowIso = new Date().toISOString();
      const displayName = String(body.name || (superIdx !== -1 ? users[superIdx].name : 'Super Admin')).trim().slice(0, 80) || 'Super Admin';
      const email = String(body.email !== undefined ? body.email : (superIdx !== -1 ? users[superIdx].email : '')).trim().slice(0, 120);
      let oldUsername = '';

      if (superIdx === -1) {
        const recovered = {
          id: `usr_${crypto.randomBytes(8).toString('hex')}`,
          username: userCheck.username,
          name: displayName,
          email,
          role: 'SUPER_ADMIN',
          password_hash: core.hashPassword(cleanPass),
          active: true,
          token_version: 1,
          created_at: nowIso,
          updated_at: nowIso
        };
        users.push(recovered);
        superIdx = users.length - 1;
      } else {
        oldUsername = String(users[superIdx].username || '').trim().toLowerCase();
        users[superIdx] = {
          ...users[superIdx],
          username: userCheck.username,
          name: displayName,
          email,
          role: 'SUPER_ADMIN',
          password_hash: core.hashPassword(cleanPass),
          active: true,
          token_version: (Number(users[superIdx].token_version) || 1) + 1,
          updated_at: nowIso
        };
      }

      await core.saveUsers(users);
      await core.clearFailures('owner_recovery');
      await core.clearFailures(`login:${userCheck.username}`);
      if (oldUsername && oldUsername !== userCheck.username) {
        await core.clearFailures(`login:${oldUsername}`);
      }

      const activeSuper = users[superIdx];
      const { token, ttl } = core.signSession(activeSuper);
      const cookie = core.buildSessionCookie(token, ttl, event);

      return core.jsonResponse(
        200,
        {
          ok: true,
          recovered: true,
          user: core.toPublicUser(activeSuper),
          message: 'Super Admin account recovered and signed in! Remove POS_RECOVERY_CODE from Netlify environment variables now.'
        },
        { 'Set-Cookie': cookie }
      );
    }

    // -------------------------------------------------------------------------
    // ONE-TIME FIRST SUPER ADMIN SETUP (requires POS_SETUP_CODE >= 12 chars)
    // -------------------------------------------------------------------------
    const expectedSetupCode = core.getSetupCode();
    if (!expectedSetupCode) {
      return core.jsonResponse(503, { ok: false, error: 'Server missing POS_SETUP_CODE (min 12 chars).' });
    }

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

    const cleanPassword = String(body.password || '').trim();
    const passCheck = core.validateNewSecret(cleanPassword);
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
      password_hash: core.hashPassword(cleanPassword),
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
