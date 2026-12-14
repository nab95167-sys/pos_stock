# Defensive Authentication & Authorization Security Review

**Application**: Cambodia Print & Frame Pro — POS & ERP System  
**Repository Branch Reviewed**: `feature/security-hardening` (Read-Only Source Code Review)  
**Review Date**: 2026-12-12  
**Reference Standards**: OWASP ASVS v4.0 (V2 Authentication, V3 Session Management, V4 Access Control), OWASP Top 10 (2021), OWASP API Security Top 10 (2023), CWE  

---

## 1. Executive Verdict: Genuine, Browser-Only, or Simulated Login?

### Verdict: **Browser-Only Authentication in the Active Website** (with an Unwired Genuine Django Backend in `backend/`)

Your repository currently contains **two separate authentication implementations**:

1. **What the Live Website Actually Runs (`index.html` + `js/pos-bundle.js`)**: **Browser-Only Authentication (NOT genuine server-side authentication, though more structured than a trivial mock/simulated login).**
   - It performs real cryptographic verification in the browser using Web Crypto **PBKDF2-SHA256** (120,000 iterations + 16-byte random salt) with automatic legacy SHA-256 migration, brute-force lockout counters, HMAC-signed `sessionStorage` tokens, and centralized deny-by-default RBAC (`js/security/crypto-auth.js`, `js/security/permissions.js`, `js/pos-bundle.js:19442-19560`).
   - **However**, `index.html` / `js/pos-bundle.js` **never sends login credentials, session checks, or financial checkouts to a backend server**. All user accounts, password hashes, session tokens, lockout counters, and financial ledgers live inside the user's browser (`localStorage` and `sessionStorage`).
2. **What Exists in `backend/` (`backend/pos_api/`)**: **Genuine Server-Side Authentication & Authorization — Implemented & Unit-Tested, but NOT Yet Wired to the Frontend UI or Deployed.**
   - `backend/pos_api/views.py` (`LoginView`, `LogoutView`, `CheckoutView`, `VoidInvoiceView`, `RefundInvoiceView`) implements genuine Argon2id hashing, server-side database sessions (`HttpOnly`, `SameSite=Strict`, `Secure` in prod), server-side account lockout (`429`), DRF rate throttling, and PostgreSQL `@transaction.atomic` financial authorization.
   - Because `js/pos-bundle.js` does not yet call `/api/v1/auth/login/` or `/api/v1/sales/checkout/`, this backend does **not** currently protect the live browser POS until connected and deployed.

---

## 2. Direct Answers to Key Security Questions

| Question | Direct Answer | Why (Supporting Evidence) |
| :--- | :---: | :--- |
| **Is my login genuine or simulated?** | **Browser-Only** (Genuine backend exists in `backend/` but is unwired) | Active login (`js/pos-bundle.js:19442-19560`) verifies real PBKDF2-SHA256 hashes locally in the browser against `localStorage` (`printpro_users`) without any server round-trip. It is not a fake `if (true)` bypass, but it lacks a server trust boundary. |
| **Is my login suitable for production?** | **NO** (Not in current browser-only mode) | Browser-side auth, `sessionStorage` tokens, client-side password recovery with hardcoded Web3Forms key (`js/pos-bundle.js:7653`), seeded default demo accounts (`4450-4456`), and unauthenticated `Store.resetAllPasswords()` (`5435-5455`) are unsuitable for production. Suitable only after wiring to the deployed Django backend and removing the insecure recovery/default-reset code. |
| **Are my financial records adequately protected?** | **NO** (in browser mode) / **YES once Django + PostgreSQL is wired & deployed** | Although `Store.completeSale()`, `voidInvoice()`, and `refundInvoice()` implement atomic rollback, idempotency, and RBAC in JS, all invoices/payments/stock still sit in mutable browser `localStorage`/`IndexedDB`. Google Apps Script (`apps-script/Code.gs`) is hardened to append-only for `Invoices`/`Payments`, but lacks per-user authentication. |
| **Are administrator permissions properly enforced?** | **NO** (Frontend-only in active UI; **YES** inside unwired `backend/pos_api/`) | `PermissionService` enforces deny-by-default 6-role RBAC and last Super Admin protection in JS, but a user with DevTools can modify browser storage/JS state, and `Store.resetAllPasswords()` (`js/pos-bundle.js:5435`) has no permission check at all. |
| **Can this application safely support multiple cashiers?** | **NO** (in browser-only mode) | Multi-cashier counters require centralized server-side auth, per-cashier server sessions, server-enforced shift & discount controls, and ACID inventory locking across terminals—which require wiring the frontend to `backend/pos_api/` + PostgreSQL. |
| **Which security improvements should be implemented first?** | **Top 4 P0 Fixes** | 1. Wire `js/pos-bundle.js` login, session, and checkout/void/refund calls to the Django DRF backend (`/api/v1/`) and deploy behind HTTPS.<br>2. Remove `Store.resetAllPasswords()` (`5435-5455`) and stop seeding hardcoded demo accounts (`4450-4456`, `4647-4655`) in production builds.<br>3. Replace the entire client-side password recovery wizard (`7613-7730`, `19606-20667`), revoke/remove the hardcoded Web3Forms key (`7653`), stop sending plaintext passwords by email (`7675`) or OTPs to shared Telegram (`20060`).<br>4. Remove client-side storage of `telegram_bot_token` / `cloud_sync_token` and enable MFA (TOTP) for Admin/Super Admin/Accountant roles. |

