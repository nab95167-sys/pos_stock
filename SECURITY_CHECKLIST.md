# POS Application Security Verification Checklist

**Application**: Cambodia Print & Frame Pro — POS & ERP System  
**Standards**: OWASP Top 10 (2021), OWASP API Top 10 (2023), OWASP ASVS v4.0, PCI DSS v4.0  
**Status Legend**: `[x] Pass` | `[~] Partial` | `[ ] Fail` | `[?] Not Verified`

---

## 1. Architecture & Trust Boundaries
- [ ] All authentication, authorization, and financial calculations execute on an authoritative backend server (`POS-SEC-001`)
- [ ] Frontend is strictly a presentation layer and cannot directly mutate database ledgers (`POS-SEC-001`)
- [ ] Third-party integration secrets (Telegram Bot Token, Payment Gateway keys, Sync tokens) are stored exclusively server-side (`POS-SEC-002`, `POS-SEC-006`)
- [ ] Sensitive customer PII and staff credentials are not persisted in plaintext browser `localStorage` (`POS-SEC-015`)

## 2. Authentication & Session Management
- [ ] Passwords/PINs hashed server-side using Argon2id or bcrypt (cost >= 12) with unique per-user salt (`POS-SEC-003`)
- [ ] Zero plaintext fallback hashing paths (`fallback_${pin}` removed) (`POS-SEC-003`)
- [ ] Zero hardcoded or default production credentials in source code or startup scripts (`POS-SEC-003`)
- [ ] MFA (TOTP / WebAuthn) enabled for Super Admin, Administrator, and Accountant roles
- [ ] Server-side session store (Redis/DB) or short-lived JWT + rotating refresh token with immediate revocation (`POS-SEC-004`)
- [ ] Session cookies configured with `HttpOnly`, `Secure`, `SameSite=Strict` (`POS-SEC-004`)
- [ ] Server-side brute-force rate limiting and lockout on login AND manager step-up PIN prompts (`POS-SEC-007`)
- [ ] Secure password reset flow (time-limited single-use token, out-of-band verification, invalidates active sessions)
- [ ] Shared cashier workstation inactivity auto-lock enabled by default (<= 5 minutes) (`POS-SEC-015`)

## 3. Authorization & Role Management
- [ ] Backend middleware enforces RBAC on every API endpoint (`POS-SEC-001`, `POS-SEC-014`)
- [ ] 6-role least-privilege model implemented (`Super Admin`, `Admin`, `Store Manager`, `Cashier`, `Accountant`, `Inventory Staff`) (`POS-SEC-014`)
- [ ] Privilege-widening aliases removed (`settings` does not imply `MANAGE_USERS`) (`POS-SEC-014`)
- [ ] Branch/store isolation enforced via server-derived `branch_id` on all queries (`POS-SEC-014`)
- [ ] Manager step-up approval verified server-side with distinct `approver_id != actor_id` (`POS-SEC-007`, `POS-SEC-009`)

## 4. POS Business Logic & Financial Integrity
- [ ] Unit prices, area pricing, taxes, discounts, and totals calculated exclusively on the server (`POS-SEC-001`)
- [ ] Monetary values stored and calculated in integer minor units (USD cents / KHR riel) (`POS-SEC-009`)
- [ ] Role-based discount limits enforced; manual/coupon stacking rules restricted (`POS-SEC-009`)
- [ ] Completed invoices are immutable; voids and refunds create linked reversing entries referencing `original_invoice_id` (`POS-SEC-001`, `POS-SEC-008`)
- [ ] Sale checkout, stock deduction (`CHECK >= 0`), payment posting, and shift update execute inside a single ACID DB transaction (`POS-SEC-008`)
- [ ] Idempotency keys prevent duplicate checkouts and duplicate payment postings (`POS-SEC-005`, `POS-SEC-008`)
- [ ] Configurable Tax / VAT engine recorded per invoice (`POS-SEC-009`)
- [~] Cash shift opening float, cash in/out, expected vs actual, and Z-report tracking (exists client-side; needs backend persistence & blind count enforcement)
- [ ] Offline sync uses conflict resolution with server-assigned sequences and immutable event queues (no last-write-wins overwrites) (`POS-SEC-008`)

