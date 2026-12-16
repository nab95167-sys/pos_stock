# Credential Rotation & Session Revocation Runbook

**Application:** Cambodia Print & Frame Pro  
**Scope:** Netlify Functions Authentication (`POS_SESSION_SECRET`, `POS_SETUP_CODE`, Staff Passwords), Telegram Relay, Google Apps Script Sync, and Django Backend (`backend/`).

> **Security Policy:** Never paste, commit, print, or share real passwords, session secrets, setup codes, or bot tokens in git, chat, screenshots, or browser storage.

---

## 1. Immediately Revoke All Active Sessions

Use either method below whenever a shared credential may have been exposed, a device is lost, or an employee leaves:

### Method A — Rotate `POS_SESSION_SECRET` in Netlify *(Fastest & Strongest)*
1. Generate a new cryptographically random 64-character hex secret locally (never commit the output):
   - **PowerShell:** `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - **macOS / Linux:** `openssl rand -hex 32`
2. Open **Netlify Dashboard → Site Configuration → Environment Variables**.
3. Update `POS_SESSION_SECRET` with the new secret value and save.
4. Trigger a redeploy (**Deploys → Trigger deploy → Deploy site**).
5. **Effect:** Every existing `pos_session` `HttpOnly` cookie signed with the old key fails HMAC verification immediately and all users must sign in again.

### Method B — Instant Server-Side Session Revocation API *(No Redeploy Needed)*
- As an authenticated `SUPER_ADMIN`, issue a same-origin `POST /api/auth/users` request with JSON body:
  ```json
  { "action": "revoke_all_sessions" }
  ```
- **Effect:** Records a `global_revoked_before_v1` timestamp in Netlify Blobs. All session cookies issued at or before that second are rejected immediately across all endpoints (`/api/auth/status`, `/api/auth/users`, `/api/notify/telegram`).

### Method C — Revoke a Single Staff Member's Sessions
- Changing a user's **password**, **role**, or **active** status via `POST /api/auth/users` automatically increments their server-side `token_version` (`tv`), immediately invalidating all previously issued cookies for that account.
- Signing out (`POST /api/auth/logout`) records the session's `jti` in `revoked_jti_v1` so the logged-out cookie cannot be replayed even before expiration.

---

## 2. Rotate Shared & Privileged Credentials

### A. First-Time Setup Code (`POS_SETUP_CODE`)
- `POS_SETUP_CODE` is only needed once to bootstrap the initial `SUPER_ADMIN` account.
- **Immediately after creating the first Super Admin**, remove `POS_SETUP_CODE` from Netlify Environment Variables (the `/api/auth/setup` endpoint also permanently locks with HTTP `409` once an active Super Admin exists).

### B. Shared / Privileged Staff Passwords
1. Sign in as `SUPER_ADMIN`.
2. Create **individual named accounts** for each cashier, manager, and administrator (do not share one login across multiple staff).
3. Replace any previously shared password with a unique password of at least 12 characters (passphrases or random characters; common PINs like `1234` are rejected by the server).
4. Deactivate or delete any legacy shared account once individual accounts are verified.

### C. Telegram Bot Relay (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`)
1. Open `@BotFather` in Telegram → `/revoke` → select your POS bot to generate a fresh token.
2. Update `TELEGRAM_BOT_TOKEN` (and `TELEGRAM_CHAT_ID` if changing group/channel) in **Netlify Environment Variables** only.
3. Never store a Telegram bot token in `localStorage` or frontend source code.

### D. Google Apps Script Sync Token (`SYNC_SECRET_TOKEN`)
1. Generate a new 48-character random token: `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`
2. In **Google Apps Script → Project Settings → Script Properties**, update `SYNC_SECRET_TOKEN` (and redeploy the Web App if code changed).
3. Update the token in the backend environment (`GOOGLE_APPS_SCRIPT_TOKEN` / authorized server config).

---

## 3. Public Build Demo-Only Policy

When the frontend is hosted statically **without** a configured trusted server backend (`POS_SESSION_SECRET` unset or `/api/auth/*` unavailable):
- Built-in privileged accounts and default passwords are **removed** from the public build.
- Live external integrations (Google Sheets sync pushes and Telegram alerts) are **blocked** in unauthenticated demo/browser-only mode so fake demo data cannot mix with live shop systems.
- Real shop operations and multi-cashier financial records require server-side authentication, role checks, and a persistent backend database (see `backend/` Django + PostgreSQL stack).
