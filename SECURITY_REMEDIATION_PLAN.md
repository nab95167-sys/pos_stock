# POS Security Remediation Plan & Roadmap

**Application**: Cambodia Print & Frame Pro — POS & ERP System  
**Goal**: Remediate all 19 confirmed findings (6 Critical, 7 High, 4 Medium, 2 Low) in a structured, business-safe sequence that prioritizes **financial integrity, credential protection, and zero data loss**.

---

## Phase 1: Immediate Security Improvements (Days 1–3 — Containment & Quick Wins)

> **Objective**: Eliminate the highest-risk immediate exposures (hardcoded secrets, public destructive GAS endpoints, formula injection, XSS sinks, and web root leaks) even before full backend migration.

| Priority | Finding ID | Action Item | Owner | Verification Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **P0** | `POS-SEC-002` | Remove `'CPPOS_SECURE_TOKEN_2026'` fallback from `apps-script/Code.gs` and `js/pos-bundle.js`. Require a 32+ char random `POS_SYNC_TOKEN` in Apps Script `PropertiesService`; fail closed (`500`/`401`) if unset. | Dev / Admin | Calling `doPost` without a matching 32+ char token returns `401`. |
| **P0** | `POS-SEC-002` | Disable/remove `purgeDatabase`, `deleteRecord`, and arbitrary `updateRecord` actions in `apps-script/Code.gs`; make `Invoices`, `Payments`, and `Adjustments` append-only. | Backend / GAS | Calling `action: "purgeDatabase"` returns `403 Forbidden`. |
| **P0** | `POS-SEC-006` | Move `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` strictly into Apps Script `PropertiesService` (or backend vault). Remove `payload.token` and `payload.chat_id` acceptance from `Code.gs:98-116` and stop storing bot tokens in `localStorage`. Rotate the existing Telegram Bot Token via `@BotFather`. | Dev / Admin | `localStorage` contains zero Telegram tokens; `Code.gs` ignores client-supplied `token`/`chat_id`. |
| **P1** | `POS-SEC-011` | Add `sanitizeCell(val)` in `apps-script/Code.gs` (and client CSV exports) to prefix `'` before strings starting with `=`, `+`, `-`, `@`, `\t`, `\r`. | Dev | Syncing `customer_name = "=SUM(1,1)"` stores literal text in Google Sheets. |
| **P1** | `POS-SEC-010` | Add `sanitizeImageUrl()` allowlist (`https:` and validated `data:image/(png\|jpeg\|webp);base64,`) and HTML-escape attributes at `js/pos-bundle.js:2309, 9322, 11538`. | Frontend | Crafted `javascript:` or quote-breaking image URLs render empty/fallback icon. |
| **P1** | `POS-SEC-012` | Remove `*.bak_security`, `scratch/`, `debug-check.js`, `output.txt`, and `apps-script/` from the served web root (publish only clean `dist/`). Fix `server.ps1:48` path prefix check (`TrimEnd('\') + '\'`), remove `CORS: *`, and add security response headers. | DevOps / Dev | `GET /apps-script/Code.gs` and `GET /js/pos-bundle.js.bak_security` return `404`. |
| **P1** | `POS-SEC-007`, `POS-SEC-015` | Enforce attempt throttling/lockout on `AuthService.requestStepUpAuth` (`pos-bundle.js:3098-3140`), change default `auto_lock_inactivity` from `'never'` to `'5m'`, and force immediate change of default seeded PINs (`1234`, etc.). | Frontend / Admin | 5 invalid step-up PIN attempts trigger lockout; idle terminal locks after 5 minutes. |

---

## Phase 2: Before Production Deployment (Weeks 1–4 — Architectural Hardening)

> **Objective**: Establish a true server-side trust boundary so the POS is safe for multi-cashier, multi-terminal, and internet-connected business operations.

