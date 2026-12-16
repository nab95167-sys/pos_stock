'use strict';

const core = require('./_lib/auth-core');

/**
 * Authenticated Server-Side Telegram Notification Relay
 * Reads TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID strictly from Netlify env vars.
 * Never exposes tokens to the browser or accepts client-supplied bot tokens.
 */
exports.handler = async function handler(event) {
  core.bindLambdaEvent(event);
  if (event.httpMethod !== 'POST') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }
  if (!core.checkSameOrigin(event)) {
    return core.jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
  }

  const session = await core.verifySessionAsync(event);
  if (!session) {
    return core.jsonResponse(401, { ok: false, error: 'Authentication required to dispatch Telegram alerts.' });
  }

  const botToken = String(process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const chatId = String(process.env.TELEGRAM_CHAT_ID || '').trim();
  if (!botToken || !chatId) {
    return core.jsonResponse(503, {
      ok: false,
      disabled: true,
      error: 'Telegram server relay is not configured (set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Netlify).'
    });
  }

  try {
    const body = core.parseJsonBody(event);
    const text = String(body.message_html || body.text || '').trim();
    if (!text) {
      return core.jsonResponse(400, { ok: false, error: 'Notification text is required.' });
    }
    const safeText = text.slice(0, 4096);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const resp = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          chat_id: chatId,
          text: safeText,
          parse_mode: 'HTML',
          disable_web_page_preview: true
        })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data && data.ok) {
        return core.jsonResponse(200, {
          ok: true,
          channel: 'NETLIFY_SERVER_RELAY',
          messageId: data.result ? data.result.message_id : null
        });
      }
      return core.jsonResponse(502, {
        ok: false,
        error: 'Telegram API rejected the notification.'
      });
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    return core.jsonResponse(err.statusCode || 502, {
      ok: false,
      error: err.statusCode ? err.message : 'Telegram server relay request failed.'
    });
  }
};
