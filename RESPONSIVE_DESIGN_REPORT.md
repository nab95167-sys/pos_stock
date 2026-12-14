# Responsive Design Audit Report (9-Viewport Matrix)

**Product**: Cambodia Print & Frame Pro — POS & ERP System  
**Test Method**: Live Chromium viewport resize & layout measurement on POS Register (`#pos`), Dashboard (`#dashboard`), and 12 data-table screens across all 9 target resolutions.  
**Priority Target**: **`1366 × 768`** (most common Cambodian retail & print-shop business laptop).

---

## 1. Full 9-Viewport Live Measurement Matrix

*(Note: `document.documentElement.scrollWidth > window.innerWidth` remained `false` across all 9 viewports because internal scroll containers trap overflow; however, significant **internal clipping, element overlap, and text truncation** were observed as documented below.)*

| # | Resolution | Device Class | Header Height | POS Layout & Observed Defects | Dashboard / Table Behavior | Status |
| :-: | :---: | :--- | :---: | :--- | :--- | :---: |
| 1 | **`1920×1080`** | Full HD Desktop | `60px` | Sidebar (`253px`) + 4-col grid + docked cart (`Complete Sale` visible at `y=1026`, `251×44px`). Cleanest experience; minor permanent horizontal scrollbar under category pills. | Dashboard table `1650/1650px` (OK). | **GOOD** |
| 2 | **`1440×900`** | Modern Laptop | `60px` | Sidebar (`250px`) + docked cart (`Complete Sale` visible at `y=846`). Fits 2 cart items cleanly. | Dashboard table `1150.3 > 1139.6px` (`+10.7px` slight overflow). | **GOOD (Minor)** |
| 3 | **`1366×768`** *(Priority)* | Business Laptop | `60px` | **Key Issues**: Topbar subtitle collapses; Search (`"Search products, frar"`) & Barcode placeholders truncate; `"Picture Fr"` category pill clips; `SYSTEM → Settings` pushed below sidebar fold; Cart customer+VIP section (~215px) squeezes cart item #2 behind footer; bottom product row touches shortcut bar; collapsed-sidebar Dark Mode clips cart right edge (`Walk-I`). | **7 of 12 tables overflow** (`+183px` to `+594px`), clipping `Actions`; Dashboard & Reports wrap 5 KPIs into `4+1` orphan card. | **NEEDS FIX (P1)** |
| 4 | **`1280×720`** | Compact Laptop | `60px` | Sidebar (`250px`) + docked cart (`1030px` main). Vertical height (`720px`) intensifies cart item squeeze and hides lower sidebar links without scrolling. | Dashboard table `974/974px` (OK); wide route tables clip worse than `1366×768`. | **NEEDS FIX (P1)** |
| 5 | **`1024×768`** | Landscape Tablet | `60px` | Sidebar (`235px`) stays expanded, truncating `"Cambodia Prin..."`, `"POS Cashier ..."`, `"Dashboar..."`, `"KHR: 4100..."`. Cart switches to floating pill (`169×41px` at `x=837, y=709`) **directly overlapping `"Esc Close Modal"`** (`"1 items"` grammar bug). | Dashboard table `722/724px` (OK). | **BROKEN OVERLAP (P1)** |
| 6 | **`768×1024`** | Portrait Tablet | `60px` | Sidebar collapses cleanly, but header title truncates to `"POS Cas..."` and user pill to `"Super Ad..."`. Floating cart pill (`x=581, y=965`) **overlaps bottom-right product card** (`$89.00`). | Dashboard table `736/736px` (OK). | **NEEDS FIX (P1)** |
| 7 | **`430×932`** | Large Mobile | `54px` | Search (`405px`) row 1; Scan + Estimator (`220×38px`) row 2; floating cart pill (`x=243, y=873`) overlaps bottom-right product card. | Dashboard table **`483 > 398px`** (`+85px` clipped). | **NEEDS FIX (P1)** |
| 8 | **`390×844`** | Standard Mobile | `54px` | Header title crushed to **`"PO..."`**; Search (`365px`) row 1; Scan + Estimator (`198×38px`) row 2; 2-col product titles heavily truncated; floating cart pill (`x=203, y=785`) overlaps bottom-right card. | Dashboard table **`483 > 358px`** (`+125px` clipped). | **BROKEN HEADER (P1)** |
| 9 | **`360×800`** | Compact Mobile | `54px` | Header title crushed to a single letter **`"P"`** touching the green Shift icon; Search (`y=62`), Scan (`y=110`), and Estimator (`y=158`) stack into **3 full-width rows**, pushing product grid down to `y~250px`; floating cart pill (`x=173, y=741`) overlaps bottom-right card. | Dashboard table **`483 > 328px`** (`+155px` clipped). | **CRITICAL MOBILE (P1)** |

