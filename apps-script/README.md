# Google Sheets Storage & Synchronization Guide

This document describes how data is stored, modified, synchronized, and permanently deleted between the **Cambodia Print & Frame Pro POS** and **Google Sheets**.

---

## 1. Multi-Tab Database Architecture

The Google Spreadsheet functions as a relational database containing **10 dedicated sheets (tables)**:

| Sheet Name | Description | Key Column (ID) | Deletion & Modification Behavior |
| :--- | :--- | :--- | :--- |
| **`Invoices`** | Sales transactions & customer debts | `Invoice ID` (Col 1) | Replaced on sync; deleted invoices completely removed |
| **`InvoiceItems`** | Line items (fixed-price & area-based) | `Line Item ID` (Col 1) | Replaced on sync; child items cascade-deleted with parent invoice |
| **`Materials`** | Raw materials & inventory stock | `Material ID` (Col 1) | Replaced on sync; deleted materials completely removed |
| **`InventoryMovements`** | Audit log for stock in, stock out, sales | `Movement ID` (Col 1) | Full audit snapshot written |
| **`Products`** | Catalog items sold at POS register | `Product ID` (Col 1) | Replaced on sync; deleted products completely removed |
| **`Categories`** | Product categories & sorting | `Category ID` (Col 1) | Replaced on sync; deleted categories completely removed |
| **`Payments`** | Debt settlement & deposit records | `Payment ID` (Col 1) | Replaced on sync; deleted with invoice deletion |
| **`Adjustments`** | Audit trail of deletions & modifications | `Adjustment ID` (Col 1) | Complete audit log maintained |
| **`Users`** | Staff accounts & roles | `User ID` (Col 1) | Replaced on sync; deleted staff removed; raw PINs never saved |
| **`Settings`** | Shop profile, exchange rates, policies | `Setting Key` (Col 1) | Latest key-value configuration values updated |

---

## 2. How Data Deletion & Modification Works

### A. Total Removal on Deletion (No Ghost / Orphan Rows)
In older systems, deleting an item in the frontend would leave old rows in Google Sheets. With the current architecture:
1. **Full-State Replacement (`rewriteSheet`)**: When syncing, the Apps Script completely clears old rows in the sheet (`sheet.clearContents()`) and writes only active, valid records under pristine formatted headers. Any item deleted in the POS **physically disappears from Google Sheets**.
2. **Immediate Direct Deletion (`deleteRowById`)**: When an item (e.g. an invoice, material, product, or user) is permanently deleted, the POS immediately sends a direct `deleteRecord` command targeting that specific sheet and ID. For invoices, it also automatically runs a **cascading delete** to remove corresponding child rows in `InvoiceItems` and `Payments`.

### B. Accurate Updates on Modification
- When a customer makes a partial or full balance payment, the invoice's `Balance Due USD`, `Paid USD`, and `Payment Status` (`PARTIAL` → `PAID`) are immediately updated in Google Sheets.
- When an invoice is **Voided / Cancelled**, its status becomes `CANCELLED`, balance becomes `0`, and inventory items are restored to stock.
- When stock is adjusted or costs change, the latest stock and timestamp are reflected in the `Materials` sheet.

---

## 3. How to Deploy or Update in Google Sheets

### Step 1: Open Your Google Sheet
1. Open your Google Spreadsheet in your browser.
2. In the top menu, click **Extensions** > **Apps Script**.

### Step 2: Update the Script Files
In the Apps Script editor, copy the contents of the local files in this folder:
- **`Code.gs`**: Copy the entire content from `apps-script/Code.gs` into `Code.gs`.
- **`SheetsDb.gs`**: Create or open `SheetsDb.gs` and copy the entire content from `apps-script/SheetsDb.gs`.
- **`Setup.gs`**: Create or open `Setup.gs` and copy the entire content from `apps-script/Setup.gs`.

### Step 3: Run Database Setup (If First Time or Resetting Headers)
1. Select the function `setupDatabase` from the function dropdown at the top.
2. Click **Run**.
3. Grant authorization if prompted by Google.
4. Your spreadsheet will now have all 10 tabs created with bold frozen headers.

### Step 4: Deploy as Web App
1. Click the blue **Deploy** button (top right) > **Manage deployments** (or **New deployment**).
2. If updating an existing deployment:
   - Click the pencil icon (Edit) on your Web App deployment.
   - Set **Version** to **New version**.
   - Make sure **Execute as** is set to: **Me** (your Google account).
   - Make sure **Who has access** is set to: **Anyone**.
   - Click **Deploy**.
3. If creating a new deployment:
   - Select type: **Web app**.
   - Set **Execute as**: **Me**.
   - Set **Who has access**: **Anyone**.
   - Click **Deploy** and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

### Step 5: Connect in the POS Application
1. In the POS application, sign in with your Super Admin or Admin account created during first-time setup.
2. Go to **Settings** > **Cloud Sync**.
3. Paste your **Google Apps Script Web App URL** into the URL input field.
4. Set **Synchronization Mode** to **Google Sheets Synced (Continuous real-time mirror)**.
5. Click **🔍 Test Connection** to verify connectivity.
6. Click **🔄 Force Full Sync Now** to immediately populate all 10 tabs in your Google Sheet with your shop's active data!