---

## 3. Detailed 15-Area Control Assessment Matrix

Legend: `✅ Properly implemented` | `🟡 Partially implemented` | `🔴 Insecure implementation` | `❌ Missing implementation` | `⚪ Not verified`

| # | Security Area | Status | Enforced By | Primary Source References | Risk Severity |
| :---: | :--- | :---: | :---: | :--- | :---: |
| **1** | Username & password verification | 🟡 Partially implemented | Frontend (active) / Backend (unwired) | `js/pos-bundle.js:19442-19560`, `5500-5595`; `backend/pos_api/views.py:34-70` | **HIGH** |
| **2** | PIN hashing & credential storage | 🟡 Partially implemented | Frontend (active) / Backend (unwired) | `js/security/crypto-auth.js:61-147`; `js/pos-bundle.js:4450-4456, 5435-5455`; `backend/pos_core/settings/base.py:55-58` | **CRITICAL** |
| **3** | Session creation & validation | 🟡 Partially implemented | Frontend (active) / Backend (unwired) | `js/security/crypto-auth.js:239-330`; `js/pos-bundle.js:3271-3298, 20673-20691`; `backend/pos_core/settings/base.py:67-73` | **CRITICAL** |
| **4** | Login & logout functionality | 🟡 Partially implemented | Frontend (active) / Backend (unwired) | `js/pos-bundle.js:5102-5117, 19442-19560`; `backend/pos_api/views.py:34-77` | **HIGH** |
| **5** | Authentication state persistence | 🔴 Insecure implementation | Frontend only (active) | `js/security/crypto-auth.js:264-281`; `js/pos-bundle.js:5460-5470, 20673-20691` | **CRITICAL** |
| **6** | Role-based access control (RBAC) | 🟡 Partially implemented | Both (Backend unwired) | `js/security/permissions.js:1-143`; `js/pos-bundle.js:5065-5095`; `backend/pos_api/permissions.py:1-66` | **HIGH** |
| **7** | Administrator & cashier permissions | 🟡 Partially implemented | Both (Backend unwired) | `js/security/permissions.js:27-143`; `js/pos-bundle.js:5097-5255, 5435-5455`; `backend/pos_api/permissions.py` | **CRITICAL** |
| **8** | Terminal locking & unlocking | 🟡 Partially implemented | Frontend only | `js/pos-bundle.js:5037-5060, 5102-5107, 5255-5265, 20694` | **MEDIUM** |
| **9** | Failed login attempt protection | 🟡 Partially implemented | Both (Backend unwired) | `js/security/crypto-auth.js:158-226`; `js/pos-bundle.js:3227-3268, 5185-5240`; `backend/pos_api/views.py:42-60` | **HIGH** |
| **10** | Password recovery functionality | 🔴 Insecure implementation | Frontend only | `js/pos-bundle.js:7613-7730, 19606-20667` | **CRITICAL** |
| **11** | Default & demonstration accounts | 🔴 Insecure implementation | Frontend only | `js/pos-bundle.js:4450-4456, 4647-4655, 5435-5455` | **CRITICAL** |
| **12** | Browser storage security | 🔴 Insecure implementation | Frontend only | `js/security/storage-engine.js`; `js/pos-bundle.js:4450-4560` | **HIGH** |
| **13** | Backend authentication & authorization | 🟡 Partially implemented | Backend (unwired / undeployed) | `backend/pos_api/views.py`, `backend/pos_api/permissions.py`; `apps-script/Code.gs:24-155` | **HIGH** |
| **14** | Financial transaction authorization | 🟡 Partially implemented | Both (Backend unwired) | `js/pos-bundle.js:6500-7080`; `backend/pos_api/services.py:55-290`; `backend/pos_api/views.py:80-175` | **CRITICAL** |
| **15** | Sensitive data protection | 🔴 Insecure implementation | Both (gaps in active frontend) | `js/pos-bundle.js:7653, 7675, 20060, 20658`; `js/security/sanitizers.js`; `js/security/audit-log.js` | **CRITICAL** |

