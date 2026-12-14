# Professional UI/UX Design Audit Report

**Product**: Cambodia Print & Frame Pro — POS & ERP System  
**Audit Method**: Live Chromium visual & interaction audit across 14 routes, Light/Dark modes, Khmer/English languages, and 9 screen resolutions (`1920×1080` down to `360×800`), combined with read-only CSS/HTML/JS source inspection.  
**Audit Date**: 2026-12-12  
**Design Benchmarks**: Shopify POS, Square POS, Lightspeed POS, Stripe Dashboard, Linear, Apple HIG, Material Design 3  

---

## 1. Executive Summary & Overall Design Score

### Overall Design Score: **62 / 100** *(Basic Commercial Prototype — Needs Structured UI/UX & Checkout Hardening)*

**Cambodia Print & Frame Pro** has strong functional breadth tailored to Cambodian print-and-frame shops (m² area pricing, frame estimator, mixed USD/KHR 100៛ rounding, Bakong KHQR, production stages, quotations, shifts, and bilingual support). At `1440×900` and `1920×1080`, the 3-pane POS layout looks organized at first glance.

However, under real commercial evaluation — especially at the priority business laptop resolution **`1366×768`** and on mobile/tablet — the product currently looks **semi-finished and inconsistent** rather than premium. Four P0 functional-UX bugs in the checkout flow, 7 horizontally overflowing data tables, `1,111` inline `style=""` declarations, `460` `!important` CSS rules, OS emoji placeholders in product cards, conflicting `"TDK POS"` branding on Login, missing A4 invoice previews, and WCAG 2.2 AA failures (`user-scalable=no`, 31 controls `< 44px`) prevent it from being sold as a premium SaaS/POS product today.

### 20-Category Professional Design Scorecard

| # | Category | Score (/10) | Key Verified Evidence |
| :-: | :--- | :---: | :--- |
| 1 | First impression | **7.0** | Clear 3-pane POS structure, but OS emoji cards, heavy scrollbars, and `"TDK POS"` login mismatch reduce polish |
| 2 | Premium visual quality | **6.5** | `39` linear-gradients, `26` unique radii in `layout.css`, `1,111` inline styles, generic emoji thumbnails |
| 3 | Branding | **5.5** | Conflicting brands: `"TDK POS"` (Login hero/footer) vs `"POS System"` pill vs `"PF"` monogram vs `"Cambodia Print & Frame Pro"` |
| 4 | Color palette | **7.0** | Solid Indigo/Slate/Emerald foundation undermined by `292` hardcoded `#hex` colors in JS templates and Dark Mode contrast issues |
| 5 | Typography | **7.0** | Good `Inter` + `Kantumruy Pro` pairing & `tabular-nums`, hurt by duplicate render-blocking `@import` and inconsistent casing |
| 6 | Khmer language design | **6.5** | Good Khmer font (`Kantumruy Pro`, `line-height: 1.6`), but bilingual text bleeds into EN mode & Login switch leaves inputs untranslated |
| 7 | Design consistency | **5.5** | Emojis mixed with SVGs, duplicate `"➕ + New ..."` CTA labels, `460` `!important` overrides, `94` native `alert/confirm/prompt` calls |
| 8 | Layout and spacing | **6.5** | Clean at `1440px+`, squeezed vertically at `1366×768` (`Settings` pushed below sidebar fold, cart squeezed, `4+1` orphan KPIs) |
| 9 | Navigation | **6.5** | Logical 5 groups, but SPA hash-vs-view desync after `#settings`, `#shift` modal masquerades as route, duplicate Logout button |
| 10 | Dashboard | **7.0** | Readable revenue summary & 7-day bars, but `4+1` orphan KPI card at `1366×768` and `"1 items"` grammar bug |
| 11 | POS checkout experience | **6.0** | Fast 4-click standard sale & accurate USD/KHR change, severely penalized by 4 P0 bugs (Estimator `+50%`, `%` discount, KHQR amount, closed shift) |
| 12 | Product management | **6.5** | Good Fixed/Area support, but `+360px` table overflow at `1366×768`, duplicate button icons, mixed KH/EN modal labels |
| 13 | Tables and forms | **5.5** | **7 of 12** tables overflow horizontally (`+182px` to `+594px`) clipping `Actions`; Estimator DOM re-render drops focus while typing |
| 14 | Login page | **6.0** | Clean split card, but `"TDK POS"` mismatch, exposed `"Architecture Flow"` dev button & `"superadmin"` hint, `535 KB` PNG hero |
| 15 | Invoice design | **5.5** | Missing A4 preview tab in ReceiptModal; 80mm modal (`831px`) exceeds `768px` viewport; `"$129.00$129.00"` collision; no `@page` rules |
| 16 | Mobile responsiveness | **5.5** | `360px` crushes header title to `"P"` and pushes products to `y~250px`; floating cart pill overlaps cards & `Esc Close Modal` |
| 17 | Dark mode | **6.0** | Main surfaces dark, but light-gray scrollbars on dark panels, low-contrast KHR/purple/maroon text, cart right-edge clip when sidebar collapses |
| 18 | Accessibility | **5.0** | `user-scalable=no` blocks zoom; `button { outline: none; }`; **31 POS controls `< 44×44px`**; `<div>` product cards; 1 `aria-label` in `index.html` |
| 19 | Micro-interactions | **6.5** | Smooth hovers, but double stacked welcome toasts occlude topbar, Estimator focus flicker, receipt-behind-checkout stall during Telegram check |
| 20 | Overall user experience | **6.5** | Rich domain fit for Cambodian print shops held back by checkout bugs, `1366×768` overflow, and design-system fragmentation |
| — | **TOTAL** | **124.0 / 200 → 62 / 100** | **Rating Band (`60–69`): Basic design — requires structured redesign/refinement before commercial sale** |

