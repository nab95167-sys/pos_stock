import crypto from 'crypto';
import core from './_lib/auth-core.js';

const OTP_TTL_MS = 5 * 60 * 1000;
const VERIFY_TOKEN_TTL_MS = 5 * 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

let _testDispatchOverride = null;
export function __setTestDispatcher(fn) {
  _testDispatchOverride = typeof fn === 'function' ? fn : null;
}

async function dispatchGasEmail({ toEmail, subject, text, accountLabel }) {
  const gasUrl = String(process.env.GOOGLE_APPS_SCRIPT_URL || '').trim();
  const gasToken = String(process.env.GOOGLE_APPS_SCRIPT_TOKEN || process.env.POS_SYNC_TOKEN || '').trim();
  if (!gasUrl || !gasToken || !toEmail) {
    return { attempted: false, ok: false };
  }
  if (_testDispatchOverride) {
    return _testDispatchOverride('gas_email', { toEmail, subject, text, accountLabel });
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const resp = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      signal: controller.signal,
      body: JSON.stringify({
        token: gasToken,
        action: 'sendEmail',
        payload: {
          to: toEmail,
          subject,
          text,
          account: accountLabel
        }
      })
    });
    const raw = await resp.text();
    let parsed = null;
    try { parsed = JSON.parse(raw); } catch (_) {}
    return {
      attempted: true,
      ok: Boolean(resp.ok && parsed && (parsed.ok || parsed.success)),
      channel: 'google_apps_script_mail'
    };
  } catch (err) {
    console.error('[auth-reset:gas]', err && err.name, err && err.message);
    return { attempted: true, ok: false, channel: 'google_apps_script_mail' };
  } finally {
    clearTimeout(timer);
  }
}

async function dispatchTelegramOtp({ text }) {
  const botToken = String(process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const chatId = String(process.env.TELEGRAM_CHAT_ID || '').trim();
  if (!botToken || !chatId) {
    return { attempted: false, ok: false };
  }
  if (_testDispatchOverride) {
    return _testDispatchOverride('telegram', { text });
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const resp = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        chat_id: chatId,
        text: String(text || '').slice(0, 4096),
        parse_mode: 'HTML',
        disable_web_page_preview: true
      })
    });
    const data = await resp.json().catch(() => ({}));
    const detail = (!resp.ok || !data || !data.ok) ? String((data && data.description) || `HTTP ${resp.status}`).slice(0, 160) : '';
    if (detail) {
      console.error('[auth-reset:telegram] API rejected:', detail);
    }
    return { attempted: true, ok: Boolean(resp.ok && data && data.ok), channel: 'telegram', detail };
  } catch (err) {
    console.error('[auth-reset:telegram]', err && err.name, err && err.message);
    return { attempted: true, ok: false, channel: 'telegram', detail: err && err.message ? String(err.message).slice(0, 120) : 'Network error' };
  } finally {
    clearTimeout(timer);
  }
}

function pruneExpiredResets(map) {
  const now = Date.now();
  const out = {};
  for (const key of Object.keys(map || {})) {
    const rec = map[key];
    if (!rec) continue;
    const maxExp = Math.max(Number(rec.expiresAt || 0), Number(rec.verifyExpiresAt || 0));
    if (maxExp > now) out[key] = rec;
  }
  return out;
}

