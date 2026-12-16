'use strict';

const core = require('./_lib/auth-core');

exports.handler = async function handler(event) {
  core.bindLambdaEvent(event);
  if (event.httpMethod !== 'POST') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }
  try {
    const session = core.verifySession(event);
    if (session && session.jti) {
      await core.revokeSessionJti(session.jti, session.exp);
    }
  } catch (_) {
    // Always clear cookie even if revocation store is unreachable
  }
  return core.jsonResponse(
    200,
    { ok: true, revoked: true, message: 'Signed out successfully.' },
    { 'Set-Cookie': core.buildClearCookie(event) }
  );
};