---

## 2. Detailed Issue Catalog (Prioritized P0 → P3)

### Priority 0 (P0) — Blocks Essential User Operations

#### `UX-001` — Print & Frame Estimator Double-Multiplies Area (+50% Overcharge)
- **Page / Component**: POS Register → Print & Frame Estimator → Cart → Invoice (`js/pos-bundle.js`)
- **Current Problem**: Estimating `1.5m × 1m` Outdoor Banner Vinyl + Aluminum Frame computes **$97.50**, but pushes `@ $97.5/m²` into the cart where `PricingEngine` multiplies by `1.5m²` again (`$146.25`). Cart lines display `$97.50 + $129.00 = $226.50`, while Grand Total & `INV-20261212-0001` charge **$275.25** (`+$48.75` overcharge).
- **Screenshot Evidence**: `step_29_shot_1_estimator_1366.png`, `step_48_shot_1_receipt_1366.png`
- **Why It Affects UX**: Destroys customer trust immediately when printed receipt line items do not sum to the subtotal.
- **Recommended Improvement**: Store custom estimator entries with explicit `pricing_type: 'FIXED'` (or separate `base_rate_usd` vs `frame_fee_usd`) so total is never multiplied by `area_sqm` twice; show a transparent breakdown (`Print $7.50 + Frame $90.00 = $97.50`) in both cart and receipt.
- **Exact Design Values**: Line subtext `12px` `#64748b`, breakdown pills `11px` `tabular-nums`.
- **Effort**: S (2–4 hours)

#### `UX-002` — POS Cart Discount `%` Toggle Deducts Flat Dollars Instead of Percentage
- **Page / Component**: POS Cart Footer (`#pos`, `js/pos-bundle.js`)
- **Current Problem**: Clicking `%` beside `Discount` leaves the `$` prefix active inside the numeric box and deducts `$10` (`$258 → $248`) instead of `10%` (`$25.80`).
- **Screenshot Evidence**: `final_step_72.png` (and checkout interaction log)
- **Why It Affects UX**: Causes cashier pricing errors and confusion during busy checkout queues.
- **Recommended Improvement**: Sync the input prefix (`$` ↔ `%`), recompute totals immediately on toggle, and show computed dollar equivalent right below (`-10% = -$25.80`).
- **Exact Design Values**: Segmented toggle height `32px`, active fill `#4338ca`, prefix width `28px`.
- **Effort**: S (1–2 hours)

