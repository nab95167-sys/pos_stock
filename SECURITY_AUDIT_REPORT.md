# Enterprise POS Security Audit Report

**Application**: Cambodia Print & Frame Pro — POS & ERP System  
**Repository Path**: `cambodia-print-pos`  
**Audit Type**: Defensive Source Code, Architecture & Configuration Review (Read-Only)  
**Assessment Date**: 2026-12-12  
**Reference Standards**: OWASP Top 10 (2021), OWASP API Security Top 10 (2023), OWASP ASVS v4.0, CWE, PCI DSS v4.0 (applicability assessment), NIST SSDLC  

---

## A. Executive Summary

A comprehensive, read-only defensive security audit was conducted on the **Cambodia Print & Frame Pro POS** application across its frontend client bundle (`index.html`, `js/pos-bundle.js`), local web host (`server.ps1`), and cloud synchronization bridge (`apps-script/Code.gs`).

### Overall Security Posture: **NOT READY FOR ENTERPRISE PRODUCTION**

While the application provides rich Point-of-Sale functionality (invoicing, area-based print pricing, KHQR display, cash shifts, debt tracking, loyalty points, quotations, expenses, and Google Sheets/Telegram integration) and includes thoughtful client-side defensive attempts (e.g., `SecurityUtil.escapeHtml`, `BruteForceDefender`, `StepUpAuth`, `SessionSecurity`, and a CSP meta tag), **its core architectural boundary is client-only**. All authentication, role-based access control (RBAC), pricing/discount math, inventory deduction, payment confirmation, and audit logging execute inside the user's browser and persist to mutable browser storage (`localStorage` and `IndexedDB`). The optional Google Apps Script backend (`apps-script/Code.gs`) operates with a single shared token (`"Who has access: Anyone"`) and lacks per-user authentication or server-side authorization.

### Findings Summary Table

| Metric | Count |
| :--- | :---: |
| **Total Confirmed Findings** | **19** |
| **CRITICAL** (Immediate remediation required) | **6** |
| **HIGH** (Resolve before production release) | **7** |
| **MEDIUM** (Schedule remediation soon) | **4** |
| **LOW** (Security improvement recommended) | **2** |
| **Controls Requiring Further Verification ("Not Verified")** | **9** (Production hosting, TLS/Reverse Proxy, Database server, CI/CD, Container runtime, Cloud IAM, Bakong/PayWay merchant portal, Backup restore drills, Physical POS workstation OS hardening) |
| **Production Readiness Recommendation** | **NO-GO for multi-user / internet-exposed / enterprise production** until Phase 1 & Phase 2 controls (authoritative backend API, real authentication/RBAC, server-side financial integrity, and verified payment confirmation) are implemented. Acceptable only for **single-owner offline demo/lab use** with strict physical access controls. |

---

## B. Application Architecture Overview

### 1. Identified Technology Stack
- **Frontend**: Vanilla HTML5, CSS3 (`css/main.css`, `css/layout.css`, `css/components.css`, `css/pos.css`, `css/pro-theme.css`, `css/print.css`), and ES6+ JavaScript delivered as a monolithic client bundle (`js/pos-bundle.js`, ~963 KB; modular reference sources also exist under `js/`).
- **Client Persistence**: Browser `localStorage`, `sessionStorage`, and an `IndexedDB` mirror (`printpro_*` keys).
- **Local Web Server**: Native Windows PowerShell `System.Net.HttpListener` (`server.ps1`, launched via `start-pos.bat`) binding to `http://localhost:8080/` (fallback `8888`).
- **Cloud Sync & Notification Integrations**:
  - **Google Apps Script Web App** (`apps-script/Code.gs`, duplicated in `google-apps-script/Code.gs`) writing directly to Google Sheets (`Invoices`, `Invoice_Items`, `Products`, `Materials`, `Users`, `Settings`, `Customers`, `Cash_Shifts`, `Coupons`, `Quotations`, `Expenses`, `Adjustments`, `Stock_Movements`, `Payments`).
  - **Telegram Bot API** (`https://api.telegram.org`) invoked directly from the browser or proxied through Google Apps Script (`action: "sendTelegram"`).
  - **Bakong / KHQR**: Client-side EMVCo QR payload generation and static uploaded QR image display (no live Bakong Open API or ABA PayWay backend integration).
- **Infrastructure / DevOps Files**: None present in repository (no `Dockerfile`, `docker-compose.yml`, Nginx/Traefik config, `package.json`, or CI/CD pipeline definitions).

### 2. Security Boundaries & Sensitive Data Flows

```
+-----------------------------------------------------------------------+
|  UNTRUSTED CLIENT BROWSER (Cashier / Shared POS Workstation)          |
|  - index.html + js/pos-bundle.js (Auth, RBAC, Pricing, Inventory)     |
|  - localStorage / IndexedDB: Users (PIN hashes), Invoices, Customers  |
|    PII, Settings (Telegram Bot Token, GAS URL, Cloud Sync Token)      |
|  - sessionStorage: Self-signed session token                          |
+---------------------------+-----------------------+-------------------+
                            |                       |
   HTTP (localhost, no TLS) |                       | HTTPS (Shared Static Token)
                            v                       v
+---------------------------+---+   +---------------+-------------------+
| server.ps1 (Static HTTP Host) |   | Google Apps Script (Code.gs)      |
| Serves entire project root    |   | "Execute as: Me", "Access: Anyone"|
| incl. .bak_security & scratch |   | No per-user auth/RBAC             |
+-------------------------------+   +---------+---------------+---------+
                                              |               |
                                              v               v
                                     +--------+----+   +------+--------+
                                     | Google Sheet|   | Telegram API  |
                                     | (All Tables)|   | (Bot Alerts)  |
                                     +-------------+   +---------------+
```

### 3. Sensitive Information Stored in Application
- Staff accounts and PIN hashes (`localStorage`: `printpro_users`; seeded in `js/pos-bundle.js:2366-2369`).
- Telegram Bot Token and Chat ID (`localStorage`: `printpro_settings`).
- Google Apps Script Web App URL and Sync Security Token (`localStorage`: `printpro_settings`, fallback in `js/pos-bundle.js:2604`).
- Customer PII (names, phone numbers, purchase history, loyalty points, credit/debt balances).
- Financial ledgers (invoices, payments, COGS, expenses, cash shift Z-reports, audit logs).
- Merchant KHQR / Bakong account ID (`khqr_bakong_id`) and optional Base64 KHQR image.

