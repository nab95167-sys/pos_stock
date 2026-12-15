'use strict';

const core = require('./_lib/auth-core');

exports.handler = async function handler(event) {
  if (event.httpMethod !== 'GET') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }

  const configured = Boolean(core.getSessionSecret());
  const setupCodeReady = Boolean(core.getSetupCode());
  if (!configured) {
    return core.jsonResponse(200, {
      ok: true,
      serverAuth: true,
      configured: false,
      setupCodeReady,
      initialized: false,
      authenticated: false,
      user: null,
      message: 'POS_SESSION_SECRET environment variable must be configured (min 32 chars).'
    });
  }

  try {
    const users = await core.loadUsers();
    const initialized = users.some(u => u && u.role === 'SUPER_ADMIN' && u.active !== false);
    const session = core.verifySession(event);
    let activeUser = null;
    if (session) {
      const found = users.find(u => u.id === session.uid && u.active !== false);
      if (found) activeUser = core.toPublicUser(found);
    }

    return core.jsonResponse(200, {
      ok: true,
      serverAuth: true,
      configured: true,
      setupCodeReady,
      initialized,
      authenticated: Boolean(activeUser),
      user: activeUser
    });
  } catch (err) {
    return core.jsonResponse(503, {
      ok: false,
      serverAuth: true,
      configured: true,
      error: 'Authentication storage is temporarily unavailable.'
    });
  }
};
