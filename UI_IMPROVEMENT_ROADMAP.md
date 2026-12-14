# UI/UX Improvement Roadmap (Score 62/100 → 95/100)

**Product**: Cambodia Print & Frame Pro — POS & ERP System  
**Strategy**: Targeted Evolutionary Overhaul preserving the 3-pane POS workflow, bilingual KH/EN data model, and USD/KHR logic while systematically resolving P0 checkout defects, table overflow, visual fragmentation, and accessibility gaps.

---

## Phase 0 — P0 Checkout & Navigation Blockers (Days 1–3 · Target Score: 72/100)

| Task | Issue ID | Target Files | Success Metric |
| :--- | :---: | :--- | :--- |
| Fix Print & Frame Estimator double-area multiplication (`+50%` overcharge) and show transparent Print + Frame breakdown | `UX-001` | `js/pos-bundle.js` | Receipt line sum === Invoice Subtotal === Grand Total (0¢ diff) |
| Fix POS Cart `%` discount toggle to swap `$` → `%` prefix and deduct percentage | `UX-002` | `js/pos-bundle.js` | `10%` on `$258.00` deducts `$25.80` (`$232.20` total) |
| Default Payment Modal `KHQR Scan` amount to full Grand Total (with explicit Partial Deposit label if partial) | `UX-003` | `js/pos-bundle.js` | Switching from `$50` Cash to KHQR shows full `$248.00` QR |
| Block Cash checkout while Shift is closed (inline Open Shift prompt) | `UX-004` | `js/pos-bundle.js` | Zero unattributed cash sales on closed registers |
| Fix SPA hash-vs-view desync after `#settings` & convert `#shift` into a real route or header action | `UX-005` | `js/pos-bundle.js` | URL hash, `<main>` view, and topbar `<h1>` always match |
| Fix Estimator input full-DOM re-render so Width/Height fields retain focus while typing | `UX-011` | `js/pos-bundle.js` | Continuous keyboard typing works with zero focus drop |

---

## Phase 1 — `1366×768` Tables, Compact Cart & Responsive Overhaul (Weeks 1–2 · Target Score: 82/100)

| Task | Issue ID | Target Files | Success Metric |
| :--- | :---: | :--- | :--- |
| Redesign all 7 overflowing tables (`#inventory`, `#invoices`, `#products`, `#customers`, `#debtors`, `#adjustments`, `#settings` Users) using 2-line primary cells + sticky right `Actions` | `UX-006` | `css/components.css`, `js/pos-bundle.js` | `0px` horizontal clipping of `Actions` across all 12 tables at `1366×768` |
| Compact POS Cart Customer + VIP Loyalty into a single `52px` customer pill + `34px` loyalty strip; tighten sidebar items (`34px`) so `Settings` fits above fold at `768px` height | `UX-009` | `css/pos.css`, `css/layout.css`, `js/pos-bundle.js` | 3+ cart items visible without scrolling at `1366×768`; all sidebar links visible |
| Implement unified 5-breakpoint responsive system (`1440 / 1200 / 900 / 640`), fix `360px` header title (`min-width: 110px`), add `84px` bottom padding so Cart FAB never overlaps cards, fix `"1 item"` plural | `UX-010` | `css/tokens.css`, `css/layout.css`, `css/pos.css` | Clean layout across all 9 tested resolutions (`1920×1080` to `360×800`) |
| Build tabbed **80mm Thermal + A4 Formal Invoice + Workshop Ticket** Receipt Modal (`max-height: calc(100vh - 48px)`) and add `@page` print CSS rules | `UX-007` | `css/print.css`, `js/pos-bundle.js` | A4 preview & 80mm receipt fit cleanly in `768px` viewport with zero column collisions |
| Unify Login branding (`Cambodia Print & Frame Pro`), remove `"TDK POS"`, `"Architecture Flow"`, `"superadmin"` hint, compress hero image to WebP (`< 90 KB`), finish 100% KH/EN login copy | `UX-008` | `index.html`, `css/layout.css`, `assets/` | Consistent brand identity & 100% bilingual parity |

---

## Phase 2 — Premium Design System, SVG Icons, Dark Mode & WCAG 2.2 AA (Weeks 3–4 · Target Score: 90/100)

| Task | Issue ID | Target Files | Success Metric |
| :--- | :---: | :--- | :--- |
| Replace OS emojis across sidebar, headings, buttons, and product cards with **Lucide 1.75px SVG icons**; convert no-photo product cards into compact color-accent SKU tiles; remove duplicate `"➕ +"` labels | `UX-012` | `js/pos-bundle.js`, `css/pos.css` | Zero OS emojis in UI chrome; cohesive Square/Shopify visual language |
| Adopt `css/tokens.css` (`PREMIUM_DESIGN_SYSTEM.md`), eliminate `460` `!important` overrides, strip `39` unnecessary gradients, remove `292` hardcoded `#hex` colors and `1,111` inline styles | `UX-013`, `UX-015` | `css/*.css`, `js/pos-bundle.js` | Single source of truth for Light & Dark themes; `< 5` `!important` utilities |
| Fix Dark Mode scrollbars (`color-scheme: dark`), lift muted text to `#94a3b8` (`>= 5.8:1`), fix collapsed-sidebar cart clipping and Danger Zone contrast | `UX-013` | `css/tokens.css`, `css/pos.css` | All Dark Mode text passes WCAG AA (`>= 4.5:1`) |
| Resolve WCAG 2.2 AA blockers: remove `user-scalable=no`, restore global `:focus-visible`, raise touch targets to `>= 40px` desktop / `44px` touch, convert product cards to `<button>` | `UX-011` | `index.html`, `css/main.css`, `js/pos-bundle.js` | Full keyboard checkout without mouse; pinch-to-zoom enabled |
| Replace remaining `94` native `alert/confirm/prompt` dialogs with `UIModal`; convert Settings 9-tab wrap into vertical left sub-nav; fix Dashboard/Reports `4+1` orphan KPI grids & Customers `$` signs | `UX-014` | `js/pos-bundle.js`, `css/components.css` | Zero native browser alerts; zero orphan KPI cards; strict KH/EN separation |

---

## Phase 3 — Performance & Micro-Interaction Excellence (Week 5 · Target Score: 95/100)

| Task | Issue ID | Target Files | Success Metric |
| :--- | :---: | :--- | :--- |
| Remove duplicate Google Fonts `@import` (`css/main.css:6`), self-host subsetted WOFF2 fonts (`Inter` + `Kantumruy Pro`), remove dead `login-pos-bg.jpg`, minify/code-split `1.04 MB` JS bundle | `UX-015` | `index.html`, `css/main.css`, build pipeline | Gzipped initial bundle `< 250 KB`; zero render-blocking `@import` |
| Debounce POS product search (`120ms`) with incremental DOM updates; decouple Telegram alert dispatch from checkout modal transition | `UX-015`, `UX-016` | `js/pos-bundle.js` | Search latency `< 100ms`; instant Receipt display after Confirm (`< 150ms`) |
| Deduplicate login toast, move toasts bottom-center, add category chevron fade masks (removing heavy scrollbar), add `prefers-reduced-motion` support & skeleton loaders | `UX-016`, `UX-017`, `UX-018` | `css/components.css`, `js/pos-bundle.js` | Zero topbar occlusion; silky 60fps transitions |