---

## 4. Detailed Findings & Evidence Across All 15 Areas

### 1. Username and Password Verification — 🟡 Partially Implemented (`HIGH`)
- **Enforcement**: Frontend only in active site (`js/pos-bundle.js:19442-19560`, `5500-5595`); Django backend `LoginView` (`backend/pos_api/views.py:34-70`) exists and is tested, but not called by the frontend.
- **Evidence**: `submitLogin()` (`19474-19478`) looks up users locally in `store.users` (sourced from `localStorage`) and verifies credentials via `SecurityUtil.verifyPinDetailed()` (`19500`). Notice `19474-19492` also permits login by internal `user.id` or display name if a staff card is active.
- **Business Impact**: Because verification runs locally inside the browser, any person with access to the browser runtime can bypass login checks locally.
- **Recommendation**: Route `submitLogin()` to `POST /api/v1/auth/login/` on the Django backend and treat browser verification strictly as an optional offline-unlock cache only when explicitly approved for offline resilience.

### 2. PIN Hashing and Credential Storage — 🟡 Partially Implemented (`CRITICAL`)
- **Enforcement**: Frontend (`js/security/crypto-auth.js:61-147`) and unwired Backend (`backend/pos_core/settings/base.py:55-58`).
- **Evidence**:
  - **Strengths**: `CryptoAuthService.hashSecret()` uses Web Crypto **PBKDF2-SHA256** (120,000 iterations + 16-byte random salt), rejects `fallback_*` and plaintext strings (`95-98`), and auto-migrates legacy SHA-256 hashes on login (`js/pos-bundle.js:19505-19520`). Django uses **Argon2id**.
  - **Gaps**: In the active browser site, all staff `pin_hash` values are stored in browser `localStorage` (`printpro_users`). Any staff member using the shared POS browser can read every colleague's hash (including legacy 4-digit SHA-256 hashes for accounts that have not yet logged in) or overwrite `printpro_users` directly.
- **Business Impact**: Offline guessing of un-migrated 4-digit legacy hashes or direct `localStorage` replacement grants immediate `SUPER_ADMIN` access on that terminal.
- **Recommendation**: Store credentials exclusively in PostgreSQL (Argon2id) via the Django backend; never send `pin_hash` values to browser `localStorage`.

### 3. Session Creation and Validation — 🟡 Partially Implemented (`CRITICAL`)
- **Enforcement**: Frontend (`js/security/crypto-auth.js:239-330`, `js/pos-bundle.js:3271-3298`) and unwired Backend (`backend/pos_core/settings/base.py:67-73`).
- **Evidence**: `SessionService.createSession()` signs a payload with HMAC-SHA256 using a random 32-byte `nonce` and stores **both** the `nonce` and `signature` in `sessionStorage` (`printpro_session_token`). While this detects naive role edits, any script or user with access to `sessionStorage` also holds the HMAC signing key (`nonce`).
- **Business Impact**: No server-side session authority or central revocation exists when a cashier is terminated or a device is compromised.
- **Recommendation**: Use the Django backend's database-backed session cookies (`HttpOnly`, `Secure`, `SameSite=Strict`) and remove client-side session signing.

