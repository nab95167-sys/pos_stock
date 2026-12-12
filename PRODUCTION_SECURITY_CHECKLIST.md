# Production Security Go-Live Checklist

**Application**: Cambodia Print & Frame Pro — POS & ERP System  
**Usage**: Mandatory pre-deployment gate before approving any Production release. Every **Must-Pass** item requires verifiable evidence and sign-off.

---

## 1. Authentication & Access Control (Must-Pass)
- [ ] All default/demo accounts (`superadmin/1234`, `admin`, `dara`, `vibol`) removed from production database and seed scripts disabled in `NODE_ENV=production`.
- [ ] Passwords/PINs hashed exclusively with Argon2id or bcrypt (cost >= 12); zero legacy SHA-256 or plaintext fallback code paths remain.
- [ ] MFA (TOTP) enabled and verified for all `Super Admin`, `Administrator`, and `Accountant` accounts.
- [ ] Session cookies verified in live HTTPS response: `HttpOnly`, `Secure`, `SameSite=Strict`, idle timeout <= 5 min on shared POS terminals, absolute session timeout <= 12 hours.
- [ ] Server-side brute-force rate limiting active on `/login`, `/step-up`, and `/password-reset` (verified with automated 429 test).
- [ ] Backend RBAC middleware tested against all 6 roles (`ROLE_PERMISSION_MATRIX.md`) including branch isolation (`branch_id` scoping) and separation of duties (`approver_id != actor_id`).

## 2. Financial Integrity & Payment Security (Must-Pass)
- [ ] Server-side pricing engine computes all line totals, discounts, taxes/VAT, and USD/KHR conversions in integer minor units (cents / riel); client-supplied prices are ignored.
- [ ] Discount thresholds and price-override manager approval gates enforced on the backend.
- [ ] Checkout, stock deduction (`CHECK (current_stock >= 0)`), payment record, shift tally, and loyalty points commit atomically in a single PostgreSQL transaction.
- [ ] `Idempotency-Key` enforced on checkout and payment endpoints (verified against duplicate submissions).
- [ ] Completed invoices are immutable at both API and database levels; voids and refunds link to `original_invoice_id`.
- [ ] KHQR / Bakong / ABA PayWay settlement verified server-side via authenticated API or HMAC-signed webhook before marking orders `PAID`.
- [ ] Confirmed zero credit/debit card numbers (PAN) or CVV fields exist anywhere in frontend forms, API payloads, database tables, or logs (PCI DSS scope minimization).

## 3. Secrets, API & Frontend Hardening (Must-Pass)
- [ ] Zero secrets in Git history, frontend bundle, `localStorage`, or client responses (Gitleaks scan = 0 findings).
- [ ] Telegram Bot Token, payment gateway keys, DB credentials, and session signing keys loaded exclusively from production secret manager / encrypted environment variables.
- [ ] If Google Sheets sync bridge remains in use: `POS_SYNC_TOKEN` is >= 32 random bytes in `PropertiesService`, `purgeDatabase`/`deleteRecord` are disabled, and spreadsheet formula injection sanitization is active.
- [ ] Reverse proxy (Nginx / Traefik) enforces HTTPS (TLS 1.2+/1.3), redirects HTTP -> HTTPS, and sets:
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `Content-Security-Policy` (no `'unsafe-inline'` scripts, `frame-ancestors 'none'`)
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Cache-Control: no-store` on authenticated/financial responses
- [ ] Strict CORS origin allowlist configured (no `*`).
- [ ] Production web root contains only compiled `dist/` assets — zero `.bak_security`, `scratch/`, `debug-check.js`, `.env`, or backend source files.
- [ ] API debug mode disabled; production errors return generic message + correlation ID (no stack traces).

## 4. Database, Backups & Infrastructure (Must-Pass)
- [ ] Database runs with least-privilege application account (non-superuser); `UPDATE` and `DELETE` revoked on `audit_logs` and finalized `invoices`.
- [ ] Database connections require TLS (`sslmode=verify-full` or `require`); storage volumes encrypted at rest.
- [ ] Containers run as non-root user (`USER appuser`), with minimal base image, dropped Linux capabilities (`cap_drop: [ALL]`), and no privileged mode.
- [ ] SIT, UAT, and Production use strictly separate databases, secrets, and network rules.
- [ ] Automated daily encrypted backups configured to off-site storage; at least one full restore drill verified and documented.

## 5. Logging, Monitoring & CI/CD Gates (Must-Pass)
- [ ] Append-only backend `audit_logs` verified for all 13 critical POS events (login/logout, failed auth, user/role edits, price changes, discounts, voids, refunds, stock adjustments, cash drawer kicks, shift close, report exports, settings changes).
- [ ] Automated log scrubber verified to exclude passwords, PINs, cookies, bearer tokens, Telegram tokens, and payment secrets.
- [ ] Real-time alerting configured (e.g., Telegram/email/SIEM) for: terminal lockouts, high-value voids/refunds, cash drawer shortages, and 5xx error spikes.
- [ ] CI/CD pipeline passes all defensive checks with zero Critical/High blockers:
  - SAST (Semgrep / CodeQL)
  - SCA (`npm audit` / Trivy)
  - Secret Scanning (Gitleaks)
  - Container & IaC Scanning (Trivy / Checkov)
  - Security Regression Test Suite
- [ ] Release approved by Engineering Lead and Security/Business Owner.

---

## Sign-Off Record

| Role | Name | Decision (`GO` / `NO-GO`) | Date | Notes |
| :--- | :--- | :---: | :---: | :--- |
| Security Reviewer | *(Pending Remediation)* | **NO-GO** | 2026-12-12 | 6 Critical & 7 High findings must be resolved prior to Production launch. |
| Backend / Tech Lead | | | | |
| DevOps / Infrastructure | | | | |
| Business / Store Owner | | | | |
