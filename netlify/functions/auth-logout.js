'use strict';

const core = require('./_lib/auth-core');

exports.handler = async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }
  return core.jsonResponse(
    200,
    { ok: true, message: 'Signed out successfully.' },
    { 'Set-Cookie': core.buildClearCookie(event) }
  );
};