### 4. Login and Logout Functionality — 🟡 Partially Implemented (`HIGH`)
- **Enforcement**: Frontend (`js/pos-bundle.js:5102-5117, 19524-19539`) and unwired Backend (`backend/pos_api/views.py:34-77`).
- **Evidence**: `AuthService.logout()` calls `lockTerminal()`, setting `AuthService.isLocked = true`, `store.currentUser = null`, and clearing `sessionStorage`. However, it calls native `confirm()` (`5113`), does not invalidate any server session, and leaves all business data (`printpro_users`, `printpro_invoices`, `printpro_customers`, `printpro_settings`) intact in `localStorage` and `IndexedDB`.
- **Business Impact**: On shared counter terminals, logging out hides the UI but does not protect stored customer PII or financial records from browser inspection.
- **Recommendation**: Call `POST /api/v1/auth/logout/` on the Django backend, clear in-memory sensitive caches, and keep authoritative customer/financial records on the server.

### 5. Authentication State Persistence — 🔴 Insecure Implementation (`CRITICAL`)
- **Enforcement**: Frontend only (`js/pos-bundle.js:5460-5470, 20673-20691`).
- **Evidence**: On page reload (`20673-20681`), the app trusts `SessionSecurity.validateSession(store.users)` from `sessionStorage` and unlocks the UI locally. Because both the session token and its HMAC key (`nonce`) plus the user directory (`printpro_users`) live in client-controlled browser storage, client authentication state is inherently forgeable on the local device.
- **Business Impact**: Local privilege escalation to `SUPER_ADMIN` without knowing the administrator's password.
- **Recommendation**: Determine authenticated identity solely via `GET /api/v1/auth/me/` backed by an `HttpOnly` server session cookie.

### 6. Role-Based Access Control (RBAC) — 🟡 Partially Implemented (`HIGH`)
- **Enforcement**: Frontend (`js/security/permissions.js`, `js/pos-bundle.js:5065-5095`) and unwired Backend (`backend/pos_api/permissions.py`).
- **Evidence**: Centralized deny-by-default 6-role model (`SUPER_ADMIN`, `ADMIN`, `MANAGER`, `CASHIER`, `ACCOUNTANT`, `INVENTORY_STAFF`, plus legacy `STOCK_MANAGER` mapping) removes previous `settings -> MANAGE_USERS` escalation. Enforced in both `Store` methods and Django DRF permission classes.
- **Business Impact**: Effective for workflow hygiene and UI separation, but unenforceable against a motivated insider while running purely in the browser.
- **Recommendation**: Enforce every sensitive API mutation through Django DRF `require_pos_permission(...)` endpoints with server-derived `branch_id` isolation.

### 7. Administrator and Cashier Permissions — 🟡 Partially Implemented (`CRITICAL`)
- **Enforcement**: Frontend + unwired Backend (`js/security/permissions.js`, `js/pos-bundle.js:5097-5255, 5435-5455`).
- **Evidence**:
  - **Strengths**: Last active Super Admin protection (`5097-5100`), Cashier 5% discount cap (`js/security/permissions.js:23`), Manager step-up approval (`5119-5240`) with Separation of Duties (`canApproveSensitiveAction`), and business-logic checks on `saveProduct`, `completeSale`, `voidInvoice`, `refundInvoice`, `saveUser`, `exportCsv`, and `restoreBackup`.
  - **Critical Gap**: `Store.resetAllPasswords()` (`js/pos-bundle.js:5435-5455`) performs **zero authentication or permission check**, resets every user's password hash back to hardcoded legacy SHA-256 defaults, and resets `BruteForceDefender`!