---

## 2. Priority Deep Dive: `1366 × 768` Business Laptop Audit

### Table Overflow Measurements at `1366 × 768`
| Screen | Rendered Table Width | Parent Container Width | Overflow Delta | Clipped Columns |
| :--- | :---: | :---: | :---: | :--- |
| `#inventory` | `1477.2px` | `883px` | **`+594.2px`** | `Unit Cost`, `Stock Value`, `Status`, `Actions` |
| `#invoices` | `1284.9px` | `889px` | **`+395.9px`** | `Status`, `Production`, `Actions` |
| `#products` | `1243.2px` | `883px` | **`+360.2px`** | `Linked Material`, `Multiplier`, `Actions` |
| `#settings` (Users) | `1073.5px` | `837px` | **`+236.5px`** | `Actions` (Deactivate/Edit/Reset) |
| `#debtors` | `1114.9px` | `887px` | **`+227.9px`** | `Invoice Date`, `Remind/KHQR`, `Settle Debt` |
| `#adjustments` | `1077.3px` | `889px` | **`+188.3px`** | Right-side audit columns |
| `#customers` | `1117.6px` | `935px` | **`+182.6px`** | `Actions` (`History`, `Edit`) |

### Touch Target Audit (`< 44×44px` on POS at `1366×768`)
**31 interactive controls** fall below the `44px` touchscreen recommendation:
- Keyboard shortcut bar buttons (`F2`, `F4`, `F8`, `F9`): `27px` height
- Login password visibility eye button: `30×30px`
- Category filter pills: `33px` height
- Topbar pills (`Open Shift`, `Local`, `English (EN)`, theme, logout): `34px` height
- Mobile `Print & Frame Estimator` & `Scan` buttons: `38px` height

---

## 3. Root Cause & Recommended Responsive Architecture

1. **Consolidate 12+ Fragmented Media Queries**: Currently `layout.css`, `components.css`, `pos.css`, and `pro-theme.css` define conflicting breakpoints at `1480, 1380, 1024, 920, 900, 880, 768, 640, 600, 500, 480, 400, 380, 360px` with `460` `!important` rules fighting each other. Replace with **5 clean breakpoints** (`>=1440`, `1200–1439`, `900–1199`, `640–899`, `<640`).
2. **Tablet `1024×768` Fix**: Switch sidebar to a `64px` icon rail at `<= 1199px` (freeing `170px` of horizontal space so labels never truncate) and hide the bottom desktop shortcut bar on touch/tablet breakpoints (`<= 1199px`) so the Cart FAB never collides with `"Esc Close Modal"`.
3. **Mobile `360px`–`430px` Fix**:
   - Header: Keep only `[Hamburger] [View Title (min-width: 120px)] [Shift Dot] [Overflow/Profile]` — move Language, Theme, and Sync Status into the mobile navigation drawer header so `"POS Register"` never crushes to `"P"`.
   - POS Toolbar: Use a single compact `44px` search row with inline `[Barcode Scan Icon Button]` + `[Estimator Icon+Short Label]` button (1 row + 1 compact row instead of 3 stacked rows).
   - Product Grid: Add `padding-bottom: 88px` and replace floating corner pill with a **full-width docked bottom Checkout Bar** (`56px` tall, `View Cart (2 items) · $288.00 →`, like Square POS / Shopify POS).
   - Mobile Tables (`< 640px`): Convert wide data tables into clean **stacked mobile summary cards** with clear right-aligned USD/KHR totals and 1-tap primary action buttons.
4. **Zoom Accessibility**: Remove `maximum-scale=1.0, user-scalable=no` from `index.html:5` so users can pinch-zoom up to `200%` per WCAG 2.2 AA.
