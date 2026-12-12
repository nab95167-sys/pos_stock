# Data & Security Migration Guide

**Scope**: Upgrading existing Cambodia Print & Frame Pro POS installations (v1/v2) to the Security-Hardened Architecture (v3 + optional Django PostgreSQL Backend) with **zero data loss**.

---

## 1. Backward-Compatible Browser Storage Migration (Automatic)

When an existing POS terminal opens the updated application, `StorageEngine.runMigrations()` automatically executes on startup without wiping or resetting any existing customers, products, materials, invoices, payments, or shifts:

1. **Schema Version Tracking**: Creates `printpro_schema_meta` (`version: 3`, recording `migrated_from` and applied steps).
2. **New Collections Initialized Safely**: Creates empty arrays for `printpro_refunds`, `printpro_sync_queue`, and `printpro_backup_history` only if they do not already exist.
3. **Role Normalization**: Maps legacy `STOCK_MANAGER` accounts transparently to `INVENTORY_STAFF` (and `PermissionService.normalizeRole` continues recognizing `STOCK_MANAGER` for full compatibility).
4. **Legacy Plaintext Field Cleanup**: Removes obsolete `pin` plaintext properties on any user record that already carries `pin_hash`.
5. **Invoice Snapshot Backfill**: Adds `exchange_rate_snapshot` (from the invoice's rate or current shop rate) and `refunded_usd: 0` to historical invoices.
6. **Auto-Lock Hardening**: Upgrades unset or `'never'` `auto_lock_inactivity` defaults to `'5m'` for shared workstation safety.

---

## 2. Seamless Credential Migration (Legacy SHA-256 → PBKDF2-SHA256 / Argon2id)

- **Existing Staff Accounts**: Do **not** need to be recreated or wiped.
- On each staff member's next successful login in browser mode:
  1. `CryptoAuthService.verifySecret()` verifies their existing legacy SHA-256 hash and returns `{ valid: true, needsMigration: true }`.
  2. `Store.verifyAndSwitchUser()` immediately re-hashes their PIN using **PBKDF2-SHA256** (120,000 iterations + unique 16-byte random salt), saves the upgraded hash, and logs `CREDENTIAL_MIGRATED_PBKDF2` in the audit trail.
- **Mandatory Post-Upgrade Action**: Immediately rotate any default PINs (such as `1234`, `1111`, `2222`, `3333`) via Settings → Staff Accounts (new Admin credentials require >= 6 characters and reject common PINs).
- **Fresh Installations**: When no active Super Admin exists, `store.requiresInitialSetup()` returns `true`, prompting `completeInitialAdminSetup()` rather than seeding hardcoded passwords.

---

## 3. Google Apps Script Bridge Migration (Required If Using Google Sheets Sync)

Because `apps-script/Code.gs` now **fails closed** without hardcoded fallback tokens:
1. Open your Google Sheet → **Extensions → Apps Script** and paste the updated `apps-script/Code.gs`.
2. Go to **Project Settings → Script Properties** and add:
   - `POS_SYNC_TOKEN`: a randomly generated secret (**minimum 32 characters**).
   - `TELEGRAM_BOT_TOKEN`: *(optional)* your Telegram bot token from `@BotFather` (rotate your old token if it was previously stored in browser `localStorage`).
   - `TELEGRAM_CHAT_ID`: *(optional)* your shop alert chat/group ID.
3. Redeploy the Web App (**Deploy → Manage deployments → Edit → New version**).
4. In POS Settings → Cloud Sync, enter the same `POS_SYNC_TOKEN` and click **Test Connection** (now sent via POST body, never URL query string).

---

## 4. Migrating to the Django + PostgreSQL Backend (Phase 2)

1. Export a verified versioned backup from the POS browser (`BackupService.createBackup`).
2. Provision PostgreSQL and configure `.env` from `.env.example` (`DJANGO_SETTINGS_MODULE=pos_core.settings.prod`).
3. Run database migrations:
   ```bash
   python backend/manage.py migrate
   ```
4. Create the initial Super Admin account securely on the server (Argon2id hashed):
   ```bash
   python backend/manage.py createsuperuser
   ```
5. Import branches, categories, materials, products, and historical customer balances into PostgreSQL inside a staging/UAT environment first, verify totals against the browser Z-report, and then cut over POS terminals to the Nginx HTTPS endpoint.