---

## C. Security Control Assessment by Domain

| Domain | Status | Summary of Assessment |
| :--- | :---: | :--- |
| **1. Architecture & Boundaries** | **CRITICAL** | No server-side trust boundary; frontend acts as database, auth server, and financial engine. |
| **2. Authentication Security** | **CRITICAL** | Static-salted single-round SHA-256 PINs with plaintext fallback; default seeded credentials; client-only sessions; no MFA; no secure password reset. |
| **3. Authorization & RBAC** | **HIGH** | Frontend-only role checks; only 4 roles; overly broad permission aliases; no backend RBAC; no branch isolation. |
| **4. POS Business Logic & Financial Integrity** | **CRITICAL** | Client-side pricing/totals; IEEE-754 floating-point math; unrestricted discount stacking without approval; non-atomic storage writes; no tax/VAT engine. |
| **5. Frontend Security** | **HIGH** | Unescaped `<img src>` attribute sinks; CSP allows `'unsafe-inline'`; sensitive tokens in `localStorage`; no HTTP `X-Frame-Options` / `frame-ancestors`. |
| **6. Backend & API Security** | **CRITICAL** | GAS endpoint publicly accessible with single shared default token; destructive `purgeDatabase`/`deleteRecord`; arbitrary `sendTelegram` relay; formula injection; raw error leakage. |
| **7. Database & Storage Security** | **HIGH** | No relational ACID database; unencrypted browser storage + Google Sheets; last-write-wins sync overwrites; no retention policy or WORM audit storage. |
| **8. Payment Security** | **CRITICAL** | Cash/KHQR/Bank payments confirmed solely by cashier UI click; no Bakong/PayWay server verification or webhook signature check; card data not stored (PCI DSS SAQ-A/N/A if card processing remains external). |
| **9. Infrastructure & DevOps** | **HIGH / NOT VERIFIED** | Local `server.ps1` uses plaintext HTTP, `CORS: *`, and exposes backups/scratch scripts. Production hosting, TLS, Docker, Nginx/Traefik, and CI/CD are **Not Verified** (absent from repo). |
| **10. Logging & Monitoring** | **HIGH** | Client-mutable 200-entry `localStorage` log; purgeable by UI; missing backend WORM logging for sales, discounts, exports, and failed step-up auth. |

---

## D. Detailed Findings & Risk Assessment

---

### [POS-SEC-001] Client-Only Security Boundary for Auth, RBAC, Financial Math & Ledger
- **Severity**: **CRITICAL**
- **Category**: Architecture / Broken Access Control / Business Logic
- **Source File & Lines**: `js/pos-bundle.js:1318-1395` (`PricingEngine`), `js/pos-bundle.js:2969-3008` (`AuthService`), `js/pos-bundle.js:4966-5061` (`Store.completeSale`)
- **Supporting Evidence**: All price calculations, discount rules, stock deductions, role checks (`AuthService.hasPermission`), and invoice persistence (`repo.saveInvoices`) execute exclusively in browser JavaScript and write to `localStorage`/`IndexedDB`.
- **Business Impact**: Direct financial loss (fraudulent price manipulation, unrecorded cash sales, altered invoices/Z-reports, deleted debt records) and inability to prove accounting integrity during tax or internal audits.
- **Root Cause**: Serverless client-only SPA architecture without an authoritative backend API and relational database.
- **Recommended Remediation**: Introduce a server-side REST/RPC backend (e.g., Node.js/TypeScript, Go, or Python + PostgreSQL) where the frontend only submits product IDs, quantities, and payment intents, while the server enforces authentication, RBAC, catalog prices, discount limits, stock transactions, and immutable invoice creation.
- **Secure Implementation Example**:
```javascript
// Backend POST /api/v1/sales (server-authoritative)
app.post('/api/v1/sales', requireAuth, requirePermission('POS_SELL'), async (req, res) => {
  const { items, couponCode, customerId, idempotencyKey } = validateSaleSchema(req.body);
  // Server looks up authoritative prices from DB; ignores any client-supplied prices/totals
  const invoice = await salesService.createSaleAtomic({
    actorId: req.user.id,
    branchId: req.user.branchId,
    items,
    couponCode,
    customerId,
    idempotencyKey
  });
  res.status(201).json({ invoice });
});
```
- **Defensive Regression Test**: Submit a sale request containing a modified unit price or total in the request body; assert the server ignores client prices and computes the invoice strictly from database catalog prices.
- **OWASP / CWE Reference**: OWASP A04:2021 (Insecure Design), CWE-602 (Client-Side Enforcement of Server-Side Security)
- **Remediation Priority**: **P0 (Immediate / Architecture Foundation)**

---

### [POS-SEC-002] Shared-Token Google Apps Script Backend with Destructive Endpoints & Hardcoded Default Token
- **Severity**: **CRITICAL**
- **Category**: Backend & API Security / Broken Access Control
- **Source File & Lines**: `apps-script/Code.gs:15, 27, 61, 86-96, 503-574`; `js/pos-bundle.js:2604, 5241`
- **Supporting Evidence**:
  - `Code.gs:27, 61`: `var storedToken = scriptProps.getProperty('POS_SYNC_TOKEN') || 'CPPOS_SECURE_TOKEN_2026';`
  - `js/pos-bundle.js:2604`: `return 'CPPOS_SECURE_TOKEN_2026';`
  - `Code.gs:86-96`: Exposes `deleteRecord`, `updateRecord`, `syncDatabase`, and `purgeDatabase` (clears 9 sheets including `Invoices`, `Payments`, `Users`, `Adjustments`) to any caller holding the single shared token, with no user identity or role check.
- **Business Impact**: Complete loss or silent falsification of all cloud business records (invoices, debtors, inventory, audit adjustments) by any cashier or external party who obtains the Web App URL and default/shared token.
- **Root Cause**: Using a single static shared secret in a public `"Who has access: Anyone"` Apps Script endpoint instead of per-user authenticated API requests with server-side RBAC.
- **Recommended Remediation**:
  1. Immediately remove the hardcoded fallback token `'CPPOS_SECURE_TOKEN_2026'` from both `Code.gs` and `pos-bundle.js`; fail closed (`401`) if `POS_SYNC_TOKEN` is unset.
  2. Remove `purgeDatabase`, `deleteRecord`, and arbitrary `updateRecord` from the public sync endpoint (enforce append-only for `Invoices`, `Payments`, and `Adjustments`).
  3. Migrate cloud persistence to an authenticated backend API with per-user JWT/session auth and role enforcement.
