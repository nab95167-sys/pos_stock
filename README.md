# Cambodia Print & Frame Pro - POS & ERP System

A specialized, professional Point of Sale (POS) and inventory management web application tailored specifically for Cambodian **printing, photo printing, picture-frame, banner, and acrylic product shops**.

---

## Security & Access Control Highlights

- **Server-Side Authentication (Netlify Functions)**: Staff sign-in is verified server-side using `scrypt` password hashes with unique random salts and signed `HttpOnly; Secure; SameSite=Strict` session cookies (`POS_SESSION_SECRET`). Zero default accounts or PINs are shipped in the codebase.
- **One-Time Super Admin Bootstrap (`POS_SETUP_CODE`)**: On first deploy, the shop owner creates the initial Super Admin account once using a secret `POS_SETUP_CODE` stored in Netlify environment variables. After creation, the setup endpoint permanently locks (`409 Conflict`).
- **Inactivity Auto-Lock & Quick Lock**: Configurable inactivity timer (`2m`, `5m`, `15m`) plus `Ctrl + Shift + L` instant terminal lock.
- **Server-Side Telegram Relay**: Telegram notifications dispatch through `/api/notify/telegram` using Netlify server environment variables (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) so bot tokens never enter the browser.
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

1. **Bootstrap & Login as Super Admin**: On first deploy, create your Super Admin account using `POS_SETUP_CODE` (see below), then sign in with your chosen credentials.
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

## Staff Roles & First-Time Super Admin Setup

No default accounts or default PINs are pre-seeded in this repository.

1. Set `POS_SESSION_SECRET` (32+ random chars) and `POS_SETUP_CODE` (12+ random chars) in **Netlify → Site configuration → Environment variables**.
2. Open your deployed site — the **First-Time Super Admin Setup** screen appears automatically.
3. Enter `POS_SETUP_CODE`, your Super Admin username, full name, and a strong password (minimum 8 characters), then submit.
4. Remove `POS_SETUP_CODE` from Netlify environment variables after setup completes.
5. Create additional staff accounts (**Admin**, **Manager**, **Cashier**, **Accountant**, **Inventory Staff**) from **Settings → Staff & Security**.
