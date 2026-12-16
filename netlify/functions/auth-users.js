'use strict';

const crypto = require('crypto');
const core = require('./_lib/auth-core');

exports.handler = async function handler(event) {
  core.bindLambdaEvent(event);
  if (!core.getSessionSecret()) {
    return core.jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });
  }

  const users = await core.loadUsers().catch(() => null);
  if (!users) {
    return core.jsonResponse(503, { ok: false, error: 'Authentication storage is temporarily unavailable.' });
  }

  const session = await core.verifySessionAsync(event, users);
  if (!session) {
    return core.jsonResponse(401, { ok: false, error: 'Authentication required.' });
  }
  if (session.role !== 'SUPER_ADMIN' && session.role !== 'ADMIN') {
    return core.jsonResponse(403, { ok: false, error: 'Administrator permission required.' });
  }

  try {
    const actor = session.user;
    if (!actor || (actor.role !== 'SUPER_ADMIN' && actor.role !== 'ADMIN')) {
      return core.jsonResponse(403, { ok: false, error: 'Active administrator session required.' });
    }

    if (event.httpMethod === 'GET') {
      const lockouts = await core.getAllLockouts();
      return core.jsonResponse(200, {
        ok: true,
        users: users.map(u => {
          const pub = core.toPublicUser(u);
          const lockRaw = lockouts[`login:${String(u.username || '').toLowerCase()}`];
          const maxAtt = pub.max_login_attempts;
          const lockInfo = lockRaw ? {
            ...lockRaw,
            maxAttempts: maxAtt,
            remainingAttempts: lockRaw.locked ? 0 : Math.max(0, maxAtt - (lockRaw.attemptsUsed || 0))
          } : {
            locked: false,
            remainingSeconds: 0,
            attemptsUsed: 0,
            maxAttempts: maxAtt,
            remainingAttempts: maxAtt
          };
          return { ...pub, loginSecurity: lockInfo };
        })
      });
    }

    if (!core.checkSameOrigin(event)) {
      return core.jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
    }

    if (event.httpMethod === 'POST') {
      const body = core.parseJsonBody(event);

      // Super Admin emergency action: immediately revoke ALL active sessions across all terminals
      if (String(body.action || '').toLowerCase() === 'revoke_all_sessions') {
        if (actor.role !== 'SUPER_ADMIN') {
          return core.jsonResponse(403, { ok: false, error: 'Only Super Admin can revoke all sessions.' });
        }
        const revokedAt = await core.revokeAllSessions();
        return core.jsonResponse(200, { ok: true, revokedAll: true, revokedBeforeSec: revokedAt });
      }

      // Admin/Super Admin explicit unlock action for any locked staff account
      if (String(body.action || '').toLowerCase() === 'unlock') {
        const targetUsername = String(body.username || '').trim().toLowerCase();
        if (!targetUsername) {
          return core.jsonResponse(400, { ok: false, error: 'Username is required to unlock.' });
        }
        const target = users.find(u => String(u.username || '').toLowerCase() === targetUsername);
        if (target && target.role === 'SUPER_ADMIN' && actor.role !== 'SUPER_ADMIN') {
          return core.jsonResponse(403, { ok: false, error: 'Only Super Admin can unlock a Super Admin account.' });
        }
        await core.clearFailures(`login:${targetUsername}`);
        return core.jsonResponse(200, { ok: true, unlocked: true, username: targetUsername });
      }

      const role = String(body.role || 'CASHIER').toUpperCase();
      if (!core.VALID_ROLES.has(role)) {
        return core.jsonResponse(400, { ok: false, error: 'Invalid staff role.' });
      }
      if (role === 'SUPER_ADMIN' && actor.role !== 'SUPER_ADMIN') {
        return core.jsonResponse(403, { ok: false, error: 'Only Super Admin can manage Super Admin accounts.' });
      }

      const existingIdx = body.id ? users.findIndex(u => u.id === body.id) : -1;
      if (existingIdx !== -1) {
        const target = users[existingIdx];
        if (target.role === 'SUPER_ADMIN' && actor.role !== 'SUPER_ADMIN') {
          return core.jsonResponse(403, { ok: false, error: 'Only Super Admin can modify a Super Admin account.' });
        }
        const activeSuperAdmins = users.filter(u => u.role === 'SUPER_ADMIN' && u.active !== false);
        const wouldLoseLastSA = target.role === 'SUPER_ADMIN' && activeSuperAdmins.length <= 1 && (role !== 'SUPER_ADMIN' || body.active === false);
        if (wouldLoseLastSA) {
          return core.jsonResponse(409, { ok: false, error: 'Cannot demote or deactivate the last active Super Admin.' });
        }
        let credentialsOrStatusChanged = false;
        if (body.password) {
          const pwCheck = core.validateNewSecret(body.password);
          if (!pwCheck.valid) return core.jsonResponse(400, { ok: false, error: pwCheck.error });
          target.password_hash = core.hashPassword(body.password);
          credentialsOrStatusChanged = true;
        }
        target.name = String(body.name || target.name).trim().slice(0, 80);
        target.email = String(body.email !== undefined ? body.email : target.email || '').trim().slice(0, 120);
        if (target.role !== role) credentialsOrStatusChanged = true;
        target.role = role;
        if (body.active !== undefined) {
          if (Boolean(body.active) !== (target.active !== false)) credentialsOrStatusChanged = true;
          target.active = Boolean(body.active);
        }
        if (credentialsOrStatusChanged) {
          target.token_version = (Number(target.token_version) || 1) + 1;
        }
        if (body.max_login_attempts !== undefined || body.lockout_seconds !== undefined) {
          const policy = core.sanitizeAttemptPolicy({
            max_login_attempts: body.max_login_attempts !== undefined ? body.max_login_attempts : target.max_login_attempts,
            lockout_seconds: body.lockout_seconds !== undefined ? body.lockout_seconds : target.lockout_seconds
          });
          target.max_login_attempts = policy.maxAttempts;
          target.lockout_seconds = policy.lockoutSeconds;
        }
        target.updated_at = new Date().toISOString();
        users[existingIdx] = target;
        await core.saveUsers(users);
        return core.jsonResponse(200, { ok: true, user: core.toPublicUser(target) });
      }

      const uCheck = core.validateUsername(body.username);
      if (!uCheck.valid) return core.jsonResponse(400, { ok: false, error: uCheck.error });
      if (users.some(u => u.username === uCheck.username)) {
        return core.jsonResponse(409, { ok: false, error: 'Username already exists.' });
      }
      const pwCheck = core.validateNewSecret(body.password);
      if (!pwCheck.valid) return core.jsonResponse(400, { ok: false, error: pwCheck.error });

      const newPolicy = core.sanitizeAttemptPolicy(body);
      const created = {
        id: `usr_${crypto.randomBytes(8).toString('hex')}`,
        username: uCheck.username,
        name: String(body.name || uCheck.username).trim().slice(0, 80),
        email: String(body.email || '').trim().slice(0, 120),
        role,
        password_hash: core.hashPassword(body.password),
        max_login_attempts: newPolicy.maxAttempts,
        lockout_seconds: newPolicy.lockoutSeconds,
        active: true,
        created_at: new Date().toISOString()
      };
      users.push(created);
      await core.saveUsers(users);
      return core.jsonResponse(201, { ok: true, user: core.toPublicUser(created) });
    }

    if (event.httpMethod === 'DELETE') {
      const body = core.parseJsonBody(event);
      const id = String(body.id || '').trim();
      const idx = users.findIndex(u => u.id === id);
      if (idx === -1) return core.jsonResponse(404, { ok: false, error: 'User not found.' });
      const target = users[idx];
      if (target.role === 'SUPER_ADMIN') {
        if (actor.role !== 'SUPER_ADMIN') {
          return core.jsonResponse(403, { ok: false, error: 'Only Super Admin can remove a Super Admin.' });
        }
        const activeSuperAdmins = users.filter(u => u.role === 'SUPER_ADMIN' && u.active !== false);
        if (activeSuperAdmins.length <= 1) {
          return core.jsonResponse(409, { ok: false, error: 'Cannot remove the last active Super Admin.' });
        }
      }
      users.splice(idx, 1);
      await core.saveUsers(users);
      return core.jsonResponse(200, { ok: true, removedId: id });
    }

    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  } catch (err) {
    return core.jsonResponse(err.statusCode || 500, {
      ok: false,
      error: err.statusCode ? err.message : 'Unable to manage users.'
    });
  }
};