- **Secure Implementation Example**:
```javascript
// Code.gs — Fail closed when secret property is not configured
var storedToken = scriptProps.getProperty('POS_SYNC_TOKEN');
if (!storedToken || storedToken.length < 32) {
  return createJsonResponse({ success: false, code: 500, message: 'Sync endpoint not configured' });
}
if (action === 'purgeDatabase' || action === 'deleteRecord') {
  return createJsonResponse({ success: false, code: 403, message: 'Destructive operations disabled on sync bridge' });
}
```
- **Defensive Regression Test**: Call `doPost` with `action: 'purgeDatabase'` or without `POS_SYNC_TOKEN` configured; assert `403`/`500` and verify zero rows are cleared.
- **OWASP / CWE Reference**: OWASP API1:2023 / API5:2023, CWE-798 (Hardcoded Credentials), CWE-306 (Missing Authentication for Critical Function)
- **Remediation Priority**: **P0 (Immediate)**

---

### [POS-SEC-003] Weak PIN Hashing (Static Salt SHA-256 + Plaintext Fallback) & Seeded Default Credentials
- **Severity**: **CRITICAL**
- **Category**: Authentication / Cryptographic Failures
- **Source File & Lines**: `js/pos-bundle.js:922-946, 2365-2370`; `server.ps1:25`
- **Supporting Evidence**:
  - `js/pos-bundle.js:926-931`: Uses `crypto.subtle.digest('SHA-256', encoder.encode('printpro_salt_' + plainPin))` and falls back to `` `fallback_${plainPin}` `` (plaintext!) whenever `crypto.subtle` is unavailable (e.g., non-localhost HTTP LAN access).
  - `js/pos-bundle.js:2366-2369`: Hardcodes seeded `superadmin`, `admin`, `dara`, `vibol` accounts with 4-digit PIN hashes in client JS; `server.ps1:25` prints `Default PIN: 1234 (Super Admin)`.
- **Business Impact**: Any 4-digit PIN (10,000 possibilities) hashed with single-round static-salt SHA-256 can be reversed in milliseconds offline, and non-HTTPS terminals store PINs in plaintext—enabling immediate Super Admin takeover.
- **Root Cause**: Fast digest (`SHA-256`) used instead of memory-hard password KDF, static salt, short PIN space, and insecure plaintext fallback.
- **Recommended Remediation**:
  1. Move authentication to the backend and hash passwords/PINs using **Argon2id** (or `bcrypt` cost >= 12) with unique per-user random salts.
  2. Enforce strong passwords (minimum 12 characters) for Admin/Super Admin/Accountant roles and require forced credential change on first login (no hardcoded production defaults).
  3. Remove the plaintext `fallback_${plainPin}` path; fail closed if secure crypto is unavailable.
- **Secure Implementation Example**:
```javascript
// Backend Node.js with argon2
import argon2 from 'argon2';
export async function hashSecret(secret) {
  return argon2.hash(secret, { type: argon2.argon2id, memoryCost: 65536, timeCost: 3, parallelism: 1 });
}
export async function verifySecret(hash, input) {
  return argon2.verify(hash, input);
}
```
- **Defensive Regression Test**: Verify that hashing the same credential twice produces different hashes (unique salt), that legacy plaintext/fallback hashes are rejected, and that default seed credentials do not exist in production builds.
- **OWASP / CWE Reference**: OWASP A02:2021 / A07:2021, CWE-916 (Insufficient Computational Effort), CWE-798 (Default Credentials)
- **Remediation Priority**: **P0 (Immediate)**

---

### [POS-SEC-004] Client-Side Session Tokens Signed with Hardcoded Static Secret
- **Severity**: **CRITICAL**
- **Category**: Authentication / Session Management
- **Source File & Lines**: `js/pos-bundle.js:1053-1151` (`SessionSecurity`)
- **Supporting Evidence**:
  - `js/pos-bundle.js:1067`: Computes session signature in browser JS using static string `printpro_salt_sess_2026`.
  - `js/pos-bundle.js:1072`: Falls back to unsigned `fallback_sig_${userId}_${issuedAt}` on error.
  - `js/pos-bundle.js:1088-1089`: Stores token in `sessionStorage` (accessible to JavaScript/XSS) with 12-hour expiry and no server-side session revocation or refresh-token rotation.
- **Business Impact**: Any user with browser access or an XSS vector can forge a `SUPER_ADMIN` session token for any account; deactivated users or terminated staff cannot have active sessions forcefully revoked from a central server.
- **Root Cause**: Attempting cryptographic session signing inside untrusted client-side code.
- **Recommended Remediation**: Issue server-side opaque session IDs (stored in Redis/PostgreSQL) or short-lived JWTs (15 min) + rotating refresh tokens stored strictly in **`HttpOnly`, `Secure`, `SameSite=Strict`** cookies. Enforce immediate server-side revocation on logout, password change, role change, or user deactivation.
- **Secure Implementation Example**:
```javascript
res.cookie('pos_session', opaqueSessionId, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
  maxAge: 8 * 60 * 60 * 1000,
  path: '/'
});
```
- **Defensive Regression Test**: Verify session cookies carry `HttpOnly`, `Secure`, and `SameSite=Strict`; verify that a revoked session ID receives `401 Unauthorized` immediately on the next API request.
- **OWASP / CWE Reference**: OWASP A07:2021, ASVS V3.2/V3.4, CWE-384 / CWE-798
- **Remediation Priority**: **P0 (Immediate)**

---

