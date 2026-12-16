import core from './_lib/auth-core.js';

export async function handler(event) {
  core.bindLambdaEvent(event);
  if (event.httpMethod !== 'POST') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }
  try {
    const session = core.verifySession(event);
    if (session && session.jti) {
      await core.revokeSessionJti(session.jti, session.exp);
    }
  } catch (_) {}
  return core.jsonResponse(
    200,
    { ok: true, revoked: true, message: 'Signed out successfully.' },
    { 'Set-Cookie': core.buildClearCookie(event) }
  );
}

export default core.toWebHandler(handler);
