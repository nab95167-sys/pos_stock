# Commercial POS UI Component & Quality Assurance Checklist

**Product**: Cambodia Print & Frame Pro — POS & ERP System  
**Usage**: Standard design & engineering gate for every new screen, modal, or component before release.  
**Current Audit Legend**: `✅ Pass` | `🟡 Needs Improvement` | `❌ Failing (Verified in Audit)`

---

## 1. Visual Identity & Design Tokens
- ❌ Single unified brand identity (`Cambodia Print & Frame Pro`) across Login, Header, Sidebar, Receipt, and Footer *(currently shows `"TDK POS"` on Login)*
- ❌ Single cohesive SVG icon family (Lucide `1.75px` stroke, `16/18/20px`) with zero OS emojis in UI chrome
- ❌ Zero inline `style="..."` or hardcoded `#hex` colors in JS views *(currently `1,111` inline styles, `292` hex colors)*
- ❌ CSS specificity hygiene (`< 5` `!important` utility overrides; currently `460`)
- ❌ Maximum 5 standardized `border-radius` tokens (`4, 6, 10, 14, 9999px`; currently `26` in `layout.css`)
- ❌ Flat `1px` borders & restrained elevation (remove decorative `linear-gradient` clutter; currently `39`)

## 2. Typography & Bilingual Khmer Parity
- ✅ `Inter` + `Kantumruy Pro` paired cleanly with `tabular-nums` on financial figures
- ❌ Single font loading source (remove duplicate render-blocking `@import` in `css/main.css:6` & self-host WOFF2)
- ❌ 100% pure Khmer or 100% pure English per mode (zero KH/EN bleed on Login, Reports, Expenses, Products, Forgot Password, Quotations)
- ❌ Explicit currency symbols (`$` / `៛`) on every monetary cell *(missing `$` in Customers Total Spending)*
- ❌ Correct singular/plural copy (`"1 item"` vs `"2 items"`) and zero raw internal enums (`AREA_BASED`, `PICKED_UP`)

## 3. Buttons, Inputs & Modals
- ❌ Consistent single-icon button labels (remove duplicate `"➕ + New Material"` / `"➕ + Add New Product"` / `"➕ + New Category"`)
- ❌ Consistent modal button alignment (`Cancel` secondary left, primary/destructive action right) and zero native `alert/confirm/prompt` dialogs *(currently `94` remain)*
- ❌ Modal height strictly bounded (`max-height: calc(100vh - 48px)`) with sticky header/footer and internal scroll *(ReceiptModal currently `831px > 768px`)*
- ❌ Form inputs preserve focus without full-DOM modal re-renders *(Estimator currently drops focus on input change)*
- 🟡 Required field indicators (`*`), inline validation messages, and unsaved-changes warnings

## 4. POS Checkout Workflow (Highest Priority)
- ✅ Standard sale completes in `<= 4` clicks
- ❌ Custom Estimator pricing matches cart subtotal and printed invoice exactly *(P0 `+50%` overcharge bug)*
- ❌ Discount `%` / `$` toggle updates prefix and calculates accurately *(P0 `%` toggle bug)*
- ❌ KHQR QR payload & displayed amount match Grand Total (or explicitly labeled Partial Deposit) *(P0 bug)*
- ❌ Cash checkout blocked/guided when Cash Register Shift is closed *(P0 bug)*
- ❌ Cart displays `>= 3` line items cleanly at `1366×768` without footer overlap
- ❌ Single toast notification on login positioned clear of topbar controls

## 5. Data Tables & Navigation
- ❌ Zero horizontal clipping of `Actions` column across all 12 tables at `1366×768` *(currently 7 of 12 overflow)*
- ✅ Right-aligned `tabular-nums` financial columns in primary reports
- ❌ Sorting, pagination, and mobile stacked-card fallback on wide tables
- ❌ Single-source-of-truth SPA router (URL hash, `<main>` view, and header `<h1>` always synchronized)
- ❌ All 14 sidebar items fit cleanly above the fold at `768px` viewport height (or clean scrollable nav with visible scroll cue)

## 6. Invoices & Print Layouts
- ❌ Tabbed print preview supporting **80mm Thermal**, **A4 Formal Invoice**, and **Workshop Ticket**
- ❌ Receipt header displays `"Sale Receipt"` on new checkout (not `"Reprint Receipt"`) and cleanly separates `Price` & `Total` columns
- ❌ Explicit `@page` rules in `css/print.css` for 80mm thermal and A4 paper sizes with `print-color-adjust: exact`

## 7. Responsive, Dark Mode, Accessibility & Performance
- ❌ All 9 resolutions (`1920×1080` down to `360×800`) free of crushed single-letter titles (`"P"`), 3-row mobile toolbars, and floating Cart FAB card overlaps
- ❌ Dark Mode uses dark scrollbars (`color-scheme: dark`), `>= 4.5:1` muted text contrast (`#94a3b8`), and zero collapsed-sidebar cart clipping
- ❌ WCAG 2.2 AA compliance: remove `user-scalable=no`, restore global `:focus-visible`, ensure `>= 40px` desktop / `>= 44px` coarse-pointer touch targets, use `<button>` for interactive product cards
- ❌ Production performance: minified JS `< 250 KB` gzipped, WebP hero `< 90 KB`, debounced product search (`< 100ms`), non-blocking Telegram alert dispatch
