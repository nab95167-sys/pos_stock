# Enterprise POS Role & Permission Matrix

**Application**: Cambodia Print & Frame Pro — POS & ERP System  
**Principle**: Least Privilege, Separation of Duties (SoD), Backend-Enforced RBAC, and Branch/Store Isolation  

---

## 1. Current State vs. Target RBAC Model

- **Current Codebase (`js/pos-bundle.js:2969-3004, 3913`)**:
  - Supports 4 roles: `SUPER_ADMIN`, `ADMIN`, `CASHIER`, `STOCK_MANAGER`.
  - Enforced **client-side only** (`AuthService.hasPermission`).
  - Contains privilege-widening aliases (`'settings'` implicitly grants `MANAGE_USERS` and `EDIT_USER_ROLE`).
  - Lacks `STORE_MANAGER`, `ACCOUNTANT`, and `branch_id` isolation.
- **Recommended Enterprise Model**:
  - 6 clearly separated roles enforced **exclusively on the backend API** on every request.
  - All records scoped by `branch_id` (except `SUPER_ADMIN` and cross-branch `ACCOUNTANT` with read-only audit access).
  - Sensitive financial operations require **Manager Step-Up Approval** (server-verified second credential + immutable `approval_id` logged in `audit_logs`).

---

## 2. Role Definitions

| Role | Scope | Primary Responsibility | MFA Required |
| :--- | :--- | :--- | :---: |
| **Super Admin** | Organization / All Branches | System governance, security configuration, role/branch administration, disaster recovery | **Mandatory** |
| **Administrator** | Organization / Assigned Branches | Business configuration, catalog & pricing management, staff onboarding (non-Super Admin) | **Mandatory** |
| **Store Manager** | Assigned Branch Only | Daily branch operations, shift oversight, approving discounts/voids/refunds, local stock approvals | **Recommended** |
| **Cashier** | Assigned Branch / Own Shift | Front-counter sales, customer lookup, receiving payments, opening/closing own shift | Optional (PIN + Session) |
| **Accountant** | Organization / Read-Only Ops | Financial reporting, P&L, tax/VAT reconciliation, expense verification, debt/bank reconciliation, audit log review | **Mandatory** |
| **Inventory Staff** | Assigned Branch Only | Raw material receiving, stock counts, production job material tracking, stock transfer requests | Optional |

---

## 3. Recommended Permission Matrix

Legend:
- **ALLOW** = Permitted directly within role's branch scope
- **APPROVAL** = Permitted only with server-verified **Store Manager / Admin Step-Up Approval**
- **OWN** = Permitted only for records created by the authenticated user in their active shift
- **VIEW** = Read-only access
- **DENY** = Explicitly blocked by backend middleware (`403 Forbidden`)

