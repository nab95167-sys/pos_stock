import core from './_lib/auth-core.js';

export async function handler(event) {
  core.bindLambdaEvent(event);
  if (event.httpMethod !== 'GET') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }

  const configured = Boolean(core.getSessionSecret());
  const setupCodeReady = Boolean(core.getSetupCode());
  const recoveryReady = Boolean(core.getRecoveryCode());
  const googleOAuthReady = Boolean(core.getGoogleOAuthConfig());
  if (!configured) {
    return core.jsonResponse(200, {
      ok: true,
      serverAuth: true,
      configured: false,
      setupCodeReady,
      recoveryReady,
      googleOAuthReady,
      initialized: false,
      authenticated: false,
      user: null,
      message: 'POS_SESSION_SECRET environment variable must be configured (min 32 chars).'
    });
  }

  try {
    const users = await core.loadUsers();
    const initialized = users.some(u => u && u.role === 'SUPER_ADMIN' && u.active !== false);
    const session = await core.verifySessionAsync(event, users);
    const activeUser = (session && session.user) ? core.toPublicUser(session.user) : null;
    let pendingRegistrationsCount = 0;
    if (activeUser && (activeUser.role === 'SUPER_ADMIN' || activeUser.role === 'ADMIN')) {
      const pending = await core.loadPendingRegistrations().catch(() => []);
      pendingRegistrationsCount = pending.filter(r => r && r.status === 'PENDING').length;
    }

    return core.jsonResponse(200, {
      ok: true,
      serverAuth: true,
      configured: true,
      setupCodeReady,
      recoveryReady,
      googleOAuthReady,
      initialized,
      authenticated: Boolean(activeUser),
      user: activeUser,
      ...(activeUser && (activeUser.role === 'SUPER_ADMIN' || activeUser.role === 'ADMIN') ? { pendingRegistrationsCount } : {})
    });
  } catch (err) {
    console.error('[auth-status]', err && err.name, err && err.message);
    return core.jsonResponse(503, {
      ok: false,
      serverAuth: true,
      configured: true,
      errorCode: (err && err.name) || 'StorageError',
      error: 'Authentication storage is temporarily unavailable.'
    });
  }
}

export default core.toWebHandler(handler);
