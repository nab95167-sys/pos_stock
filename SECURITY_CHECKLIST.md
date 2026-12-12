# POS Application Security Verification Checklist (Post-Hardening)

**Application**: Cambodia Print & Frame Pro — POS & ERP System  
**Branch**: `feature/security-hardening`  
**Status Legend**: `✅ Completed and tested` | `🟡 Implemented but not fully verified` | `🔴 Pending` | `⚪ Not applicable`

---

## 1. Authentication & PIN Security
- ✅ PBKDF2-SHA256 (120,000 iterations + unique 16-byte random salt) in browser (`js/security/crypto-auth.js`)
- ✅ Argon2id password hashing in Django backend (`backend/pos_core/settings/base.py`, verified by `test_argon2_hash_and_lockout`)
- ✅ Plaintext PIN & `fallback_*` hashing paths removed (rejected explicitly)
- ✅ Safe automatic legacy SHA-256 → PBKDF2-SHA256 migration on successful login (verified in unit tests + live browser)
- ✅ Hardcoded default PIN reset block (`defaultPins`/`defaultHashes`) removed from `Store.loadState()` and `Store.saveUser()`; `completeInitialAdminSetup()` added for fresh installs
- ✅ Failed login attempt limits, progressive retry delays, and temporary lockout on BOTH login and Manager Step-Up Auth
- ✅ Automatic session expiration (8h absolute + 5m default idle lock) & complete auth state clearing on logout
- ✅ Zero PINs/passwords/tokens in logs (`SanitizerService.redactSecrets` + `AuditLogService`)
- 🔴 TOTP Multi-Factor Authentication (MFA) enrollment UI (model field `User.mfa_enabled` prepared; TOTP verification endpoint pending Phase 3)

## 2. Authorization & Role Management
- ✅ Centralized deny-by-default `PermissionService` (frontend) & `backend/pos_api/permissions.py` (Django DRF)
- ✅ All 6 enterprise roles supported (`SUPER_ADMIN`, `ADMIN`, `MANAGER`, `CASHIER`, `ACCOUNTANT`, `INVENTORY_STAFF`, plus legacy `STOCK_MANAGER` normalization)
- ✅ Removed privilege-widening `settings -> MANAGE_USERS` alias
- ✅ Business-logic enforcement for sales, price changes, restricted discounts, inventory adjustments, voids, refunds, user management, report exports, and backup restoration
- ✅ Manager approval & Separation of Duties (`approver_id != actor_id`) enforced
- ✅ Last active Super Admin protection preserved on frontend and backend

## 3. Storage & Financial Transaction Integrity
- ✅ Removed unconditional `return savedLocal || true;` in `LocalStorageRepository.set()`
- ✅ Atomic batch writes with automatic snapshot/rollback on `QuotaExceededError` (`StorageEngine.writeAtomicSync` / `writeAtomicAsync`)
- ✅ Schema versioning (`v3`) & backward-compatible data migrations without wiping existing data
- ✅ Cross-tab conflict detection (`storage` listener) & durable offline `SyncQueueService` (`PENDING/SYNCED/FAILED/CONFLICT`)
- ✅ Integer minor-unit monetary arithmetic (`MoneyService` USD cents & 100៛ KHR rounding) + `exchange_rate_snapshot` per invoice
- ✅ CSPRNG transaction IDs (`crypto.randomUUID()`), `idempotency_key` deduplication, negative-stock guard, partial payment & balance validation
- ✅ Immutable original invoices + `Store.refundInvoice()` + hardened `Store.voidInvoice()` (mandatory reason, duplicate restock/refund prevention)
- ✅ Django `@transaction.atomic` + `select_for_update()` checkout/void/refund services + DB `CheckConstraint`s verified in `pos_api/tests.py`

## 4. Frontend, Third-Party Integrations & Audit Logging
- ✅ Strict CSP in `index.html` (`script-src 'self'`, zero `'unsafe-inline'` scripts, zero `'unsafe-eval'`, inline `onsubmit=` removed) — verified 0 CSP violations in live browser
- ✅ `<img src>` XSS sinks sanitized via allowlist (`sanitizeImageUrl`) + magic-byte file validator
- ✅ Spreadsheet formula injection neutralized in CSV exports (`ReportsView.exportCsv`) and Google Sheets sync (`apps-script/Code.gs`) with Khmer Unicode preserved (`\uFEFF`)
- ✅ Hardcoded `'CPPOS_SECURE_TOKEN_2026'` removed; `Code.gs` fails closed, disables `purgeDatabase`/`deleteRecord`, and loads Telegram credentials strictly from `PropertiesService`
- ✅ Auth tokens removed from URL query parameters (`POST` body only); timeouts, retries, `event_id` deduplication, and PII phone masking implemented
- ✅ Centralized structured `AuditLogService` (hash-chained, redacted, role-restricted, blocks `clearLogs()`) + Django immutable `AuditLog` model
- ✅ Versioned, SHA-256 checksummed, optional AES-256-GCM encrypted `BackupService` with preview, pre-restore snapshot, confirmation, and Admin-only restore

## 5. Deployment, DevOps & Production Readiness
- 🟡 `Dockerfile`, `Dockerfile.frontend`, `deploy/nginx.conf`, `docker-compose.yml`, `.env.example`, `.dockerignore`, and `dev`/`sit`/`uat`/`prod` Django settings implemented — **container build & PostgreSQL runtime not executed locally** (`docker` not installed on this host)
- ✅ Hardened `server.ps1` (path allowlist, trailing-slash traversal fix, no wildcard CORS, no default PIN printed, HTTP security headers)
- ⚪ PCI DSS cardholder storage: Not applicable while card payments remain outside the application (no PAN/CVV inputs or storage exist)
