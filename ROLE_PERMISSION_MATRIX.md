# Enterprise POS Role & Permission Matrix (Implemented)

**Application**: Cambodia Print & Frame Pro — POS & ERP System  
**Implementation**: [`js/security/permissions.js`](file:///C:/Users/phanith.hoeurn/.gemini/antigravity/scratch/cambodia-print-pos/js/security/permissions.js) & [`backend/pos_api/permissions.py`](file:///C:/Users/phanith.hoeurn/.gemini/antigravity/scratch/cambodia-print-pos/backend/pos_api/permissions.py)  
**Policy**: Deny-by-Default RBAC, Least Privilege, Separation of Duties (`approver_id != actor_id`), Branch Isolation  

---

## 1. Implemented Roles & Discount Limits

| Role Code | Legacy Alias | Scope | Max Self-Approved Discount | Audit Log Access |
| :--- | :--- | :--- | :---: | :---: |
| `SUPER_ADMIN` | — | Organization / All Branches | 100% | Full Read (All Branches) |
| `ADMIN` | `ADMINISTRATOR` | Assigned / Org Branches | 100% | Read (Branch) |
| `MANAGER` | `STORE_MANAGER` | Assigned Branch | 20% | Read (Branch) |
| `CASHIER` | — | Assigned Branch / Own Shift | 5% | Denied |
| `ACCOUNTANT` | — | Organization (Read-Only Ops) | 0% | Full Read (All Branches) |
| `INVENTORY_STAFF` | `STOCK_MANAGER` | Assigned Branch | 0% | Denied |

---

## 2. Implemented Permission Matrix

Legend: **ALLOW** = Direct permission | **APPROVAL** = Requires Manager/Admin step-up approval (`approver_id != actor_id`) | **DENY** = Blocked deny-by-default

| Operation / Permission Key | `SUPER_ADMIN` | `ADMIN` | `MANAGER` | `CASHIER` | `ACCOUNTANT` | `INVENTORY_STAFF` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `POS_SELL` (Checkout Sale) | ALLOW | ALLOW | ALLOW | ALLOW | DENY | DENY |
| `DISCOUNT_SMALL` (<= 5%) | ALLOW | ALLOW | ALLOW | ALLOW | DENY | DENY |
| `DISCOUNT_RESTRICTED` (> 5%) | ALLOW | ALLOW | ALLOW (<=20%) | APPROVAL | DENY | DENY |
| `PRODUCT_CREATE_EDIT` | ALLOW | ALLOW | DENY | DENY | DENY | DENY |
| `PRODUCT_ARCHIVE` | ALLOW | ALLOW | DENY | DENY | DENY | DENY |
| `PRODUCT_CHANGE_PRICE` | ALLOW | ALLOW | DENY | DENY | DENY | DENY |
| `INVENTORY_ADJUST` | ALLOW | ALLOW | ALLOW | DENY | DENY | ALLOW |
| `VOID_INVOICE` | ALLOW | ALLOW | ALLOW | APPROVAL | DENY | DENY |
| `REFUND_INVOICE` | ALLOW | ALLOW | ALLOW | APPROVAL | DENY | DENY |
| `RECORD_DELETE_ARCHIVE` | ALLOW | ALLOW | DENY | DENY | DENY | DENY |
| `MANAGE_USERS` | ALLOW | ALLOW (Non-SA) | DENY | DENY | DENY | DENY |
| `CHANGE_SETTINGS` | ALLOW | ALLOW | DENY | DENY | DENY | DENY |
| `EXPORT_REPORTS` | ALLOW | ALLOW | ALLOW | DENY | ALLOW | DENY |
| `BACKUP_RESTORE` | ALLOW | ALLOW | DENY | DENY | DENY | DENY |
| `AUDIT_VIEW` | ALLOW | ALLOW | ALLOW | DENY | ALLOW | DENY |
| `FACTORY_RESET` | ALLOW | DENY | DENY | DENY | DENY | DENY |
| `AUDIT_LOG_PURGE` | **DENY (Immutable)** | **DENY** | **DENY** | **DENY** | **DENY** | **DENY** |

---

## 3. Enforcement & Browser-Only Limitations

- **Frontend Enforcement**: `AuthService.hasPermission()` delegates to `PermissionService.hasPermission()`, enforced in both UI and `Store` business logic (`completeSale`, `saveProduct`, `voidInvoice`, `refundInvoice`, `saveUser`, `ReportsView.exportCsv`, `BackupService.restoreBackup`). Legacy privilege-widening alias (`settings -> MANAGE_USERS`) has been removed.
- **Backend Enforcement**: `backend/pos_api/permissions.py` enforces identical deny-by-default rules via DRF permission classes (`require_pos_permission(...)`), branch scoping, and Separation of Duties (`can_approve_sensitive_action`).
- **Browser-Only Limitation**: When operating strictly offline without the Django backend, browser-side RBAC prevents operational mistakes and counter misuse, but cannot stop a user with local OS/DevTools privileges from modifying browser storage directly. Always deploy the Django backend (`backend/`) for authoritative multi-user security.
