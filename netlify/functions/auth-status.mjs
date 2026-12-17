import core from './_lib/auth-core.js';

export async function handler(event) {
  core.bindLambdaEvent(event);
  if (event.httpMethod !== 'GET') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }

  const configured = Boolean(core.getSessionSecret());
  const setupCodeReady = Boolean(core.getSetupCode());
  const recoveryReady = Boolean(core.getRecoveryCode());
  if (!configured) {
    return core.jsonResponse(200, {
      ok: true,
      serverAuth: true,
      configured: false,
      setupCodeReady,
      recoveryReady,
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

    return core.jsonResponse(200, {
      ok: true,
      serverAuth: true,
      configured: true,
      setupCodeReady,
      recoveryReady,
      initialized,
      authenticated: Boolean(activeUser),
      user: activeUser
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
