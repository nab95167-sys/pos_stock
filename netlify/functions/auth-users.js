'use strict';

const crypto = require('crypto');
const core = require('./_lib/auth-core');

exports.handler = async function handler(event) {
  if (!core.getSessionSecret()) {
    return core.jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });
  }

  const session = core.verifySession(event);
  if (!session) {
    return core.jsonResponse(401, { ok: false, error: 'Authentication required.' });
  }
  if (session.role !== 'SUPER_ADMIN' && session.role !== 'ADMIN') {
    return core.jsonResponse(403, { ok: false, error: 'Administrator permission required.' });
  }

  try {
    const users = await core.loadUsers();
    const actor = users.find(u => u.id === session.uid && u.active !== false);
    if (!actor || (actor.role !== 'SUPER_ADMIN' && actor.role !== 'ADMIN')) {
      return core.jsonResponse(403, { ok: false, error: 'Active administrator session required.' });
    }

    if (event.httpMethod === 'GET') {
      return core.jsonResponse(200, {
        ok: true,
        users: users.map(core.toPublicUser)
      });
    }

    if (!core.checkSameOrigin(event)) {
      return core.jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
    }

    if (event.httpMethod === 'POST') {
      const body = core.parseJsonBody(event);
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
        if (body.password) {
          const pwCheck = core.validateNewSecret(body.password);
          if (!pwCheck.valid) return core.jsonResponse(400, { ok: false, error: pwCheck.error });
          target.password_hash = core.hashPassword(body.password);
        }
        target.name = String(body.name || target.name).trim().slice(0, 80);
        target.email = String(body.email !== undefined ? body.email : target.email || '').trim().slice(0, 120);
        target.role = role;
        if (body.active !== undefined) target.active = Boolean(body.active);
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

      const created = {
        id: `usr_${crypto.randomBytes(8).toString('hex')}`,
        username: uCheck.username,
        name: String(body.name || uCheck.username).trim().slice(0, 80),
        email: String(body.email || '').trim().slice(0, 120),
        role,
        password_hash: core.hashPassword(body.password),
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
