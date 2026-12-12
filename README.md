# Cambodia Print & Frame Pro - POS & ERP System

A specialized, professional Point of Sale (POS) and inventory management web application tailored specifically for Cambodian **printing, photo printing, picture-frame, banner, and acrylic product shops**.

---

## Security & Access Control Highlights

- **Terminal Lock Screen (Shield)**: Fullscreen frosted-glass terminal lock screen protecting unattended registers. Requires a 4-to-6-digit PIN to unlock.
- **Inactivity Auto-Lock**: Configurable inactivity timer (`2m`, `5m`, `15m`, or `never`) that automatically locks the screen when the cashier or staff steps away.
- **Quick Manual Lock**: Instant **🔒 Lock Terminal** button on the application header for fast counter security.
- **Cryptographic PIN Protection**: PINs are hashed using industry-standard **SHA-256** via the browser's native Web Crypto API. Plain text PINs are never stored in plain text.
- **Functional Store Authorization**: All sensitive mutations (`saveProduct`, `archiveProduct`, `saveMaterial`, `adjustStock`, `voidInvoice`, `manageUsers`, `changeSettings`, `factoryReset`) verify role permissions before mutating state.
- **Last Super Admin Deletion Protection**: The system explicitly forbids deleting, archiving, or demoting the last active Super Admin account.
- **Invoice Void & Restock Audit**: Authorized administrators can void accidental invoices with a mandatory audit reason, automatically returning deducted inventory back to physical stock and zeroing out debtor balances.
- **Staff User Management CRUD**: Super Admins can add new staff accounts, assign roles, reset PINs, and toggle account activation directly within the Settings module.

---

## Core Shop Features

- **Bilingual Interface**: Native support for **Khmer (ភាសាខ្មែរ)** and **English (EN)** with instant in-place switching without page reloads. Uses Google's Kantumruy Pro & Inter typography.
- **Cambodian Dual Currency**: Primary financial records in **USD ($)** with real-time conversion and dual display in **Cambodian Riel (៛)** at a configurable exchange rate (e.g., $1\text{ USD} = 4,100\text{ KHR}$).
- **Print & Frame Estimator**: Dedicated dimensional calculation engine ($Width \times Height \text{ in meters} \times Rate/m^2$) that injects custom-sized services directly into invoices while preserving historical dimensions.
- **Strict Inventory & Audit Trail**: Full stock tracking across units (`pcs`, `sheet`, `roll`, `meter`, `m2`, `box`) with automatic sale deductions, pre-checkout stock validations, and immutable `InventoryMovement` logs.
- **Invoicing & Debtor Management**: Human-friendly sequential invoice numbering (`INV-YYYYMMDD-XXXX`), deposit recording, balance due tracking, and customer balance settlement.
- **Role-Based Access Control (RBAC)**: Distinct permissions for **Super Admin**, **Admin**, **Cashier**, and **Stock Manager** with rapid PIN touch-switching.
- **Offline-First with Google Sheets Cloud Sync**: Fully functional offline via local browser persistence, with an idempotent, API-key protected Google Apps Script bridge to Google Sheets.

---

## 25-Step Acceptance Test Workflow

The system is engineered to pass this complete workflow end-to-end:

1. **Login as Super Admin**: Unlock terminal using PIN `1234`.
2. **Create Category "Banner"**: Navigate to **Categories**, click **+ New Category**, enter "Banner & Vinyl" (EN) / "បដា & ផ្ទាំងផ្សាយ" (KH).
3. **Create Material "Banner Roll"**: Navigate to **Inventory**, click **+ New Material**, enter "Banner Vinyl 500g Roll" / "ផ្ទាំងបដា Vinyl 500g", unit `m2`, stock `100`, threshold `20`.
4. **Add Stock**: Use the **Stock In (+)** button with a mandatory audit reason.
5. **Create Area-Based Product "Banner Printing"**: Navigate to **Products**, select pricing model **Area-Based (m²)**, set rate to **$5.00/m²**, link to "Banner Vinyl 500g Roll" with `1.0` deduction multiplier.
6. **Open POS Register**: Launch the Cashier POS screen.
7. **Open Print & Frame Estimator**: Click **📐 Print & Frame Estimator**.
8. **Enter Width**: Input `2.0` meters.
9. **Enter Height**: Input `1.5` meters.
10. **System Calculates Area**: $2.0 \times 1.5 = 3.00\text{ m}^2$.
11. **Price Calculation**: $3.00\text{ m}^2 \times \$5.00 = \$15.00\text{ USD}$ (≈ $61,500\text{ KHR}$).
12. **Add Service to Cart**: Click **Add to Invoice**.
13. **Customer Information**: Enter Customer Name and Phone/Telegram.
14. **Customer Deposit**: Enter **$10.00** deposit in the checkout modal.
15. **Complete Sale**: Click **Confirm & Create Invoice**.
16. **Invoice Created**: Sequential invoice generated for **$15.00**.
17. **Paid Amount**: **$10.00**.
18. **Balance Due**: **$5.00** (≈ $20,500 KHR).
19. **Customer Listed in Debtors**: Appears on **Debtors** screen with status **PARTIAL**.
20. **Inventory Movement Recorded**: Automatic deduction of $3.00\text{ m}^2$ logged in the **Stock Movements Audit Log**.
21. **Dashboard Updates**: Live KPIs update today's revenue, transactions, and outstanding debt.
22. **Reports Update**: Period reports reflect the transaction and top selling banner item.
23. **Record Final $5 Payment**: Navigate to **Debtors** or **Invoices**, record the remaining **$5.00** payment.
24. **Invoice Status Becomes Paid**: Balance becomes **$0.00** and status updates to **PAID**.
25. **Debtor Balance Cleared**: Customer disappears from active debtors list.

---

## Pre-configured Staff Accounts

| Name | Role | Username | Default PIN | Access Privileges |
| :--- | :--- | :--- | :--- | :--- |
| **Super Admin** | SUPER_ADMIN | `superadmin` | `1234` | Full access, User management, Factory reset |
| **Piseth Seng / សេង ពិសិដ្ឋ** | ADMIN | `admin` | `1111` | Operations, Inventory, Invoices, Settings, Voiding |
| **Dara Keo / កែវ ដារ៉ា** | CASHIER | `dara` | `2222` | Dashboard, POS Register, Invoices, Debtors, Reports |
| **Vibol Chan / ចាន់ វិបុល** | STOCK_MANAGER | `vibol` | `3333` | Dashboard, Inventory, Products, Categories, Reports |