- **Business Impact**: Any code path or console invocation calling `store.resetAllPasswords()` immediately resets all admin and staff credentials back to known default hashes and clears brute-force lockouts.
- **Recommendation**: Permanently delete `Store.resetAllPasswords()` from `js/pos-bundle.js` and handle all password resets exclusively on the backend.

### 8. Terminal Locking and Unlocking — 🟡 Partially Implemented (`MEDIUM`)
- **Enforcement**: Frontend only (`js/pos-bundle.js:5037-5060, 5102-5107, 5255-5265, 20694`).
- **Evidence**: Auto-lock inactivity defaults to `5m` (`5046`), locks `AuthService.isLocked = true`, clears `sessionStorage`, and denies `AuthService.hasPermission()` while locked. However, unlocking (`unlockTerminal` at `5255`) relies on local browser PIN verification and the lock screen is a client-side DOM overlay.
- **Business Impact**: Protects against casual walk-up counter misuse, but cannot defend against a user inspecting DOM/storage on an unlocked OS account.
- **Recommendation**: Combine OS-level kiosk/user lock, server-side idle session expiration (`SESSION_COOKIE_AGE` + sliding idle timeout), and backend PIN unlock endpoint.

### 9. Failed Login Attempt Protection — 🟡 Partially Implemented (`HIGH`)
- **Enforcement**: Frontend (`js/security/crypto-auth.js:158-226`, `js/pos-bundle.js:5185-5240`) and unwired Backend (`backend/pos_api/views.py:42-60`).
- **Evidence**: Progressive retry delays and 5-failure temporary lockouts (120s / 600s) protect both primary login and Manager Step-Up PIN prompts. Django `LoginView` additionally persists `failed_login_count` and `locked_until` in the database and applies DRF `auth_login` rate throttling (`10/min`).
- **Gap**: In active browser-only mode, `BruteForceService` persists lockout state in `localStorage` (`printpro_login_security_v2`), which can be cleared via browser DevTools or a fresh Incognito window.
- **Business Impact**: Unlimited credential guessing remains possible in browser-only mode.
- **Recommendation**: Enforce failed-attempt counters strictly on the Django backend (`LoginView` + dedicated server-side `/api/v1/auth/step-up/` endpoint).

### 10. Password Recovery Functionality — 🔴 Insecure Implementation (`CRITICAL`)
- **Enforcement**: Frontend only (`js/pos-bundle.js:7613-7730, 19606-20667`).
- **Evidence (Multiple Severe Defects)**:
  1. **Client-Side OTP Generation & Validation**: `_wizardState` (`19675, 20039-20045`) generates and holds the 6-digit OTP in browser memory; the browser itself decides whether OTP verification succeeded.
  2. **Hardcoded Third-Party API Key in Frontend JS**: `sendEmailResetCode()` (`7653`) and `sendNewPasswordToEmail()` (`7716`) embed a hardcoded `access_key` for `https://api.web3forms.com/submit` directly in public frontend source code *(value redacted)*.
  3. **Insecure Local Fallback Exposes OTP**: `sendEmailResetCode()` (`7672`) returns `{ success: true, method: 'local', fallbackCode: otpCode }` whenever external dispatch fails.
  4. **OTP Sent to Shared Telegram Group**: Lines `20060-20070` broadcast password recovery details/OTP via the shop's shared Telegram bot/chat stored in `localStorage`, exposing admin recovery codes to everyone in the group.
  5. **Plaintext New Password Emailed & Auto-Filled**: `sendNewPasswordToEmail()` (`7675-7730`) emails the user's new password in plaintext via third-party Web3Forms, `_lastResetPassword` (`19679, 20658`) auto-fills it into the login box, and `#input-otp?code=...` (`19952`) accepts OTPs via URL parameters.
  6. **No Backend Recovery Endpoint**: `backend/pos_api/views.py` does not yet provide a server-side password reset flow.
- **Business Impact**: Complete account takeover of `SUPER_ADMIN` or any staff account without email access, plus third-party leakage of reset codes and new passwords.
- **Recommendation**: Disable and remove the client-side OTP/Web3Forms recovery wizard immediately, revoke the exposed Web3Forms access key, never email plaintext passwords or broadcast OTPs to shared Telegram groups, and implement server-side single-use signed reset tokens (15-minute expiry) on the Django backend with admin out-of-band reset for cashiers.