### [POS-SEC-005] Unverified Electronic Payments (KHQR / Bakong / Bank Transfer)
- **Severity**: **CRITICAL**
- **Category**: Payment Security / POS Financial Integrity
- **Source File & Lines**: `js/pos-bundle.js:1997-2335` (KHQR generator), `js/pos-bundle.js:7220-7248` (`PaymentModal`)
- **Supporting Evidence**: `PaymentModal` renders a locally generated EMVCo KHQR string or static uploaded QR image (`s.khqr_image_data`), and marks the invoice `PAID` immediately when the cashier clicks Confirm (`store.completeSale()`) without querying Bakong/bank APIs or receiving an authenticated payment callback.
- **Business Impact**: Fake payment screenshots ("slip fraud"), underpayments, or cashier collusion can mark unpaid orders as `PAID` and release printed goods/stock with zero bank settlement.
- **Root Cause**: Lack of backend payment gateway integration (Bakong Open API / ABA PayWay) and server-side transaction verification.
- **Recommended Remediation**:
  1. Generate dynamic KHQR payloads on the backend tied to a unique `payment_intent_id` and exact amount/currency.
  2. Verify settlement via authenticated Bakong Open API (`check_transaction_by_md5`) or HMAC-verified ABA PayWay webhook before transitioning invoice status to `PAID`.
  3. Enforce idempotency keys (`Idempotency-Key` header + DB unique constraint) to prevent duplicate payment postings.
  4. For manual bank transfer fallback, require Manager Step-Up Approval and mandatory bank reference number logging for end-of-day reconciliation.
- **Secure Implementation Example**:
```javascript
// Backend Bakong / PayWay verification before finalizing PAID status
const verified = await bakongClient.verifyTransactionByMd5(paymentIntent.qrMd5);
if (!verified || verified.amount !== paymentIntent.amountCents || verified.currency !== paymentIntent.currency) {
  return res.status(409).json({ error: 'Payment not settled or amount mismatch' });
}
```
- **Defensive Regression Test**: Attempt to finalize a KHQR order with an unsettled or lower-amount mock payment response; assert the invoice remains `UNPAID`/`PENDING` and stock is not released as paid.
- **OWASP / CWE Reference**: OWASP A04:2021, PCI DSS Req. 6 & 10, CWE-840 (Business Logic Errors)
- **Remediation Priority**: **P0 (Before Production Payment Acceptance)**

---

### [POS-SEC-006] Client-Side Exposure of Telegram Bot Token & Arbitrary GAS Telegram Relay
- **Severity**: **CRITICAL**
- **Category**: Secrets Management / Backend & API Security
- **Source File & Lines**: `js/pos-bundle.js:1007-1017, 5196-5255`; `apps-script/Code.gs:98-116`
- **Supporting Evidence**:
  - `pos-bundle.js:5210`: Browser reads `telegram_bot_token` from `localStorage` (`printpro_settings`) and calls `https://api.telegram.org/bot${cleanToken}/sendMessage` directly.
  - `Code.gs:98-116`: Accepts `payload.token` and `payload.chat_id` directly from any caller with the shared sync token and forwards arbitrary HTML messages via `UrlFetchApp.fetch`.
- **Business Impact**: Any cashier or XSS script can extract the shop's Telegram Bot Token, spoof fraudulent sales/shift alerts to the owner's Telegram group, read/hijack bot updates, or abuse the Apps Script proxy for spam/phishing.
- **Root Cause**: Storing third-party API secrets in browser `localStorage` and letting the client dictate relay credentials.
- **Recommended Remediation**: Store `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` strictly in server-side secret storage (environment vault or Apps Script `PropertiesService`), remove them from browser storage/UI exports, and allow the backend to construct and send notifications only for verified server-side events.
- **Secure Implementation Example**:
```javascript
// Server-side / Code.gs: read bot token & chat ID strictly from PropertiesService
var botToken = scriptProps.getProperty('TELEGRAM_BOT_TOKEN');
var chatId = scriptProps.getProperty('TELEGRAM_CHAT_ID');
// Ignore any client-supplied token or chat_id
```
- **Defensive Regression Test**: Inspect `localStorage` and API responses after saving settings; assert `telegram_bot_token` is never returned to the browser or present in client storage.
- **OWASP / CWE Reference**: OWASP A02:2021 / API10:2023, CWE-522 (Insufficiently Protected Credentials), CWE-918 (SSRF)
- **Remediation Priority**: **P0 (Immediate)**

---

### [POS-SEC-007] Client-Only Brute-Force Lockout & Unthrottled Admin Step-Up PIN Prompt
- **Severity**: **HIGH**
- **Category**: Authentication Security
- **Source File & Lines**: `js/pos-bundle.js:952-1047` (`BruteForceDefender`), `js/pos-bundle.js:3098-3140` (`AuthService.requestStepUpAuth`)
- **Supporting Evidence**: `BruteForceDefender` persists `failedCount` and `lockedUntil` in `localStorage` (`printpro_login_security`), which can be cleared by the user. `requestStepUpAuth` (lines 3098-3140) verifies admin PINs in a loop without invoking `BruteForceDefender` or any attempt limit/delay.
- **Business Impact**: Unlimited rapid guessing of Admin/Super Admin 4-digit PINs on a shared cashier terminal to approve voids, discounts, or user edits.
- **Root Cause**: Missing server-side rate limiting and omission of lockout checks in the step-up modal.
- **Recommended Remediation**: Enforce server-side per-account and per-terminal rate limiting (e.g., 5 failed attempts -> exponential backoff / 15-minute lockout + manager alert) for both primary login and step-up authorization.
- **Secure Implementation Example**:
```javascript
// Backend rate-limiter middleware (e.g., Redis sliding window)
await rateLimiter.consume(`stepup:${req.terminalId}:${targetManagerId}`, 1);
```
- **Defensive Regression Test**: Send 6 consecutive invalid step-up PIN attempts; assert the 6th returns `429 Too Many Requests` / account locked even if browser storage is cleared.
- **OWASP / CWE Reference**: OWASP A07:2021, ASVS V2.2.1, CWE-307 (Improper Restriction of Excessive Authentication Attempts)
- **Remediation Priority**: **P1 (Before Production)**

---

