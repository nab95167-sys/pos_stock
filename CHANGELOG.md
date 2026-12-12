# Changelog — Cambodia Print & Frame Pro POS

## [3.0.0-security] — 2026-12-12 (`feature/security-hardening`)

### Security (Phase 1)
- **Authentication**: Replaced static-salted SHA-256 PIN hashing with Web Crypto **PBKDF2-SHA256** (120,000 iterations, 16-byte random salt). Removed insecure `fallback_${pin}` plaintext path and hardcoded `defaultPins`/`defaultHashes` in `Store.loadState()` and `Store.saveUser()`. Added safe automatic PBKDF2 migration on successful login and `completeInitialAdminSetup()` for fresh installations.
- **Brute-Force & Sessions**: Added progressive retry delays and per-scope lockout to BOTH primary login and Manager Step-Up Approval (`BruteForceService`). Upgraded `SessionSecurity` to HMAC-SHA256 with random 32-byte session nonces, 8-hour absolute expiry, and 5-minute default idle auto-lock.
- **Centralized RBAC**: Introduced deny-by-default `PermissionService` supporting 6 enterprise roles (`SUPER_ADMIN`, `ADMIN`, `MANAGER`, `CASHIER`, `ACCOUNTANT`, `INVENTORY_STAFF`, with legacy `STOCK_MANAGER` normalization). Removed `settings -> MANAGE_USERS` privilege escalation alias. Enforced permissions in `Store` business logic (`POS_SELL`, `PRODUCT_CHANGE_PRICE`, `VOID_INVOICE`, `REFUND_INVOICE`, `EXPORT_REPORTS`, `BACKUP_RESTORE`, `MANAGE_USERS`).
- **Financial & Transaction Integrity**: Refactored `PricingEngine` to integer minor units (`MoneyService`: USD cents & 100៛ KHR rounding). Upgraded `Store.completeSale()` with atomic in-memory + `localStorage` rollback on write failure, CSPRNG `transaction_uuid`, `idempotency_key` deduplication, `exchange_rate_snapshot`, negative-stock guard, and role-based discount caps requiring manager approval. Added `Store.refundInvoice()` and hardened `Store.voidInvoice()` with mandatory reasons and duplicate stock-restoration prevention.
- **Storage & Migrations**: Removed unconditional `return savedLocal || true;` in `LocalStorageRepository.set()`. Added `StorageEngine` with real `QuotaExceededError` handling, atomic multi-key batch writes with rollback, schema versioning (`v3`), backward-compatible migrations, and cross-tab conflict detection.
- **Frontend & Export Hardening**: Tightened CSP in `index.html` (`script-src 'self'`, removed inline `onsubmit`). Sanitized `<img src>` sinks via strict URL allowlist (`sanitizeImageUrl`). Protected CSV exports and Google Sheets sync against spreadsheet formula injection while preserving Khmer Unicode (`\uFEFF` BOM).
- **Apps Script & Local Server**: Removed `'CPPOS_SECURE_TOKEN_2026'` fallback from `apps-script/Code.gs`, disabled `purgeDatabase`/`deleteRecord`/`updateRecord`, moved Telegram credentials strictly to `PropertiesService`, and hardened `server.ps1` with strict asset allowlisting and HTTP security headers.
- **Audit Logging & Encrypted Backups**: Upgraded `SecurityAuditLog` to structured redacted records with SHA-256 hash chaining and blocked destructive log purging. Added `BackupService` with versioned SHA-256 checksums, optional AES-256-GCM encryption, preview, automatic pre-restore snapshot, and Admin-only confirmed restore.

### Added (Phase 2 & Phase 5)
- **Django DRF + PostgreSQL Backend (`backend/`)**: 17 relational models, Argon2id auth, server-side sessions, deny-by-default DRF RBAC, `@transaction.atomic` checkout/void/refund services, HMAC payment webhook endpoint, offline sync conflict receiver, `/api/v1/health/`, and split `dev`/`sit`/`uat`/`prod` settings.
- **Modular Security Core (`js/security/`) & Build Script (`scripts/build-bundle.js`)**.
- **Automated Security Regression Tests**: `tests/security-regression.test.js` and `backend/pos_api/tests.py`.
- **DevOps & Deployment**: Non-root `Dockerfile`, `Dockerfile.frontend`, `deploy/nginx.conf`, `docker-compose.yml`, `.env.example`, `.dockerignore`.