### 11. Default and Demonstration Accounts — 🔴 Insecure Implementation (`CRITICAL`)
- **Enforcement**: Frontend only (`js/pos-bundle.js:4450-4456, 4647-4655, 5435-5455`).
- **Evidence**:
  - `LocalStorageRepository.initDefaults()` (`4450-4456`) seeds 4 default accounts (`superadmin`, `admin`, `dara`, `vibol`) with known legacy SHA-256 hashes on any new browser profile.
  - `LocalStorageRepository.importAll()` (`4647-4655`) injects a fallback `usr_superadmin` with a hardcoded legacy SHA-256 hash if a dump lacks a Super Admin.
  - `Store.resetAllPasswords()` (`5435-5455`) resets all users to hardcoded legacy hashes and includes inline comments documenting the default PINs *(values redacted)*.
- **Business Impact**: Anyone deploying or opening the app with a fresh browser profile receives predictable default Super Admin credentials known from public source code.
- **Recommendation**: Remove all hardcoded user hashes and default accounts from production bundles (`initDefaults`, `importAll`, `resetAllPasswords`), and require first-time secure administrator creation (`completeInitialAdminSetup` locally / `manage.py createsuperuser` on Django).

### 12. Browser Storage Security — 🔴 Insecure Implementation (`HIGH`)
- **Enforcement**: Frontend only (`js/security/storage-engine.js`, `js/pos-bundle.js:4450-4560`).
- **Evidence**: Storage error reporting, atomic multi-key rollback on `QuotaExceededError`, and backward-compatible v3 migrations are properly implemented. However, `localStorage` and `IndexedDB` still persist unencrypted staff `pin_hash` records, customer PII (names, phone numbers, debt balances), full financial ledgers, and user-configured integration settings (`telegram_bot_token`, `cloud_sync_token` if entered in Settings).
- **Business Impact**: Any XSS vulnerability, malicious browser extension, or unauthorized person with access to the POS browser profile can extract all customer data, financial records, and stored tokens.
- **Recommendation**: Move authoritative user, customer, financial, and integration secret storage exclusively to the Django PostgreSQL backend; restrict browser storage to minimal non-sensitive UI preferences and encrypted/ephemeral offline sync queues.

### 13. Backend Authentication and Authorization — 🟡 Partially Implemented (`HIGH`)
- **Enforcement**: Backend (`backend/pos_api/`, `apps-script/Code.gs`).
- **Evidence**:
  - **Django DRF Backend (`backend/pos_api/`)**: Properly implements Argon2id auth, server-side sessions, DB lockout, DRF throttling, deny-by-default 6-role RBAC, branch scoping, immutable `AuditLog`, and HMAC payment webhooks (6/6 automated tests passing). **Status gap**: not yet connected to the frontend UI or deployed.
  - **Google Apps Script Bridge (`apps-script/Code.gs:24-155`)**: Hardened to fail closed without a 32+ char `POS_SYNC_TOKEN` in `PropertiesService`, disables `purgeDatabase`/`deleteRecord`/`updateRecord`, enforces append-only for financial sheets, and keeps Telegram tokens server-side. **Inherent limitation**: still uses a single shared sync token rather than per-user authentication/RBAC.
- **Business Impact**: Until the frontend authenticates against Django, backend controls are dormant in live usage.
- **Recommendation**: Connect the frontend to Django `/api/v1/` and phase out Google Apps Script as a primary database (keeping Sheets only as a server-initiated read-only export if needed).

