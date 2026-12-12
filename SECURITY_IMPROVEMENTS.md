# Security Improvements Report — Cambodia Print & Frame Pro POS

**Branch**: `feature/security-hardening`  
**Date**: 2026-12-12  

---

## 1. Modular Security Architecture (`js/security/` + `scripts/build-bundle.js`)

All core client-side security, financial precision, storage, audit, backup, and synchronization logic has been extracted into clean, unit-testable modules under `js/security/` and compiled reproducibly into `js/pos-bundle.js` via `node scripts/build-bundle.js`:

| Module | File | Responsibility |
| :--- | :--- | :--- |
| **Sanitizers & Validators** | `js/security/sanitizers.js` | HTML escaping, `<img src>` URL allowlist, PNG/JPEG/WebP magic-byte verification, CSV/Sheet formula neutralization (`=,+,-,@`), JSON/CSV import validation, PII phone masking, deep secret redaction |
| **Monetary Precision** | `js/security/money.js` | Integer minor-unit USD cents & Cambodia 100៛ KHR rounding, quantity/price/discount/payment validators, CSPRNG IDs (`crypto.randomUUID()`) |
| **Auth & Sessions** | `js/security/crypto-auth.js` | Web Crypto PBKDF2-SHA256 (120,000 iterations + 16-byte random salt), zero plaintext/fallback hashing, safe legacy SHA-256 auto-migration, progressive brute-force lockout (login + step-up), HMAC-bound sessions with absolute (8h) & idle (5m) expiry |
| **Centralized RBAC** | `js/security/permissions.js` | Deny-by-default 6-role RBAC (`SUPER_ADMIN`, `ADMIN`, `MANAGER`, `CASHIER`, `ACCOUNTANT`, `INVENTORY_STAFF`), legacy `STOCK_MANAGER` normalization, role discount caps, Separation of Duties (`approver_id != actor_id`), last active Super Admin guard |
| **Storage & Migrations** | `js/security/storage-engine.js` | Real error reporting (removed unconditional `return savedLocal || true`), `QuotaExceededError` handling, atomic multi-key batching with automatic rollback, awaited IndexedDB transactions, v1/v2 → v3 backward-compatible migrations, cross-tab conflict detection |
| **Structured Audit Log** | `js/security/audit-log.js` | UUID-indexed structured events (`actor`, `action`, `entity`, `before/after`, `approval`, `reason`, `result`), SHA-256 tamper-evident hash chain, automatic secret scrubbing, authorized read access, blocked destructive `clearLogs()` |
| **Backup & Recovery** | `js/security/backup-service.js` | Versioned `PRINTPRO_BACKUP` envelope, SHA-256 checksum, optional password-protected AES-256-GCM encryption (PBKDF2 150k iter), dry-run preview, duplicate detection, automatic pre-restore snapshot, Admin-only restore with confirmation & rollback |
| **Integrations & Sync** | `js/security/integration-adapter.js` | Zero hardcoded tokens, no tokens in URL query strings, `AbortController` timeouts, exponential backoff retries, notification `event_id` deduplication, PII minimization, durable `SyncQueueService` (`PENDING/SYNCED/FAILED/CONFLICT`) |

---

## 2. Hardened Server, Apps Script & Backend Architecture

1. **Frontend CSP & DOM Hardening (`index.html`, `js/pos-bundle.js`)**:
   - Removed `'unsafe-inline'` from `script-src` and removed the inline `onsubmit="return false;"` handler.
   - Added `object-src 'none'; base-uri 'self'; form-action 'self';` to CSP.
   - Wrapped all `<img src>` sinks (product cards, KHQR display, debtor reminder KHQR) with `SecurityUtil.sanitizeImageUrl()` + `SecurityUtil.escapeHtml()`.
   - Protected `ReportsView.exportCsv()` with `EXPORT_REPORTS` RBAC, formula neutralization, UTF-8 BOM (`\uFEFF`) for Khmer Unicode, and `REPORT_EXPORTED` audit logging.
2. **Google Apps Script Bridge (`apps-script/Code.gs`, `google-apps-script/Code.gs`)**:
   - Removed hardcoded `'CPPOS_SECURE_TOKEN_2026'` fallback; fails closed (`500`/`401`) if 32+ char `POS_SYNC_TOKEN` is unset in `PropertiesService`.
   - Removed token handling from `doGet` URL query parameters; enforced constant-time comparison in `doPost` body.
   - Disabled destructive `purgeDatabase`, `deleteRecord`, and arbitrary `updateRecord` endpoints (`403 Forbidden`); enforced append-only behavior for `Invoices`, `Payments`, and `Adjustments`.
   - Restricted `sendTelegram` to use `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` strictly from `PropertiesService` with `CacheService` event deduplication.
   - Added `sanitizeCell`/`sanitizeRow` formula neutralization on all sheet writes and generic error handling.
3. **Local Static Host (`server.ps1`)**:
   - Removed default PIN output (`Default PIN: 1234`), fixed trailing-slash path traversal check, allowlisted only `index.html`, `css/`, `js/`, `assets/`, blocked `.bak_security`/`.env`/`apps-script/`/`backend/`/`scratch/`, removed wildcard `CORS: *`, and added HTTP security headers (`X-Frame-Options: DENY`, `nosniff`, `Cache-Control: no-store`, strict CSP with `frame-ancestors 'none'`).
4. **Incremental Authoritative Backend (`backend/`)**:
   - Implemented **Django + Django REST Framework + PostgreSQL** backend with Argon2id password hashing, server-side `HttpOnly`/`Secure`/`SameSite=Strict` sessions, CSRF protection, rate limiting, 17 relational models with `CheckConstraint`/`UniqueConstraint`, `@transaction.atomic` + `select_for_update()` checkout/void/refund services, append-only `AuditLog`, HMAC-SHA256 payment webhook verification, and conflict-detecting offline sync receiver.

---

## 3. Documented Limitations of Browser-Only Mode

When running solely in the browser without the Django backend (`backend/`):
- **Client-side RBAC & Auth**: Protects against casual counter mistakes, accidental cross-role edits, and offline misuse, but a skilled local attacker with DevTools access to the browser profile can inspect or modify browser storage.
- **Payment Settlement Verification**: True Bakong/ABA PayWay settlement confirmation requires the Django backend webhook/API verifier (`backend/pos_api/views.py:PaymentWebhookView`).
- **Recommendation**: Deploy the included Docker + Django + PostgreSQL stack (`DEPLOYMENT_GUIDE.md`) for multi-terminal or internet-facing production use.