### [POS-SEC-008] Non-Atomic Financial Writes & Multi-Terminal Race Conditions
- **Severity**: **HIGH**
- **Category**: POS Business Logic / Data Integrity
- **Source File & Lines**: `js/pos-bundle.js:4966-5042` (`completeSale`), `apps-script/Code.gs:430-489` (`syncTable`)
- **Supporting Evidence**: `completeSale()` performs 7 separate sequential writes (`saveMaterials`, `saveMovements`, `saveInvoices`, `savePayments`, `saveQuotations`, `recordSaleInShift`, `updateCustomerAfterSale`) with no transaction boundary. Across multiple terminals, `syncTable` overwrites entire rows by ID without optimistic locking (`version` check), allowing stock deductions to be clobbered and sequential invoice numbers (`InvoiceEngine.generateInvoiceNumber`) to collide.
- **Business Impact**: Partial writes on browser crash/power loss (e.g., stock deducted without an invoice, or invoice created without payment/shift record), negative or inaccurate inventory, and duplicate invoice numbers across terminals.
- **Root Cause**: Lack of ACID database transactions and server-side sequence/lock management.
- **Recommended Remediation**: Execute sale completion, stock deduction (`SELECT ... FOR UPDATE`), payment recording, shift totals, and loyalty updates inside a single PostgreSQL `BEGIN ... COMMIT` transaction with `CHECK (current_stock >= 0)` constraints and server-generated unique invoice sequences.
- **Secure Implementation Example**:
```sql
BEGIN;
UPDATE materials SET current_stock = current_stock - $1
 WHERE id = $2 AND current_stock >= $1;
-- If affected rows = 0, ROLLBACK and return INSUFFICIENT_STOCK
INSERT INTO invoices (...) VALUES (...) RETURNING id;
INSERT INTO payments (...) VALUES (...);
COMMIT;
```
- **Defensive Regression Test**: Execute two concurrent checkout requests for the last 1 unit of a material; assert exactly one succeeds (`201`) and the second fails cleanly (`409 Conflict`) with zero negative stock.
- **OWASP / CWE Reference**: OWASP A04:2021, CWE-362 (Race Condition), CWE-460
- **Remediation Priority**: **P1 (Before Multi-Terminal Production)**

---

### [POS-SEC-009] Unrestricted Discount Stacking, No Manager Approval Gate & Floating-Point Money Math
- **Severity**: **HIGH**
- **Category**: POS Business Logic & Financial Integrity
- **Source File & Lines**: `js/pos-bundle.js:1333-1394` (`PricingEngine`), `js/pos-bundle.js:4160` (`setCartDiscount`), `js/pos-bundle.js:4966-5021`
- **Supporting Evidence**:
  - `PricingEngine.calculateCartTotals` allows simultaneous stacking of line-item discounts, manual cart discounts, coupon discounts, and loyalty redemption up to 100% (`grandTotal = 0`) with no role-based discount cap or manager approval check.
  - All monetary values use IEEE-754 floating-point numbers (`parseFloat`, `Math.round(x * 100) / 100`) rather than integer minor units (USD cents / KHR riel).
  - No structured Tax / VAT calculation engine or tax breakdown field exists on invoices (important for Cambodia VAT 10% compliance if registered).
- **Business Impact**: Cashier discount abuse ("sweethearting" — giving unauthorized 50–100% discounts), cumulative rounding drift in financial reports, and tax compliance gaps.
- **Root Cause**: Missing policy enforcement for discount thresholds, floating-point representation, and omitted tax module.
- **Recommended Remediation**:
  1. Store and compute all USD amounts in integer **cents** (`amount_cents`) and KHR in integer **riel** (`amount_khr`, rounded to nearest 100៛ per shop policy).
  2. Enforce server-side discount caps per role (e.g., Cashier <= 5%, Store Manager <= 20%, Admin > 20% via server-verified step-up approval) and disallow stacking manual + coupon discounts unless explicitly permitted.
  3. Add configurable VAT/Tax calculation (inclusive/exclusive) recorded immutably on each invoice line.
- **Secure Implementation Example**:
```javascript
// Integer cents calculation + policy enforcement
if (discountCents > Math.floor(subtotalCents * rolePolicy.maxDiscountBps / 10000) && !approvalTokenValid) {
  throw new ForbiddenError('Manager approval required for discount exceeding role threshold');
}
```
- **Defensive Regression Test**: Attempt to apply a 50% discount as a `CASHIER` without a manager approval token; assert `403 Forbidden`. Test `$0.10 + $0.20` in cents (`10 + 20 === 30`) with zero floating-point drift.
- **OWASP / CWE Reference**: OWASP A04:2021, CWE-840, CWE-681
- **Remediation Priority**: **P1 (Before Production)**

---

### [POS-SEC-010] Unescaped Image/KHQR URLs (DOM XSS Sinks) & Permissive CSP (`'unsafe-inline'`)
- **Severity**: **HIGH**
- **Category**: Frontend Security (XSS / Clickjacking)
- **Source File & Lines**: `js/pos-bundle.js:2309, 9322, 11538`; `index.html:11`
- **Supporting Evidence**:
  - `pos-bundle.js:9322`: `` `<img src="${p.image_url}" alt="...">` `` (no URL validation or attribute escaping).
  - `pos-bundle.js:2309` & `11538`: `` `<img src="${uploadedImg}" ...>` `` and `` `<img src="${s.khqr_image_data}" ...>` `` injected directly into `innerHTML`.
  - `index.html:11`: CSP allows `script-src 'self' 'unsafe-inline'` and `style-src 'self' 'unsafe-inline'`, and cannot enforce `frame-ancestors 'none'` via `<meta>` tag (must be an HTTP response header).
- **Business Impact**: Stored XSS if a product image URL or KHQR image field is manipulated via sync/import or a compromised staff account, leading to full session hijacking and silent theft of stored tokens.
- **Root Cause**: Direct string interpolation into HTML attributes without strict URL scheme validation (`https:` or `data:image/(png|jpeg|webp);base64,`) and reliance on inline script/style execution.
- **Recommended Remediation**:
  1. Validate image URLs with a strict allowlist helper (`sanitizeImageUrl`) and escape attribute values via `SecurityUtil.escapeHtml` (or build DOM elements via `document.createElement('img')` + `img.src = ...`).
  2. Remove `'unsafe-inline'` from `script-src` in CSP and serve `Content-Security-Policy` (including `frame-ancestors 'none'`) and `X-Frame-Options: DENY` as HTTP headers from the web server/reverse proxy.