### 14. Financial Transaction Authorization — 🟡 Partially Implemented (`CRITICAL`)
- **Enforcement**: Frontend (`js/pos-bundle.js:6500-7080`) and unwired Backend (`backend/pos_api/services.py:55-290`, `views.py:80-175`).
- **Evidence**: Both frontend and Django enforce `POS_SELL`, Cashier 5% discount caps requiring Manager approval (`approver_id != actor_id`), mandatory cancellation/refund reasons, `VOID_INVOICE`/`REFUND_INVOICE` permission checks, integer-cent calculations, idempotency keys, and atomic rollbacks.
- **Gap**: In the active browser-only site, all transaction authorization and invoice persistence happen locally on the client; electronic KHQR/bank payments still lack live bank settlement verification unless routed through Django's HMAC-verified `PaymentWebhookView`.
- **Business Impact**: Vulnerable to local record tampering and unverified KHQR slip fraud until backend checkout and gateway verification are live.
- **Recommendation**: Switch POS checkout, void, refund, and KHQR settlement confirmation to call the Django backend endpoints (`POST /api/v1/sales/checkout/`, `/void/`, `/refund/`, `/payments/webhook/bakong/`).

### 15. Sensitive Data Protection — 🔴 Insecure Implementation (`CRITICAL`)
- **Enforcement**: Both (good hygiene in `js/security/`, critical leaks in legacy recovery code in `js/pos-bundle.js`).
- **Evidence**:
  - **Implemented Controls**: Strict CSP (`script-src 'self'`), sanitized `<img src>` URLs, CSV/Sheet formula neutralization, audit log secret redaction (`SanitizerService.redactSecrets`), AES-256-GCM encrypted backups stripping integration tokens, and hardened `server.ps1` headers.
  - **Unresolved Leaks**: Hardcoded Web3Forms key (`js/pos-bundle.js:7653, 7716`), plaintext new passwords sent via email (`7675-7730`), OTPs sent to shared Telegram (`20060`), `_lastResetPassword` auto-filled into DOM (`20658`), and legacy PIN comments in `resetAllPasswords()` (`5437-5440`).
- **Business Impact**: Exposure of third-party API keys, user passwords in transit/email mailboxes, and shared-channel interception of account recovery codes.
- **Recommendation**: Immediately strip the legacy Web3Forms/Telegram password recovery wizard, rotate any exposed keys/tokens, and remove all default hash/PIN comments from `js/pos-bundle.js`.

---

## 5. Prioritized Remediation Roadmap

### Priority 0 — Immediate (Before Any Real Users or Shared Terminals)
1. **Remove Insecure Legacy Auth & Recovery Code in `js/pos-bundle.js`**:
   - Delete `Store.resetAllPasswords()` (`5435-5455`).
   - Remove hardcoded Web3Forms `access_key` (`7653`, `7716`), `sendEmailResetCode()` local OTP fallback (`7672`), `sendNewPasswordToEmail()` (`7675-7730`), shared Telegram OTP broadcast (`20060`), `#input-otp?code=` URL reading (`19952`), and `_lastResetPassword` auto-fill (`20658`).
   - Rotate/revoke the exposed Web3Forms key and any previously configured Telegram Bot Token.
   - Remove hardcoded demo user seeding (`4450-4456`, `4647-4655`) in production builds and require `completeInitialAdminSetup()`.

### Priority 1 — Before Production Go-Live
2. **Wire Frontend Auth, Sessions & Financial APIs to Django Backend (`backend/pos_api/`)**:
   - Replace local `submitLogin()` and `AuthService.logout()` with `POST /api/v1/auth/login/` and `/logout/` using `HttpOnly`, `Secure`, `SameSite=Strict` cookies + CSRF token.
   - Route `completeSale()`, `voidInvoice()`, `refundInvoice()`, and `AuditLogListView` to the Django PostgreSQL backend.
   - Stop storing `pin_hash`, `telegram_bot_token`, or `cloud_sync_token` in browser `localStorage`.
3. **Implement Secure Server-Side Password Reset**:
   - Add a Django backend reset endpoint issuing single-use, 15-minute cryptographically signed tokens over private per-user email (never emailing plaintext passwords) plus Admin-assisted resets for cashiers.

### Priority 2 — Hardening Within 30 Days
4. **Enable MFA (TOTP)** for `SUPER_ADMIN`, `ADMIN`, and `ACCOUNTANT` roles in Django.
5. **Deploy Behind HTTPS (Nginx/Traefik via Dokploy)** using `pos_core.settings.prod`, run automated PostgreSQL backups, and connect live Bakong / ABA PayWay HMAC webhook settlement verification.