#### `UX-003` — KHQR Scan Displays Partial Cash Entered Instead of Invoice Grand Total
- **Page / Component**: Payment Modal → KHQR Tab (`js/pos-bundle.js`)
- **Current Problem**: Entering `$50.00` on Cash and switching to `KHQR Scan` renders **`$50.00 (≈ 205,000៛)`** under the QR code instead of the `$248.00` Grand Total.
- **Screenshot Evidence**: `step_54_shot_1_payment_khqr_1366.png`
- **Why It Affects UX**: Customers scanning KHQR pay the wrong amount, creating immediate reconciliation shortages.
- **Recommended Improvement**: Default KHQR QR payload and displayed amount to full `Grand Total` (or explicit `Deposit / Remaining Balance` toggle clearly labeled `"Charging Partial Deposit: $50.00 of $248.00"`).
- **Exact Design Values**: QR amount badge `20px` Bold `#0f172a` + KHR `13px` `#475569`, `tabular-nums`.
- **Effort**: S (2 hours)

#### `UX-004` — Checkout Allowed While Cash Register Shift Is Closed
- **Page / Component**: POS Register & Payment Modal (`js/pos-bundle.js`)
- **Current Problem**: Cashiers can complete cash sales while the header still displays `💵 Open Shift` (no active shift), causing cash sales to miss shift reconciliation.
- **Why It Affects UX**: Breaks daily Z-report cash drawer accountability.
- **Recommended Improvement**: Display a clear, non-intrusive top banner (`"Register is closed — Open Shift to start taking cash payments"`) and prompt `Open Shift` modal (1-click float confirmation) before completing a Cash checkout.
- **Exact Design Values**: Inline banner height `40px`, background `#fffbeb`, border `1px solid #fcd34d`, text `#92400e`.
- **Effort**: S (2–3 hours)

#### `UX-005` — SPA Hash-vs-View Desync After `#settings` & `#shift` Modal Routing
- **Page / Component**: App Router & Sidebar (`js/pos-bundle.js`)
- **Current Problem**: Navigating or reloading `#pos` after visiting `#settings` kept Settings rendered in `<main>` while URL showed `#pos` and header showed `"POS Cashier Register"`. Clicking `#shift` opens a modal on top of whichever route was previously active.
- **Why It Affects UX**: Disorients staff and causes lost context when switching between POS and Settings.
- **Recommended Improvement**: Make `<main>` render strictly from a single source-of-truth `hashchange`/router dispatcher; treat `Open Shift` as a header/modal action rather than a fake route link (or give Cash Shift a full dedicated page view with shift history table).
- **Effort**: S (3 hours)

---

### Priority 1 (P1) — Major Usability or Design Problems