| Functional Area | Permission Key | Super Admin | Administrator | Store Manager | Cashier | Accountant | Inventory Staff |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **POS & Sales** | `pos.sell` (Create Sale) | ALLOW | ALLOW | ALLOW | ALLOW | DENY | DENY |
| | `pos.hold_cart` (Hold/Resume Cart) | ALLOW | ALLOW | ALLOW | ALLOW | DENY | DENY |
| | `pos.discount.small` (<= 5%) | ALLOW | ALLOW | ALLOW | ALLOW | DENY | DENY |
| | `pos.discount.medium` (5%–20%) | ALLOW | ALLOW | ALLOW | APPROVAL | DENY | DENY |
| | `pos.discount.high` (> 20%) | ALLOW | ALLOW | APPROVAL | DENY | DENY | DENY |
| | `pos.price_override` (Manual Unit Price) | ALLOW | ALLOW | APPROVAL | DENY | DENY | DENY |
| | `pos.quotation.create` | ALLOW | ALLOW | ALLOW | ALLOW | VIEW | DENY |
| | `pos.quotation.convert` | ALLOW | ALLOW | ALLOW | ALLOW | DENY | DENY |
| **Invoices & Refunds** | `invoices.view` | ALLOW | ALLOW | ALLOW | OWN / VIEW | VIEW | VIEW (Jobs) |
| | `invoices.reprint` (Logged) | ALLOW | ALLOW | ALLOW | OWN | VIEW | DENY |
| | `invoices.void` (Same-day Cancel) | ALLOW | ALLOW | ALLOW | APPROVAL | DENY | DENY |
| | `invoices.refund` (Credit Note / Return) | ALLOW | ALLOW | APPROVAL | DENY | VIEW | DENY |
| | `invoices.edit_completed` | **DENY (Immutable)** | **DENY** | **DENY** | **DENY** | **DENY** | **DENY** |
| **Payments & Debtors** | `payments.cash` | ALLOW | ALLOW | ALLOW | ALLOW | VIEW | DENY |
| | `payments.khqr_verified` | ALLOW | ALLOW | ALLOW | ALLOW | VIEW | DENY |
| | `payments.bank_manual_override` | ALLOW | ALLOW | ALLOW | APPROVAL | VIEW | DENY |
| | `debtors.view` | ALLOW | ALLOW | ALLOW | VIEW | VIEW | DENY |
| | `debtors.collect_payment` | ALLOW | ALLOW | ALLOW | ALLOW | VIEW | DENY |
| | `debtors.write_off` | ALLOW | APPROVAL | DENY | DENY | APPROVAL | DENY |
| **Cash Drawer & Shifts** | `shift.open` | ALLOW | ALLOW | ALLOW | OWN | DENY | DENY |
| | `shift.cash_in_out` (Paid-in/Out) | ALLOW | ALLOW | ALLOW | APPROVAL | VIEW | DENY |
| | `shift.close` (Blind Z-Count) | ALLOW | ALLOW | ALLOW | OWN | VIEW | DENY |
| | `shift.view_all_z_reports` | ALLOW | ALLOW | ALLOW | OWN | VIEW | DENY |
| | `drawer.no_sale_open` (Manual Kick) | ALLOW | ALLOW | ALLOW | APPROVAL | DENY | DENY |
| **Catalog & Pricing** | `products.view` | ALLOW | ALLOW | ALLOW | VIEW | VIEW | VIEW |
| | `products.create_edit` | ALLOW | ALLOW | VIEW | DENY | VIEW | DENY |
| | `products.change_price` | ALLOW | ALLOW | DENY | DENY | VIEW | DENY |
| | `coupons.manage` | ALLOW | ALLOW | VIEW | DENY | VIEW | DENY |
| **Inventory & Production** | `inventory.view` | ALLOW | ALLOW | ALLOW | VIEW | VIEW | ALLOW |
| | `inventory.stock_in` (Receive Roll/PO) | ALLOW | ALLOW | ALLOW | DENY | VIEW | ALLOW |
| | `inventory.adjust` (Reason Mandatory) | ALLOW | ALLOW | ALLOW | DENY | VIEW | APPROVAL |
| | `inventory.transfer_branch` | ALLOW | ALLOW | ALLOW | DENY | VIEW | ALLOW (Request) |
| | `production.update_stage` | ALLOW | ALLOW | ALLOW | ALLOW | VIEW | ALLOW |
| **Finance & Reports** | `expenses.create` | ALLOW | ALLOW | ALLOW | DENY | ALLOW | DENY |
| | `expenses.approve_edit` | ALLOW | ALLOW | VIEW | DENY | ALLOW | DENY |
| | `reports.sales_summary` | ALLOW | ALLOW | ALLOW (Branch) | DENY | ALLOW (All) | DENY |
| | `reports.profit_cogs` | ALLOW | ALLOW | VIEW (Branch) | DENY | ALLOW (All) | DENY |
| | `reports.export_csv` (Logged) | ALLOW | ALLOW | ALLOW (Branch) | DENY | ALLOW (All) | DENY |
| **Users & System** | `users.view` | ALLOW | ALLOW | VIEW (Branch) | DENY | VIEW | DENY |
| | `users.create_edit_staff` | ALLOW | ALLOW (Non-SA) | DENY | DENY | DENY | DENY |
| | `users.manage_super_admin` | ALLOW | DENY | DENY | DENY | DENY | DENY |
| | `settings.shop_profile` | ALLOW | ALLOW | DENY | DENY | VIEW | DENY |
| | `settings.exchange_rate_tax` | ALLOW | ALLOW | DENY | DENY | VIEW | DENY |
| | `settings.integrations_secrets` | ALLOW | DENY | DENY | DENY | DENY | DENY |
| | `audit_logs.view` | ALLOW | ALLOW | VIEW (Branch) | DENY | VIEW (All) | DENY |
| | `audit_logs.delete_or_purge` | **DENY (WORM)** | **DENY** | **DENY** | **DENY** | **DENY** | **DENY** |
| | `system.factory_reset` | **DENY in Prod** | **DENY** | **DENY** | **DENY** | **DENY** | **DENY** |

---

## 4. Mandatory Separation of Duties (SoD) Rules

1. **No Self-Approval**: A user cannot approve their own high-discount, price-override, void, refund, or stock write-off request; `approver_id` must differ from `actor_id` when `APPROVAL` is required.
2. **Completed Invoices Are Immutable**: Even `SUPER_ADMIN` cannot edit or delete a finalized invoice row. Corrections must be posted as a linked `VOID` or `CREDIT_NOTE` / `REFUND` transaction referencing `original_invoice_id`.
3. **Audit Logs Are Append-Only**: Neither `SUPER_ADMIN` nor the application database role may update or delete `audit_logs`.
4. **Branch Isolation Enforcement**: Every backend query for branch-scoped roles (`STORE_MANAGER`, `CASHIER`, `INVENTORY_STAFF`) must automatically inject `WHERE branch_id = $authenticated_user_branch_id` from the server-side session—never trusting a client-supplied `branch_id`.
5. **Remove Alias Privilege Escalation**: Eliminate the legacy `AuthService.hasPermission` alias mapping where `'settings'` implicitly granted `MANAGE_USERS` and `EDIT_USER_ROLE` (`js/pos-bundle.js:2992-2993`).