export async function handler(event) {
  core.bindLambdaEvent(event);
  if (event.httpMethod !== 'POST') {
    return core.jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }
  if (!core.checkSameOrigin(event)) {
    return core.jsonResponse(403, { ok: false, error: 'Cross-origin request rejected' });
  }
  if (!core.getSessionSecret()) {
    return core.jsonResponse(503, { ok: false, error: 'Server authentication is not configured.' });
  }

  try {
    const body = core.parseJsonBody(event);
    const step = String(body.step || '').trim().toLowerCase();
    const identifier = String(body.identifier || body.username || body.email || '').trim().toLowerCase();

    if (!identifier) {
      return core.jsonResponse(400, { ok: false, error: 'Username or email is required.' });
    }

    const users = await core.loadUsers();
    const user = users.find(u =>
      u && u.active !== false && (
        String(u.username || '').toLowerCase() === identifier ||
        (u.email && String(u.email).toLowerCase() === identifier)
      )
    );

    // -----------------------------------------------------------------------
    // STEP 1: Request 6-digit OTP (dispatched via Google Apps Script Mail and/or Telegram)
    // -----------------------------------------------------------------------
    if (step === 'request') {
      const rateScope = `reset_req:${identifier}`;
      const lock = await core.checkLockout(rateScope, { maxAttempts: 5, lockoutSeconds: 300 });
      if (lock.locked) {
        return core.jsonResponse(
          429,
          { ok: false, code: 'RATE_LIMITED', remainingSeconds: lock.remainingSeconds, error: `Too many reset requests. Try again in ${lock.remainingSeconds}s.` },
          { 'Retry-After': String(lock.remainingSeconds) }
        );
      }

      const hasGas = Boolean(process.env.GOOGLE_APPS_SCRIPT_URL && (process.env.GOOGLE_APPS_SCRIPT_TOKEN || process.env.POS_SYNC_TOKEN));
      const hasTg = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
      if (!hasGas && !hasTg) {
        return core.jsonResponse(503, {
          ok: false,
          code: 'DELIVERY_NOT_CONFIGURED',
          error: 'Telegram OTP delivery is not configured on the server yet. Please add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Netlify Environment Variables and redeploy.'
        });
      }

      if (!user) {
        await core.recordFailure(rateScope, { maxAttempts: 5, lockoutSeconds: 300 });
        return core.jsonResponse(404, {
          ok: false,
          code: 'ACCOUNT_NOT_FOUND',
          error: 'Account not found. Check your username or email.'
        });
      }

      const fallbackEmail = String(process.env.POS_ADMIN_EMAIL || '').trim();
      const targetEmail = String(user.email || (identifier.includes('@') ? identifier : fallbackEmail)).trim();

      const otpCode = String(crypto.randomInt(100000, 1000000));
      const expiresAt = Date.now() + OTP_TTL_MS;
      const resets = pruneExpiredResets(await core.loadPasswordResets());
      resets[user.id] = {
        userId: user.id,
        username: user.username,
        otpHash: core.hmacDigest(`${user.id}:${otpCode}`),
        expiresAt,
        attemptsLeft: MAX_OTP_ATTEMPTS,
        verified: false,
        verifyTokenHash: null,
        verifyExpiresAt: 0,
        createdAt: Date.now()
      };
      await core.savePasswordResets(resets);

      const accountLabel = `${user.name} (@${user.username})`;
      const subject = `🔐 [Cambodia Print & Frame Pro] Password Reset Code: ${otpCode}`;
      const plainText = [
        `Cambodia Print & Frame Pro — Password Recovery`,
        ``,
        `Account: ${accountLabel} (${user.role})`,
        `Your 6-Digit Verification Code (OTP): ${otpCode}`,
        ``,
        `This code expires in 5 minutes (maximum 5 attempts).`,
        `If you did not request this password reset, ignore this message.`
      ].join('\n');

      const reqHeaders = event.headers || {};
      const reqHost = String(reqHeaders['x-forwarded-host'] || reqHeaders.host || '').trim().replace(/[^a-zA-Z0-9.:-]/g, '');
      const reqProto = String(reqHeaders['x-forwarded-proto'] || 'https').trim() === 'http' ? 'http' : 'https';
      const otpInputUrl = reqHost ? `${reqProto}://${reqHost}/#input-otp` : '';

      const tgHtml = [
        `🔐 <b>[RESET OTP] Cambodia Print &amp; Frame Pro</b>`,
        `━━━━━━━━━━━━━━━━━━━━`,
        `👤 <b>Account / គណនី:</b> ${String(user.name || '').replace(/[<>&]/g, '')} (@${String(user.username || '').replace(/[<>&]/g, '')})`,
        `🛡️ <b>Role / តួនាទី:</b> ${String(user.role || '')}`,
        targetEmail ? `📧 <b>Email:</b> ${core.maskEmail(targetEmail)}` : '',
        `⏰ <b>Expires / ផុតកំណត់:</b> 5 minutes (៥ នាទី)`,
        ``,
        `👉 <b>OTP Code / លេខកូដ OTP:</b> <code>${otpCode}</code>`,
        otpInputUrl ? `\n🔗 <b>Enter OTP / បញ្ចូលកូដ:</b>\n${otpInputUrl}` : '',
        `━━━━━━━━━━━━━━━━━━━━`,
        `⚠️ <i>Do not share this code with anyone. / កុំចែករំលែកលេខកូដនេះទៅអ្នកដទៃ។</i>`
      ].filter(Boolean).join('\n');

      const deliveredChannels = [];
      const tgRes = await dispatchTelegramOtp({ text: tgHtml });
      if (tgRes.ok) deliveredChannels.push('telegram');

      const gasRes = await dispatchGasEmail({ toEmail: targetEmail, subject, text: plainText, accountLabel });
      if (gasRes.ok) deliveredChannels.push('google_sheets_email');

      if (deliveredChannels.length === 0) {
        const tgHint = (hasTg && tgRes && tgRes.detail)
          ? ` Telegram error: ${tgRes.detail}.`
          : '';
        const missingEmailHint = (hasGas && !targetEmail)
          ? ' No recovery email is saved on this user account (and POS_ADMIN_EMAIL is unset).'
          : '';
        return core.jsonResponse(502, {
          ok: false,
          code: 'OTP_DELIVERY_FAILED',
          error: `Could not deliver OTP via Telegram or Google Apps Script.${tgHint}${missingEmailHint}`
        });
      }

      return core.jsonResponse(200, {
        ok: true,
        user: core.toPublicUser(user),
        maskedEmail: core.maskEmail(targetEmail),
        channels: deliveredChannels,
        expiresInSeconds: Math.floor(OTP_TTL_MS / 1000)
      });
    }

    // -----------------------------------------------------------------------
    // STEP 2: Verify 6-digit OTP -> issue single-use server verificationToken
    // -----------------------------------------------------------------------
    if (step === 'verify') {
      const otp = String(body.otp || '').replace(/\D/g, '').trim();
      if (otp.length !== 6) {
        return core.jsonResponse(400, { ok: false, error: 'Please enter the 6-digit verification code.' });
      }
      if (!user) {
        return core.jsonResponse(400, { ok: false, code: 'INVALID_OTP', error: 'Invalid or expired verification code.' });
      }

      const resets = pruneExpiredResets(await core.loadPasswordResets());
      const rec = resets[user.id];
      if (!rec || Date.now() > Number(rec.expiresAt || 0)) {
        delete resets[user.id];
        await core.savePasswordResets(resets);
        return core.jsonResponse(400, { ok: false, code: 'OTP_EXPIRED', error: 'Verification code has expired. Please request a new code.' });
      }

      const expectedHash = core.hmacDigest(`${user.id}:${otp}`);
      if (!core.constantTimeEquals(expectedHash, String(rec.otpHash || ''))) {
        rec.attemptsLeft = Math.max(0, Number(rec.attemptsLeft || 1) - 1);
        if (rec.attemptsLeft <= 0) {
          delete resets[user.id];
          await core.savePasswordResets(resets);
          return core.jsonResponse(429, {
            ok: false,
            code: 'OTP_INVALIDATED',
            attemptsLeft: 0,
            error: 'Too many invalid attempts. Verification code invalidated — please request a new code.'
          });
        }
        resets[user.id] = rec;
        await core.savePasswordResets(resets);
        return core.jsonResponse(401, {
          ok: false,
          code: 'INVALID_OTP',
          attemptsLeft: rec.attemptsLeft,
          error: `Invalid verification code. (${rec.attemptsLeft} attempts remaining)`
        });
      }

      const verificationToken = `vtok_${crypto.randomBytes(24).toString('hex')}`;
      rec.verified = true;
      rec.otpHash = null; // Consume OTP immediately (single-use)
      rec.verifyTokenHash = core.hmacDigest(`${user.id}:${verificationToken}`);
      rec.verifyExpiresAt = Date.now() + VERIFY_TOKEN_TTL_MS;
      resets[user.id] = rec;
      await core.savePasswordResets(resets);

      return core.jsonResponse(200, {
        ok: true,
        verified: true,
        verificationToken,
        user: core.toPublicUser(user)
      });
    }

    // -----------------------------------------------------------------------
    // STEP 3: Complete Password Reset -> update scrypt hash, bump token_version, unlock user
    // -----------------------------------------------------------------------
    if (step === 'complete') {
      const verificationToken = String(body.verificationToken || '').trim();
      const newPassword = String(body.newPassword || '');
      if (!verificationToken || !newPassword) {
        return core.jsonResponse(400, { ok: false, error: 'Verification token and new password are required.' });
      }
      if (!user) {
        return core.jsonResponse(400, { ok: false, error: 'Invalid password reset session.' });
      }

      const pwCheck = core.validateNewSecret(newPassword);
      if (!pwCheck.valid) {
        return core.jsonResponse(400, { ok: false, error: pwCheck.error });
      }

      const resets = pruneExpiredResets(await core.loadPasswordResets());
      const rec = resets[user.id];
      if (!rec || !rec.verified || !rec.verifyTokenHash || Date.now() > Number(rec.verifyExpiresAt || 0)) {
        delete resets[user.id];
        await core.savePasswordResets(resets);
        return core.jsonResponse(401, { ok: false, code: 'RESET_SESSION_EXPIRED', error: 'Reset session expired. Please request a new OTP code.' });
      }

      const providedHash = core.hmacDigest(`${user.id}:${verificationToken}`);
      if (!core.constantTimeEquals(providedHash, String(rec.verifyTokenHash))) {
        return core.jsonResponse(403, { ok: false, code: 'INVALID_RESET_TOKEN', error: 'Invalid reset verification token.' });
      }

      const idx = users.findIndex(u => u && u.id === user.id);
      if (idx === -1) {
        return core.jsonResponse(404, { ok: false, error: 'Account not found.' });
      }

      users[idx].password_hash = core.hashPassword(newPassword);
      users[idx].token_version = (Number(users[idx].token_version) || 1) + 1;
      users[idx].updated_at = new Date().toISOString();
      await core.saveUsers(users);

      delete resets[user.id];
      await core.savePasswordResets(resets);
      await core.clearFailures(`login:${String(user.username || '').toLowerCase()}`);
      await core.clearFailures(`reset_req:${identifier}`);

      return core.jsonResponse(200, {
        ok: true,
        user: core.toPublicUser(users[idx]),
        message: 'Password reset successfully. All prior sessions have been revoked.'
      });
    }

    return core.jsonResponse(400, { ok: false, error: 'Unsupported reset step. Use request, verify, or complete.' });
  } catch (err) {
    console.error('[auth-reset]', err && err.name, err && err.message);
    return core.jsonResponse(err.statusCode || 500, {
      ok: false,
      error: err.statusCode ? err.message : 'Unable to process password reset.'
    });
  }
}

export default core.toWebHandler(handler);