#### `UX-006` — 7 of 12 Data Tables Overflow Horizontally at `1366×768` Clipping `Actions`
- **Pages**: `#inventory` (`1477px > 883px`, `+594px`), `#invoices` (`1285px > 889px`, `+396px`), `#products` (`1243px > 883px`, `+360px`), `#settings` Users (`1074px > 837px`, `+237px`), `#debtors` (`1115px > 887px`, `+228px`), `#adjustments` (`1077px > 889px`, `+188px`), `#customers` (`1118px > 935px`, `+183px`).
- **Screenshot Evidence**: `step_58_shot_1_inventory_1366.png`, `step_58_shot_2_invoices_1366.png`, `step_58_shot_4_products_1366.png`, `step_60_shot_3_adjustments_1366.png`, `step_60_shot_4_settings_1366.png`
- **Why It Affects UX**: Cashiers and managers on standard `1366×768` laptops cannot see `Edit`, `Void`, `Settle Debt`, or `Status` columns without awkward horizontal scrolling.
- **Recommended Improvement**: Combine secondary fields into 2-line primary cells (e.g., Customer Name + Phone, Invoice # + Date), right-align compact `tabular-nums` currency columns, collapse low-priority metadata into a slide-over detail drawer, and pin a sticky right `Actions` column (`box-shadow: -8px 0 12px rgba(0,0,0,0.04)`).
- **Exact Design Values**: Row height `48px`–`52px`, cell padding `10px 12px`, header `11px` uppercase `letter-spacing: 0.04em` `#64748b`, sticky right column width `96px`–`120px`.
- **Relevant Files**: `css/components.css`, `css/pro-theme.css`, `js/pos-bundle.js`
- **Effort**: M (2 days)

#### `UX-007` — Missing A4 Invoice Preview & Broken 80mm Receipt Modal Layout
- **Page / Component**: Receipt Modal & Print Stylesheet (`js/pos-bundle.js:10227-10540`, `css/print.css`)
- **Current Problem**: Modal height (`831.4px`) overflows `768px` screen; title says `"Reprint Receipt"` on brand-new sales; Price and Total columns collide (`"$129.00$129.00"`); **no A4 Invoice preview tab** exists; `css/print.css` lacks `@page` rules for 80mm vs A4 and uses `body * { visibility: hidden; }` which risks extra blank print pages.
- **Screenshot Evidence**: `step_48_shot_1_receipt_1366.png`, `step_58_shot_3_invoice_detail_1366.png`
- **Recommended Improvement**: Add a segmented preview switcher (`80mm Thermal` | `A4 Formal Invoice` | `Workshop Ticket`) inside a `max-height: calc(100vh - 48px)` scrollable modal with sticky header/footer; fix column widths (`Item 50% / Qty 14% / Price 18% / Total 18%`); add explicit `@page { size: 80mm auto; margin: 4mm; }` and `@page a4 { size: A4; margin: 14mm; }` rules with clean signature block, KHQR box, and Khmer/English header.
- **Effort**: M (1–2 days)

#### `UX-008` — Brand Identity Conflict & Unfinished Login / Forgot Password UX
- **Page / Component**: Login Screen & Forgot Password Modal (`index.html:38-180`, `css/layout.css`, `js/pos-bundle.js`)
- **Current Problem**: Login hero/footer display `"TDK POS"` while the app is `"Cambodia Print & Frame Pro"`; Login language switch leaves inputs/labels in English; Forgot Password modal exposes an `"Architecture Flow"` developer button, leaks `"superadmin"` placeholder hint, and displays Khmer errors in English mode; `assets/login-hero-bg.png` is `535 KB` uncompressed PNG and bottom hero text hugs the left edge.
- **Screenshot Evidence**: `step_7_shot_1_login_1366.png`
- **Recommended Improvement**: Unify all copy and SVG monogram to **Cambodia Print & Frame Pro**; add `padding: 32px` to hero copy; compress hero visual to WebP (`< 90 KB`); translate 100% of Login/Recovery labels in KH and EN; remove `"Architecture Flow"` and `"superadmin"` hints.
- **Effort**: S (0.5–1 day)

#### `UX-009` — POS Cart Vertical Squeeze & Sidebar `Settings` Hidden at `1366×768`
- **Page / Component**: POS Register & Sidebar (`css/layout.css`, `css/pos.css`, `css/pro-theme.css`)
- **Current Problem**: At `1366×768`, selecting a member renders a dropdown + two separate `Customer Name` / `Phone` inputs + a tall yellow VIP banner (`~210px`), squeezing cart items behind the `235px` footer. Simultaneously, the `SYSTEM → Settings` sidebar item is pushed below `Log Out / Lock`.
- **Screenshot Evidence**: `final_step_72.png`
- **Recommended Improvement**: Replace the redundant dropdown + 2 text inputs with a single **compact Customer Pill** (`52px` tall) with inline `Change / Walk-in` + collapsible `+ New Customer` popover, and integrate Loyalty Points into a compact `34px` strip inside the Customer Pill (saving `~130px` of vertical height for cart items!). Tighten sidebar item height to `34px` (`gap: 2px`) so all 14 items fit comfortably inside `768px`.
- **Effort**: M (1 day)

#### `UX-010` — Responsive Breakpoint Failures (`1024px`, `768px`, `390px`, `360px`)
- **Pages**: POS Register & Dashboard (`css/layout.css`, `css/pos.css`, `css/pro-theme.css`)
- **Current Problem**:
  - `360×800`: Header title crushes to single letter **`"P"`** touching the Shift icon; Search/Scan/Estimator stack into **3 full-width rows** pushing products down to `y~250px`.
  - `390×844`: Header title crushes to `"PO..."`.
  - `1024×768`: Sidebar stays open truncating labels (`"Cambodia Prin..."`, `"Dashboar..."`); floating cart pill (`"1 items"`) covers `"Esc Close Modal"`.
  - `768`/`430`/`390`/`360`: Floating cart pill overlaps the bottom-right product card; Dashboard table clips on `430`/`390`/`360`.
- **Screenshot Evidence**: `step_70_shot_1_tablet_1024.png`, `step_72_shot_1_tablet_768.png`, `step_72_shot_2_mobile_390.png`, `step_72_shot_3_mobile_360.png`
- **Recommended Improvement**: Collapse sidebar to an icon-rail (`64px`) or drawer at `<= 1024px`; hide non-essential header pills behind a compact overflow menu on `< 640px` so the view title keeps `min-width: 110px`; add `padding-bottom: 84px` on mobile/tablet product grids so the floating Cart FAB never obscures cards; fix singular/plural `"1 item" / "2 items"`.
- **Effort**: M (1.5 days)

#### `UX-011` — WCAG 2.2 AA Accessibility Violations
- **Pages**: Global (`index.html:5`, `css/main.css:154`, `js/pos-bundle.js`)
- **Current Problem**:
  - `index.html:5` uses `maximum-scale=1.0, user-scalable=no` (fails WCAG 2.2 SC 1.4.4 Resize Text).
  - `css/main.css:154` sets `button { outline: none; }` globally (fails SC 2.4.7 Focus Visible on non-`.btn` controls).
  - **31 interactive controls on POS** are smaller than `44×44px` (shortcut pills `27px`, eye button `30px`, category pills `33px`, header pills `34px`).
  - Product cards use clickable `<div>` elements instead of semantic `<button>` elements.
  - Estimator modal re-renders its entire DOM on input change, dropping keyboard focus mid-typing.
- **Recommended Improvement**: Change viewport to `width=device-width, initial-scale=1.0`; apply a universal `:focus-visible { outline: 2px solid var(--border-focus); outline-offset: 2px; }`; increase touch targets to `>= 40px` desktop / `>= 44px` coarse pointer; update only price text nodes in Estimator instead of replacing `innerHTML`.
- **Effort**: M (1–2 days)

---

### Priority 2 (P2) — Important Visual & Design-System Improvements

#### `UX-012` — Emoji Iconography & Generic Product Card Placeholders ("AI Template" Look)
- **Pages**: Global Sidebar, Buttons, Product Cards (`js/pos-bundle.js`, `css/pos.css`)
- **Current Problem**: OS emojis (`🪧`, `🏷️`, `🖼️`, `💵`, `🛠️`, `➕`) inside giant pale-blue product thumbnail boxes look dated and render inconsistently across Windows/macOS/Android. Plus duplicate `"➕ + New Material"`, `"➕ + Add New Product"`, `"➕ + New Category"` buttons.
- **Screenshot Evidence**: `final_step_72.png`, `step_58_shot_1_inventory_1366.png`
- **Recommended Improvement**: Replace all UI emojis with a single cohesive **1.75px-stroke SVG icon set** (Lucide Icons, `16px` / `18px` / `20px`); shrink text-only product cards into sleek **compact typographic SKU tiles** (like Square POS / Lightspeed) when no photo is uploaded, displaying a clean color-coded category accent bar + SKU/dimensions instead of empty placeholder boxes.
- **Effort**: M (2 days)

#### `UX-013` — Dark Mode Contrast, Scrollbar Tracks & Collapsed-Sidebar Cart Clipping
- **Pages**: Dark Mode across POS, Payment, Dashboard, Invoices, Settings (`css/pro-theme.css`, `css/pos.css`, `js/pos-bundle.js`)
- **Screenshot Evidence**: `step_66_shot_1_dark_pos_1366.png` through `step_66_shot_7_dark_settings_1366.png`
- **Current Problem**: Bright light-gray scrollbar tracks on `#0f172a` panels; right-edge cart clipping at `1366×768` when sidebar collapses; low-contrast purple `SUPER ADMIN` text, dim KHR labels (`#64748b` on `#111827`), red text on dark maroon Danger Zone, and red border on inactive `Unpaid` button.
- **Recommended Improvement**: Set `color-scheme: dark` + custom dark scrollbar tokens (`--scrollbar-thumb: #334155`); lift dark muted text from `#64748b` to `#94a3b8` (`>= 5.8:1` contrast); remove `292` hardcoded `#hex` colors from JS templates in favor of CSS semantic variables; fix cart flex width calculation when sidebar is collapsed.
- **Effort**: M (1 day)

#### `UX-014` — Orphan KPI Cards, Bilingual Copy Bleed & Formatting Polish
- **Pages**: Dashboard, Reports, Customers, Production, Quotations, Settings (`js/pos-bundle.js`)
- **Current Problem**: Dashboard & Reports wrap 5 KPI cards into `4 + 1` orphan layouts at `1366×768`; Settings wraps 9 tabs into `4 + 4 + 1` orphan `"Backup & Danger Zone"`; Customers table omits `$` currency symbol on Total Spending (`1015.50`); mixed KH+EN headings appear in EN mode (`Reports`, `Expenses`, `Products`, `Quotations`); raw enums (`AREA_BASED`, `PICKED_UP`) show in UI.
- **Recommended Improvement**: Use balanced `repeat(5, minmax(0, 1fr))` on `>= 1280px` (or group 4 primary KPIs + inline alert badge); group Settings into a clean left vertical sub-navigation (like Stripe/Linear Settings); format every currency value through one shared `i18n.formatUSD()` helper; strictly separate KH and EN translation keys.
- **Effort**: M (1.5 days)

#### `UX-015` — CSS Specificity Debt, Duplicate Font Load & Monolithic `1.04 MB` Bundle
- **Files**: `css/main.css:6`, `css/layout.css`, `css/pro-theme.css`, `js/pos-bundle.js`, `assets/login-hero-bg.png`
- **Observed Metrics**:
  - `js/pos-bundle.js`: **`1,037.8 KB`** unminified (`1,111` inline styles, `94` native `alert/confirm/prompt` dialogs)
  - CSS: **`146.7 KB`** across 6 files with **`460` `!important`** overrides, **`39` gradients**, and **12+ fragmented media queries**
  - Duplicate render-blocking `@import` for Google Fonts in `css/main.css:6` (already loaded in `index.html:16`)
  - `assets/login-hero-bg.png` = **`535 KB`**; `assets/login-pos-bg.jpg` = `0 KB` dead asset
  - Observed timings: Login → `#pos` = `627ms`; Live product search (83 → 68 items) = `574ms`; Checkout confirm stalls briefly while firing Telegram check.
- **Recommended Improvement**: Remove duplicate `@import` in `css/main.css:6`; self-host subsetted WOFF2 fonts; consolidate CSS into 3 layered files (`tokens.css`, `components.css`, `screens.css`) with zero `!important` hacks; debounce product search (`120ms`) and diff-patch DOM instead of re-rendering all 83 cards; fire Telegram notifications asynchronously *after* closing checkout modal; minify bundle for production.
- **Effort**: L (3–4 days)

---

### Priority 3 (P3) — Optional Premium Polish
- **`UX-016` — Toast Stacking & Loading Skeletons**: Deduplicate welcome toasts on login (`toastCount` reached 2 during audit), position toasts bottom-left/bottom-center so they never cover topbar controls, and add subtle shimmer skeletons for chart/table refresh.
- **`UX-017` — Category Strip UX**: Replace permanent horizontal scrollbar below POS category pills with subtle left/right chevron scroll buttons + edge fade masks.
- **`UX-018` — Subtle Micro-Interactions**: Add tactile `120ms` cart-item add pulse, optimistic checkout success checkmark animation, and `@media (prefers-reduced-motion: reduce)` across all animations.

---

## 3. Clear Answers to the 12 Final Questions

1. **Does my website look professional?**
   - **Moderately (6.5/10).** It looks like a capable internal business tool built quickly by a developer, especially at `1440×900+`, but table clipping at `1366×768`, mixed emojis, and `"TDK POS"` branding stop it from looking like polished commercial software.
2. **Does it look premium?**
   - **No.** Premium POS products (Square POS, Shopify POS, Stripe, Linear) rely on razor-sharp 1px borders, neutral surfaces, custom SVG icons, zero overflowing tables, crisp typography, and effortless density. Right now, `39` gradients, giant emoji card boxes, visible scrollbars, and `1,111` inline styles hold it back.
3. **Does it look like a generic AI-generated website?**
   - **Partially.** The Indigo-purple gradient badges, full-color OS emojis on every heading/button (`💵`, `🛠️`, `➕`), `"✨"`-style visual density, and inconsistent bilingual parentheticals (`"Address (KH) (អាសយដ្ឋានខ្មែរ)"`) are classic AI-assisted prototype fingerprints.
4. **What makes my website look less professional?**
   - (a) `"TDK POS"` branding conflict on Login; (b) 7 overflowing tables clipping `Actions` at `1366×768`; (c) OS emojis instead of real product photos or clean SKU tiles + SVG icons; (d) duplicate `"➕ + New ..."` button labels & `"1 items"` grammar; (e) permanent heavy horizontal scrollbar under category pills; (f) missing A4 invoice preview and colliding receipt columns; (g) P0 checkout math/KHQR bugs.
5. **Which pages need redesign?**
   - **High Priority**: Login & Forgot Password, Receipt/A4 Invoice Modal, Inventory/Products/Invoices/Customers/Debtors tables (compact + sticky Actions), Settings (vertical sub-nav instead of 9 wrapping pills), and Mobile/Tablet POS header & floating cart bar.
   - **Targeted Polish**: POS Cart Panel (compact customer/loyalty strip), Estimator Modal (incremental DOM updates + clean breakdown), Dashboard & Reports (eliminate `4+1` orphan KPIs).
6. **Which components should remain unchanged?**
   - The core **3-pane Desktop POS architecture** (dark slate sidebar + catalog grid + right cart), the **Inter + Kantumruy Pro** font choice, the **mixed USD + KHR 100៛ rounding** payment concept, the **dark slate sidebar + neutral light canvas** contrast pairing, and the **5-group sidebar information architecture**.
7. **What are the top 10 improvements?**
   1. Fix the 4 P0 checkout bugs (Estimator `+50%` overcharge, `%` discount toggle, KHQR partial amount, closed-shift guard) + SPA hash desync.
   2. Eliminate horizontal table overflow on all 7 tables at `1366×768` with 2-line cells + sticky right `Actions`.
   3. Replace all OS emojis with a single 1.75px Lucide SVG icon set and convert no-photo product cards into sleek compact SKU tiles.
   4. Build a dedicated **A4 Formal Invoice + 80mm Thermal + Workshop Ticket** tabbed modal and proper `@page` print stylesheet.
   5. Compact the POS Cart Customer + Loyalty section (`-130px` height) so 3–4 items remain visible at `1366×768`.
   6. Unify Login branding (`Cambodia Print & Frame Pro`), remove `"Architecture Flow"` & `"superadmin"` hint, and complete 100% KH/EN localization.
   7. Fix `360px`/`390px`/`768px`/`1024px` header crushing and floating Cart FAB overlap.
   8. Fix WCAG 2.2 AA blockers (`user-scalable=no`, global `:focus-visible`, `>= 44px` touch targets, semantic `<button>` cards).
   9. Overhaul Dark Mode scrollbars, muted text contrast, and remove `292` hardcoded `#hex` colors from JS templates.
   10. Remove duplicate `@import` font load, compress `login-hero-bg.png` to WebP, and replace remaining `94` native `alert/confirm/prompt` dialogs with `UIModal`.
8. **What should I remove?**
   - `"TDK POS"` strings, `"Architecture Flow"` dev button, duplicate `"➕ +"` icons, duplicate Header Logout icon (keep Logout inside User Profile menu + Sidebar), permanent horizontal scrollbar under category pills, `css/main.css:6` duplicate `@import`, dead `0 KB` `assets/login-pos-bg.jpg`, `39` decorative gradients, `460` `!important` overrides, and `94` native `alert/confirm/prompt` calls.
9. **What should I add?**
   - A4 Formal Invoice preview & print template with signature + KHQR block, single Lucide SVG icon system, vertical left sub-nav for Settings, table search/sort/pagination + sticky `Actions`, Shift-closed inline guard banner, and proper loading skeletons.
10. **Is it ready to sell to real businesses?**
    - **Not yet.** Fixing the P0 checkout math/KHQR bugs and the `1366×768` table clipping + A4 invoice preview is mandatory before selling to paying Cambodian print shops.
11. **What is required to reach a 95/100 design score?**
    - Execute Phases 0–3 of `UI_IMPROVEMENT_ROADMAP.md`: zero functional UX bugs, unified design tokens (`PREMIUM_DESIGN_SYSTEM.md`) with zero inline styles/emojis, flawless `1366×768` + `360px` responsiveness, print-shop-grade A4/80mm invoices, intentional Dark Mode, WCAG 2.2 AA compliance, and `< 250 KB` gzipped fast-rendering UI.
12. **Should I improve the current design or redesign it?**
    - **Targeted Evolutionary Overhaul (NOT a full rewrite).** Keep the proven 3-pane POS layout, domain workflows, and bilingual data model, while systematically replacing the fragmented CSS (`460` `!important`s), OS emojis, overflowing tables, and broken checkout micro-flows using `PREMIUM_DESIGN_SYSTEM.md`.
