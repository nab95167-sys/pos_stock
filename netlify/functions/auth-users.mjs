import crypto from 'crypto';
import core from './_lib/auth-core.js';

export async function handler(event) {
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
      const pendingRegistrations = (await core.loadPendingRegistrations().catch(() => []))
        .map(core.toPublicRegistration)
        .filter(Boolean)
        .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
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
        }),
        pendingRegistrations
      });
    }

    if (!core.checkSameOrigin(event)) {
      return core.jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
    }

    if (event.httpMethod === 'POST') {
      const body = core.parseJsonBody(event);

      if (String(body.action || '').toLowerCase() === 'revoke_all_sessions') {
        if (actor.role !== 'SUPER_ADMIN') {
          return core.jsonResponse(403, { ok: false, error: 'Only Super Admin can revoke all sessions.' });
        }
        const revokedAt = await core.revokeAllSessions();
        return core.jsonResponse(200, { ok: true, revokedAll: true, revokedBeforeSec: revokedAt });
      }

      if (String(body.action || '').toLowerCase() === 'approve_registration') {
        if (actor.role !== 'SUPER_ADMIN') {
          return core.jsonResponse(403, { ok: false, error: 'Only Super Admin can approve new account registrations.' });
        }
        const regId = String(body.registrationId || body.id || '').trim();
        if (!regId) return core.jsonResponse(400, { ok: false, error: 'registrationId is required.' });
        const regs = await core.loadPendingRegistrations();
        const rIdx = regs.findIndex(r => r && r.id === regId);
        if (rIdx === -1) return core.jsonResponse(404, { ok: false, error: 'Registration request not found.' });
        const reg = regs[rIdx];
        if (reg.status !== 'PENDING') {
          return core.jsonResponse(409, { ok: false, error: `Registration is already ${reg.status}.` });
        }
        const assignedRole = String(body.role || reg.requested_role || 'CASHIER').trim().toUpperCase();
        if (!core.VALID_ROLES.has(assignedRole) || assignedRole === 'SUPER_ADMIN') {
          return core.jsonResponse(400, { ok: false, error: 'Invalid role for approved registration (SUPER_ADMIN cannot be assigned here).' });
        }
        if (users.some(u => u && String(u.username || '').toLowerCase() === String(reg.username || '').toLowerCase())) {
          return core.jsonResponse(409, { ok: false, error: `Username "${reg.username}" already exists in active staff.` });
        }
        if (reg.email && users.some(u => u && u.email && String(u.email).toLowerCase() === String(reg.email).toLowerCase())) {
          return core.jsonResponse(409, { ok: false, error: `Email "${reg.email}" already exists in active staff.` });
        }

        const nowIso = new Date().toISOString();
        const newUser = {
          id: `usr_${crypto.randomBytes(8).toString('hex')}`,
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
        await core.saveUsers(users);

        regs[rIdx] = {
          ...reg,
          password_hash: null, // scrub hash from registration archive once moved to users
          status: 'APPROVED',
          approved_role: assignedRole,
          reviewed_by: actor.username,
          reviewed_at: nowIso
        };
        await core.savePendingRegistrations(regs);

        core.sendTelegramNotification([
          `✅ <b>[ACCOUNT APPROVED] Cambodia Print &amp; Frame Pro</b>`,
          `👤 <b>Staff:</b> ${String(newUser.name || '').replace(/[<>&]/g, '')} (@${String(newUser.username || '').replace(/[<>&]/g, '')})`,
          `🛡️ <b>Role:</b> ${assignedRole}`,
          `🔑 <b>Login Type:</b> ${newUser.auth_provider === 'google' ? 'Google Mail' : 'Password'}`,
          `👮 <b>Approved by:</b> @${String(actor.username || '').replace(/[<>&]/g, '')}`
        ].join('\n')).catch(() => {});

        return core.jsonResponse(200, {
          ok: true,
          approved: true,
          user: core.toPublicUser(newUser),
          registration: core.toPublicRegistration(regs[rIdx])
        });
      }

      if (String(body.action || '').toLowerCase() === 'reject_registration') {
        if (actor.role !== 'SUPER_ADMIN') {
          return core.jsonResponse(403, { ok: false, error: 'Only Super Admin can reject account registrations.' });
        }
        const regId = String(body.registrationId || body.id || '').trim();
        if (!regId) return core.jsonResponse(400, { ok: false, error: 'registrationId is required.' });
        const regs = await core.loadPendingRegistrations();
        const rIdx = regs.findIndex(r => r && r.id === regId);
        if (rIdx === -1) return core.jsonResponse(404, { ok: false, error: 'Registration request not found.' });
        const reg = regs[rIdx];
        if (reg.status !== 'PENDING') {
          return core.jsonResponse(409, { ok: false, error: `Registration is already ${reg.status}.` });
        }
        const nowIso = new Date().toISOString();
        regs[rIdx] = {
          ...reg,
          password_hash: null,
          status: 'REJECTED',
          reject_reason: String(body.reason || 'Declined by Super Admin').trim().slice(0, 200),
          reviewed_by: actor.username,
          reviewed_at: nowIso
        };
        await core.savePendingRegistrations(regs);
        return core.jsonResponse(200, {
          ok: true,
          rejected: true,
          registration: core.toPublicRegistration(regs[rIdx])
        });
      }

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

      let role = String(body.role || 'CASHIER').trim().toUpperCase();
      if (role === 'STOCK_MANAGER') role = 'INVENTORY_STAFF';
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
          const cleanPw = String(body.password).trim();
          const pwCheck = core.validateStaffSecret(cleanPw, role);
          if (!pwCheck.valid) return core.jsonResponse(400, { ok: false, error: pwCheck.error });
          target.password_hash = core.hashPassword(cleanPw);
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
      const cleanNewPw = String(body.password || '').trim();
      const pwCheck = core.validateStaffSecret(cleanNewPw, role);
      if (!pwCheck.valid) return core.jsonResponse(400, { ok: false, error: pwCheck.error });

      const newPolicy = core.sanitizeAttemptPolicy(body);
      const created = {
        id: `usr_${crypto.randomBytes(8).toString('hex')}`,
        username: uCheck.username,
        name: String(body.name || uCheck.username).trim().slice(0, 80),
        email: String(body.email || '').trim().slice(0, 120),
        role,
        password_hash: core.hashPassword(cleanNewPw),
        max_login_attempts: newPolicy.maxAttempts,
        lockout_seconds: newPolicy.lockoutSeconds,
        token_version: 1,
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
    console.error('[auth-users]', err && err.name, err && err.message);
    return core.jsonResponse(err.statusCode || 500, {
      ok: false,
      error: err.statusCode ? err.message : 'Unable to manage users.'
    });
  }
}

export default core.toWebHandler(handler);