- **Secure Implementation Example**:
```javascript
function sanitizeImageUrl(url) {
  const s = String(url || '').trim();
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(s)) return s;
  try {
    const parsed = new URL(s, window.location.origin);
    if (parsed.protocol === 'https:' || (parsed.protocol === 'http:' && parsed.origin === window.location.origin)) {
      return parsed.href;
    }
  } catch (_) {}
  return '';
}
```
- **Defensive Regression Test**: Pass a crafted quote-breaking string or `javascript:` URI into `sanitizeImageUrl()`; assert it returns `''` and renders no executable attribute.
- **OWASP / CWE Reference**: OWASP A03:2021 (Injection / XSS), CWE-79, CWE-1021 (Clickjacking)
- **Remediation Priority**: **P1 (Before Production)**

---

### [POS-SEC-011] Spreadsheet Formula Injection in Google Sheets Sync
- **Severity**: **HIGH**
- **Category**: Backend & API Security / Injection
- **Source File & Lines**: `apps-script/Code.gs:167-196, 203-415, 471, 485`
- **Supporting Evidence**: `handleAppendInvoice` and `handleSyncDatabase` pass user-entered strings (`customer_name`, `customer_phone`, `notes`, `product_name`, `reason`, `title`) directly into `sheet.appendRow(...)` and `sheet.getRange(...).setValues(...)` without sanitizing spreadsheet formula prefixes (`=`, `+`, `-`, `@`).
- **Business Impact**: When an accountant or owner opens the synced Google Sheet or exports it to Excel, maliciously crafted customer names or notes can execute spreadsheet formulas (e.g., `=IMPORTDATA(...)` exfiltrating financial sheet data or triggering DDE/hyperlink phishing).
- **Root Cause**: Missing cell value neutralization before writing untrusted text to spreadsheet cells.
- **Recommended Remediation**: Wrap every non-numeric string value in a `sanitizeCell(val)` helper in `Code.gs` that prefixes a leading single quote (`'`) whenever a string begins with `=`, `+`, `-`, `@`, tab, or carriage return.
- **Secure Implementation Example**:
```javascript
function sanitizeCell(val) {
  if (typeof val !== 'string') return val;
  if (/^[=+\-@\t\r]/.test(val)) return "'" + val;
  return val;
}
```
- **Defensive Regression Test**: Sync an invoice with `customer_name: "=SUM(1,1)"` and assert the written sheet cell is stored as literal text `"'=SUM(1,1)"`, not evaluated as a formula.
- **OWASP / CWE Reference**: OWASP CSV/Formula Injection, CWE-1236
- **Remediation Priority**: **P1 (Immediate / Quick Fix)**

---