## 5. Frontend Security
- [~] HTML output escaping (`SecurityUtil.escapeHtml` applied to most fields, but `<img src>` URLs remain unescaped) (`POS-SEC-010`)
- [ ] Strict URL scheme allowlist (`https:` / validated `data:image/*`) for product images and KHQR uploads (`POS-SEC-010`)
- [ ] Strict CSP delivered via HTTP response header with no `'unsafe-inline'` in `script-src` and `frame-ancestors 'none'` (`POS-SEC-010`)
- [ ] `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Cache-Control: no-store` set on HTTP responses (`POS-SEC-012`)
- [ ] CSRF protection enforced for cookie-authenticated state-changing endpoints (`SameSite=Strict` + CSRF token)
- [ ] Zero sensitive tokens/URLs logged to browser console (`POS-SEC-016`)
- [ ] No backup files (`.bak_security`), debug scripts, or `scratch/` scripts in deployed web root (`POS-SEC-012`)

## 6. Backend & API Security
- [ ] All API endpoints require authentication and role authorization; fail closed when secrets are unset (`POS-SEC-002`)
- [ ] Destructive `purgeDatabase` and arbitrary `deleteRecord` removed from public sync bridge (`POS-SEC-002`)
- [ ] Strict server-side schema validation (types, bounds, lengths, enums) and request size limits
- [ ] Parameterized SQL queries / ORM query builders used exclusively (zero string-concatenated SQL)
- [ ] Spreadsheet formula injection (`=`, `+`, `-`, `@`) neutralized before writing to Google Sheets / CSV exports (`POS-SEC-011`)
- [ ] Strict CORS origin allowlist (no wildcard `*`) (`POS-SEC-012`)
- [ ] Generic client error responses without raw stack traces or internal exception strings (`POS-SEC-016`)
- [ ] Telegram / third-party outbound calls use server-stored credentials only (no client-supplied relay tokens) (`POS-SEC-006`)

## 7. Database & Storage Security
- [?] Dedicated least-privilege DB user (no superuser; `REVOKE UPDATE, DELETE` on `audit_logs` and `invoices`) — **Not Verified (no DB in repo)**
- [?] TLS encryption for DB connections and encryption at rest (AES-256 / disk encryption) — **Not Verified**
- [?] Foreign keys, `UNIQUE` constraints, `CHECK (current_stock >= 0)`, and automated encrypted backups with restore drills — **Not Verified**

## 8. Payment Security
- [ ] KHQR / Bakong / ABA PayWay payment status verified server-side via authenticated API or HMAC-signed webhook before marking `PAID` (`POS-SEC-005`)
- [ ] Payment amount, currency, and merchant reference validated against server `payment_intent` (`POS-SEC-005`)
- [x] No raw credit/debit card PAN or CVV stored in application code or storage (maintain SAQ-A / external EDC boundary)

## 9. Infrastructure, DevSecOps & CI/CD
- [?] HTTPS / TLS 1.2+ reverse proxy (Nginx / Traefik) with HSTS — **Not Verified (not in repo)**
- [?] Non-root hardened `Dockerfile`, minimal base image, read-only root filesystem — **Not Verified (not in repo)**
- [?] SIT, UAT, and Production environment isolation with manual release approvals — **Not Verified (not in repo)**
- [ ] Automated CI/CD security gates: SAST (Semgrep/CodeQL), SCA (`npm audit`/Trivy), Secret Detection (Gitleaks), Container Scan, IaC Scan, Security Regression Tests (`POS-SEC-017`)

## 10. Logging & Monitoring
- [ ] Append-only server-side audit log (`audit_logs`) covering login/logout, failed logins, user/role edits, price changes, discounts, voids/refunds, stock adjustments, cash drawer kicks, shift closes, report exports, and settings changes (`POS-SEC-013`)
- [ ] Audit logs include `actor_id`, `branch_id`, `timestamp`, `action`, `before`, `after`, `reference_id`, `approval_id`, `result` (`POS-SEC-013`)
- [ ] Passwords, PINs, session tokens, Telegram tokens, and payment secrets explicitly scrubbed from all logs (`POS-SEC-013`, `POS-SEC-016`)