| Priority | Finding ID | Action Item | Owner | Verification Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **P0** | `POS-SEC-001`, `POS-SEC-008` | Deploy an authoritative Backend API (e.g., Node.js/TypeScript or Go) backed by **PostgreSQL** with ACID transactions (`BEGIN ... COMMIT`), `SELECT ... FOR UPDATE` stock locking, `CHECK (current_stock >= 0)`, and server-generated sequential invoice numbers. | Backend / Architect | Concurrent checkouts for the last 1 stock unit allow exactly 1 sale and cleanly reject the 2nd (`409`). |
| **P0** | `POS-SEC-003`, `POS-SEC-004` | Implement server-side authentication using **Argon2id** (unique random salts, zero plaintext fallback, zero default seed accounts) and opaque server-side sessions (Redis/PostgreSQL) via **`HttpOnly`, `Secure`, `SameSite=Strict`** cookies with instant revocation. | Backend | Session cookie flags verified; deactivated user session fails immediately with `401`. |
| **P0** | `POS-SEC-005` | Integrate **Bakong Open API** (`check_transaction_by_md5`) and/or **ABA PayWay** HMAC-signed webhooks on the backend. Require verified settlement + matching amount/currency + `Idempotency-Key` before marking KHQR/electronic orders `PAID`. | Backend / Payments | Unsettled or lower-amount KHQR payment cannot transition invoice to `PAID`. |
| **P1** | `POS-SEC-009` | Refactor all monetary storage and arithmetic to integer minor units (**USD cents** and **KHR riel**). Implement server-enforced role discount caps, manager step-up approval (`approver_id != actor_id`), and configurable VAT/Tax calculation. | Backend | Cashier attempting >5% discount without approval receives `403`; zero floating-point rounding drift. |
| **P1** | `POS-SEC-013` | Implement append-only PostgreSQL `audit_logs` (`REVOKE UPDATE, DELETE` from app DB user) covering all auth, RBAC, price, discount, sale, void, refund, stock, drawer, shift, export, and settings events, with automatic secret redaction. | Backend / DBA | App DB role cannot `UPDATE` or `DELETE` `audit_logs`; all 13 event categories verified. |
| **P1** | `POS-SEC-014` | Implement the 6-role RBAC model from `ROLE_PERMISSION_MATRIX.md` in backend authorization middleware, remove privilege-widening aliases, and enforce `branch_id` isolation on every query. | Backend | Automated RBAC matrix test verifies every `DENY` cell returns `403`. |
| **P1** | `POS-SEC-010`, `POS-SEC-012`, `POS-SEC-016` | Deploy behind **Nginx / Traefik** with TLS 1.2+/1.3, HSTS, strict HTTP `Content-Security-Policy` (no `'unsafe-inline'` scripts, `frame-ancestors 'none'`), `X-Frame-Options: DENY`, `Cache-Control: no-store`, strict CORS allowlist, and generic API error handler. | DevOps | Security headers scan grades A/A+; raw stack traces never returned to clients. |

---

## Phase 3: Within 30 Days (Operational Resilience & DevSecOps)

| Priority | Finding ID | Action Item | Owner | Verification Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **P2** | `POS-SEC-003` | Enforce **MFA (TOTP)** for `Super Admin`, `Administrator`, and `Accountant` roles, plus secure out-of-band password reset flow. | Backend | Admin login requires valid TOTP code. |
| **P2** | `POS-SEC-017` | Containerize frontend & backend with non-root hardened `Dockerfile`s (`USER node`, multi-stage build, read-only root FS). Establish isolated **SIT, UAT, and Production** environments with separate credentials and manual production release approvals. | DevOps | Containers run as non-root UID; SIT/UAT cannot reach Prod DB. |
| **P2** | `POS-SEC-017` | Configure CI/CD defensive security pipeline: **Gitleaks** (secret scanning), **Semgrep / CodeQL** (SAST), **npm audit / Trivy** (SCA & container image scan), IaC lint (**Checkov/Hadolint**), and automated **Security Regression Test Suite**. | DevSecOps | Pipeline blocks merge/deploy on Critical/High findings or leaked secrets. |
| **P2** | `POS-SEC-013` | Configure automated daily encrypted PostgreSQL backups to off-site object storage (S3/GCS with versioning & immutability) and conduct a documented restore drill into UAT. | DevOps / DBA | Verified restore drill completes within RTO/RPO target with checksum match. |
| **P3** | `POS-SEC-018`, `POS-SEC-019` | Replace `Math.random()` ID generation with `crypto.randomUUID()` / UUIDv7; self-host `Inter` & `Kantumruy Pro` fonts locally to remove external CDN dependencies. | Frontend / Backend | Zero `Math.random()` IDs; app works 100% offline with `font-src 'self'`. |

---

## Phase 4: Continuous Security Improvement (Ongoing)

1. **Monthly**: Review dependency advisories (SCA), apply OS/container/runtime security patches within SLA (Critical <= 48h, High <= 7d), and verify automated backup integrity.
2. **Quarterly**: Conduct staff user-access & role reviews (revoke departed cashiers/managers), review `audit_logs` for anomalous void/discount/cash-shortage patterns, and rotate integration secrets.
3. **Semi-Annually / Annually**: Run disaster recovery failover drills, review PCI DSS scope boundaries (confirm no cardholder data enters POS), and engage an authorized third-party penetration test before major architectural releases.