### [POS-SEC-012] Web Root Exposure of Backups/Scratch Scripts & Insecure Local HTTP Server (`server.ps1`)
- **Severity**: **HIGH**
- **Category**: Infrastructure & Deployment Security
- **Source File & Lines**: `server.ps1:6-7, 38-74`; web root files `apps-script/Code.gs`, `*.bak_security`, `scratch/*`, `debug-check.js`, `output.txt`
- **Supporting Evidence**:
  - `server.ps1` serves files over plaintext HTTP (`http://localhost:8080/`), adds `Access-Control-Allow-Origin: *` (line 73), sets **zero** HTTP security headers (`X-Frame-Options`, `Content-Security-Policy`, `Cache-Control: no-store`, `Strict-Transport-Security`), and serves every file in `$PSScriptRoot`—exposing `apps-script/Code.gs`, `js/pos-bundle.js.bak_security`, `scratch/` patch/test scripts, and `output.txt`.
  - Additionally, the path traversal check on `server.ps1:48` (`StartsWith($normalizedFolder)`) omits a trailing directory separator (`\`), which is a known prefix-match weakness if a sibling directory shares the same prefix (e.g., `cambodia-print-pos-backup`).
- **Business Impact**: Information disclosure of backend code, backup files, and internal scripts; cross-origin data exposure via wildcard CORS; caching of sensitive pages; and plaintext interception if ever bound to LAN.
- **Root Cause**: Development PowerShell script serving the entire source tree directly without a `dist/` build directory or reverse proxy.
- **Recommended Remediation**:
  1. Separate public build output into a `dist/` folder containing only `index.html`, `css/`, `js/pos-bundle.js`, and `assets/`; remove `.bak_security`, `scratch/`, `debug-check.js`, `output.txt`, and `apps-script/` from any deployed web root.
  2. In production, deploy behind Nginx/Traefik with TLS 1.2+/1.3 (HTTPS), strict `CORS` allowlist, `Cache-Control: no-store`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Strict-Transport-Security`.
  3. Fix `server.ps1:48` to compare against `$normalizedFolder.TrimEnd('\') + '\'`.
- **Secure Implementation Example**:
```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; frame-ancestors 'none';" always;
```
- **Defensive Regression Test**: Request `/apps-script/Code.gs`, `/js/pos-bundle.js.bak_security`, and `/scratch/test-security.js` against the web server; assert all return `404 Not Found`.
- **OWASP / CWE Reference**: OWASP A05:2021 (Security Misconfiguration), CWE-200, CWE-22, CWE-942
- **Remediation Priority**: **P1 (Before Production)**

---

### [POS-SEC-013] Client-Mutable, Capped Audit Logs & Missing Coverage for Critical Financial Events
- **Severity**: **HIGH**
- **Category**: Logging & Monitoring
- **Source File & Lines**: `js/pos-bundle.js:1209-1254` (`SecurityAuditLog`), `js/pos-bundle.js:4966-5061`
- **Supporting Evidence**:
  - `SecurityAuditLog` stores logs in browser `localStorage` (`printpro_security_logs`), truncates history to the last 200 entries (`logs.slice(0, 200)` at line 1228), and exposes `clearLogs()` (line 1248).
  - Critical POS events—including completed sales, manual discounts, receipt reprints, cash drawer kicks, report/CSV exports, and failed step-up approvals—are not persisted to an append-only server-side audit log.
- **Business Impact**: Fraudulent activity can be hidden by clearing browser storage or generating 200 benign events to push tamper logs out of the buffer; forensic reconstruction after a cash shortage or dispute is impossible.
- **Root Cause**: Client-side log storage without a centralized append-only audit service.
- **Recommended Remediation**: Persist all security and financial audit events to an append-only backend table (`audit_logs` with DB `REVOKE UPDATE, DELETE` for the app role, optional SHA-256 hash chaining) capturing `actor_id`, `branch_id`, `timestamp`, `action`, `before_value`, `after_value`, `reference_id`, `approval_id`, `ip_address`, and `result`. Never log passwords, PINs, tokens, or payment secrets.
- **Secure Implementation Example**:
```sql
CREATE TABLE audit_logs (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  branch_id UUID NOT NULL,
  actor_id UUID NOT NULL,
  action VARCHAR(64) NOT NULL,
  entity_type VARCHAR(64) NOT NULL,
  entity_id VARCHAR(128),
  before_json JSONB,
  after_json JSONB,
  approval_id UUID,
  result VARCHAR(16) NOT NULL
);
REVOKE UPDATE, DELETE ON audit_logs FROM pos_app_user;
```
- **Defensive Regression Test**: Attempt `DELETE FROM audit_logs` or `UPDATE audit_logs` using the application DB credentials; assert PostgreSQL rejects the query with permission denied.
- **OWASP / CWE Reference**: OWASP A09:2021, PCI DSS Req. 10, CWE-778
- **Remediation Priority**: **P1 (Before Production)**

---

### [POS-SEC-014] Incomplete RBAC Granularity, Broad Permission Aliases & Missing Branch Isolation
- **Severity**: **MEDIUM**
- **Category**: Authorization & Role Management
- **Source File & Lines**: `js/pos-bundle.js:2969-3004, 3913`
- **Supporting Evidence**:
  - Only 4 roles exist (`SUPER_ADMIN`, `ADMIN`, `CASHIER`, `STOCK_MANAGER`); `Store Manager` and `Accountant` roles are absent.
  - `AuthService.hasPermission()` lines 2992-2993 map `MANAGE_USERS` and `EDIT_USER_ROLE` to `'settings'`, meaning any role granted Shop Settings access automatically gains User & Role Management privileges (privilege escalation via alias).
  - No `store_id` / `branch_id` column or tenant scoping exists on invoices, shifts, inventory, or users.
- **Business Impact**: Violates least privilege and separation of duties (e.g., an employee adjusting shop settings can edit roles/accounts; multi-branch deployments would commingle financial and inventory data).
- **Root Cause**: Legacy permission alias mapping and single-store data model.
- **Recommended Remediation**: Implement the 6-role RBAC matrix documented in `ROLE_PERMISSION_MATRIX.md`, remove implicit privilege-widening aliases (`settings` -> `MANAGE_USERS`), and enforce `branch_id` scoping in every backend query.
- **OWASP / CWE Reference**: OWASP A01:2021, ASVS V4.1, CWE-269 (Improper Privilege Management)
- **Remediation Priority**: **P2 (Schedule Soon / Before Multi-Branch)**

---

### [POS-SEC-015] Shared Workstation Auto-Lock Defaults to `'never'` & Unencrypted PII in Browser Storage
- **Severity**: **MEDIUM**
- **Category**: Shared Workstation Security / Data Privacy
- **Source File & Lines**: `js/pos-bundle.js:2941` (`auto_lock_inactivity || 'never'`), `js/pos-bundle.js:2348-2371`
- **Supporting Evidence**: Inactivity lock defaults to `'never'`, leaving logged-in sessions open indefinitely on shared counter terminals. Customer PII (names, phone numbers, balances) and full operational tables remain in browser `localStorage`/`IndexedDB` even after logout.
- **Business Impact**: Walk-up misuse by unauthorized staff or bystanders on an unattended POS counter, and exposure of customer phone/debt lists if a terminal device is lost or accessed by another user.
- **Root Cause**: Convenience-first defaults and client-side data residency.
- **Recommended Remediation**: Set default `auto_lock_inactivity` to `5m` (configurable `2m`–`15m`, disallow `'never'` for Admin/Super Admin), clear sensitive cached data on logout, and keep customer PII on the encrypted backend database with minimal client caching.
- **OWASP / CWE Reference**: OWASP A07:2021, ASVS V3.3, CWE-613
- **Remediation Priority**: **P2 (Before Production)**

---

### [POS-SEC-016] Raw Error Information Disclosure in GAS & Console Logging
- **Severity**: **MEDIUM**
- **Category**: Error Handling / Information Exposure
- **Source File & Lines**: `apps-script/Code.gs:120`; `js/pos-bundle.js:5054, 5230`
- **Supporting Evidence**: `Code.gs:120` returns `'Server error: ' + err.toString()` to external callers; `pos-bundle.js:5230` logs raw error objects from Telegram network failures to the browser console.
- **Business Impact**: Leaks internal stack/implementation details to external callers and risks exposing request URLs containing tokens in browser DevTools logs.
- **Root Cause**: Missing generic error handler and unredacted `console.warn` calls.
- **Recommended Remediation**: Return generic error codes + correlation IDs to clients while logging full diagnostics server-side with automatic secret redaction.
- **OWASP / CWE Reference**: OWASP A05:2021, CWE-209 (Generation of Error Message Containing Sensitive Information)
- **Remediation Priority**: **P2 (Schedule Soon)**

---

### [POS-SEC-017] Missing DevOps, Containerization, Environment Isolation & CI/CD Security Gates
- **Severity**: **MEDIUM**
- **Category**: Infrastructure & DevSecOps
- **Source File & Lines**: Repository root (no `Dockerfile`, `docker-compose.yml`, Nginx/Traefik, `package.json`, or `.gitlab-ci.yml`)
- **Supporting Evidence**: Application is currently packaged and patched manually via `scratch/*.js` scripts and run locally via `server.ps1`. No automated SAST, SCA, secret scanning, container scanning, or SIT/UAT/Prod promotion workflow exists.
- **Business Impact**: High risk of deploying untested security regressions, accidentally committing secrets, or running production with debug artifacts.
- **Root Cause**: Rapid prototype/vibe-coding delivery without SSDLC pipeline setup.
- **Recommended Remediation**: Establish a Git-based CI/CD pipeline (GitLab CI / GitHub Actions) with Gitleaks (secret scan), Semgrep/CodeQL (SAST), Trivy/npm audit (SCA & container scan), automated security regression tests, non-root Docker builds, and separate SIT/UAT/Production environments with manual deployment approvals.
- **OWASP / CWE Reference**: OWASP A08:2021 (Software and Data Integrity Failures), NIST SSDF
- **Remediation Priority**: **P2 (Before Enterprise Production)**

---

### [POS-SEC-018] Non-Cryptographic Randomness (`Math.random()`) for IDs
- **Severity**: **LOW**
- **Category**: Cryptographic Practices
- **Source File & Lines**: `js/pos-bundle.js:1217, 4398, 5008, 5487`
- **Supporting Evidence**: Security log IDs, held cart IDs, payment IDs, and movement IDs use `Date.now() + Math.random().toString(36).substr(2, 6)`.
- **Business Impact**: Predictable identifiers and higher collision probability under rapid concurrent requests.
- **Root Cause**: Use of `Math.random()` instead of CSPRNG.
- **Recommended Remediation**: Replace with `crypto.randomUUID()` (client/Node) or database-generated UUIDv4/UUIDv7.
- **OWASP / CWE Reference**: CWE-338 (Use of Cryptographically Weak PRNG)
- **Remediation Priority**: **P3 (Within 30 Days)**

---

### [POS-SEC-019] External Google Fonts Loaded Without Self-Hosting
- **Severity**: **LOW**
- **Category**: Frontend Security / Privacy & Availability
- **Source File & Lines**: `index.html:14-16`
- **Supporting Evidence**: Loads `Inter` and `Kantumruy Pro` from `https://fonts.googleapis.com` and `https://fonts.gstatic.com`.
- **Business Impact**: Third-party network dependency on offline POS counters and unnecessary external metadata leakage.
- **Root Cause**: External CDN link in `index.html`.
- **Recommended Remediation**: Self-host `.woff2` font files in `assets/fonts/` and tighten `font-src 'self'` and `style-src 'self'` in CSP.
- **OWASP / CWE Reference**: OWASP A08:2021, CWE-829
- **Remediation Priority**: **P3 (Within 30 Days)**

---

## E. POS Financial Integrity Assessment

| Financial Control | Current State | Assessment |
| :--- | :--- | :---: |
| Server-side price & total calculation | Computed solely in browser `PricingEngine` | **FAIL (CRITICAL)** |
| Decimal / integer currency precision | IEEE-754 floats with `Math.round(x*100)/100` | **FAIL (HIGH)** |
| Discount caps & manager approval | Unlimited stacking (line + manual + coupon + loyalty) without approval | **FAIL (HIGH)** |
| Completed invoice immutability | Mutable in `localStorage` and overwritable via `syncDatabase`/`purgeDatabase` | **FAIL (CRITICAL)** |
| Void / Refund integrity | `voidInvoice` prevents double-void and reverses stock movements, but lacks backend immutability and partial-refund ledger referencing original invoice | **PARTIAL (HIGH)** |
| Double-submit / Idempotency | In-memory `_isProcessingSale` flag protects UI double-click only; no server idempotency key | **PARTIAL (HIGH)** |
| Cash shift reconciliation | Tracks opening float, cash sales, cash in/out, expected vs actual, Z-report number; stored client-side | **PARTIAL (MEDIUM)** |
| Tax / VAT calculation | Not implemented | **MISSING (HIGH if VAT-registered)** |
| Payment verification (KHQR/Bank) | Cashier click only; no Bakong/PayWay API or webhook verification | **FAIL (CRITICAL)** |
| PCI DSS Applicability | No PAN/CVV/card data is collected or stored by this application. If card payments are processed solely via standalone bank EDC terminals or hosted PayWay redirect pages, cardholder data remains out of scope (SAQ-A / N/A); **never** add raw card input fields to this app without full PCI DSS v4.0 compliance. | **INFO / DOCUMENTED** |

---

## F. Controls Marked "Not Verified"

The following areas could not be verified because their infrastructure/configuration files do not exist in the audited repository:
1. Production web server / reverse proxy (Nginx / Traefik) TLS configuration and cipher suites — **Not Verified**
2. Container runtime configuration (`Dockerfile`, `docker-compose.yml`, Dokploy, non-root user) — **Not Verified**
3. Relational database server permissions, encryption at rest, TLS in transit, and connection pooling — **Not Verified**
4. Production environment variable management and secret vaulting (KMS / Vault / Doppler) — **Not Verified**
5. SIT / UAT / Production network segmentation and environment isolation — **Not Verified**
6. CI/CD pipeline (GitLab CI / GitHub Actions) security gates and deployment approvals — **Not Verified**
7. Live Google Spreadsheet sharing permissions and Google Account 2FA/IAM posture — **Not Verified**
8. Automated backup schedule and latest verified restore drill — **Not Verified**
9. Physical POS workstation OS hardening (Windows user privilege, BitLocker, kiosk lock, USB restrictions) — **Not Verified**

---

## G. Production Readiness Assessment & Security Improvement Roadmap

- **Current Verdict**: **NOT READY FOR PRODUCTION** (6 Critical, 7 High confirmed findings).
- **Phase 1 (Immediate — Days 1–3)**: Remove hardcoded sync token & destructive GAS endpoints (`purgeDatabase`, `deleteRecord`), move Telegram Bot Token off client, sanitize Google Sheets formula prefixes, remove `.bak_security`/`scratch/` from web root, sanitize `<img src>` sinks, enforce auto-lock default `5m`, rate-limit Step-Up PIN.
- **Phase 2 (Before Production Deployment — Weeks 1–4)**: Build authoritative backend API + PostgreSQL ACID database, migrate authentication to Argon2id + `HttpOnly`/`Secure`/`SameSite=Strict` sessions, enforce backend RBAC + branch isolation, implement integer-cent/riel pricing + discount approval policy + append-only `audit_logs`, integrate Bakong Open API / ABA PayWay server verification, and deploy behind HTTPS reverse proxy with full security headers.
- **Phase 3 (Within 30 Days)**: Add MFA (TOTP) for Super Admin/Admin/Accountant, implement CI/CD security gates (SAST, SCA, secret scan, container scan), configure automated encrypted backups with tested restore drills, and add centralized SIEM/alerting.
- **Phase 4 (Continuous Security Improvement)**: Quarterly access reviews, dependency patching SLAs, periodic penetration testing by an authorized third party, and annual disaster-recovery & cash-reconciliation audits.

See accompanying deliverables:
- `SECURITY_CHECKLIST.md`
- `SECURITY_REMEDIATION_PLAN.md`
- `ROLE_PERMISSION_MATRIX.md`
- `PRODUCTION_SECURITY_CHECKLIST.md`
