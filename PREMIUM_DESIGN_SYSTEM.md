# Premium Enterprise POS Design System Specification

**Design Direction**: **Khmer Precision Studio**  
**Inspired By**: Shopify POS (touch speed), Square POS (clean SKU clarity), Stripe Dashboard (financial typography & table restraint), Linear (1px surfaces & dark-mode discipline), Apple HIG & Material Design 3.  
**Core Aesthetic Principles**: Zero decorative gradients, crisp `1px` borders over heavy drop shadows, tabular financial typography, equal design parity for Khmer & English, and effortless operation during 10-hour cashier shifts.

---

## 1. Color Palette (Light & Dark Mode — WCAG AA Verified)

### Brand & Accent Tokens
| Token | Light HEX | Dark HEX | Usage |
| :--- | :---: | :---: | :--- |
| `--brand-primary` | `#1D4ED8` | `#3B82F6` | Primary CTA, active nav indicator, focus rings |
| `--brand-primary-hover` | `#1E40AF` | `#60A5FA` | Primary hover state |
| `--brand-primary-subtle` | `#EFF6FF` | `#172554` | Selected card tint, active tab background |
| `--brand-accent` | `#0F766E` | `#14B8A6` | Print/Area Estimator action, `m²` pricing badge |
| `--brand-accent-subtle` | `#F0FDFA` | `#134E4A` | Estimator highlight tint |

### Neutral Surfaces & Text
| Token | Light HEX | Dark HEX | Contrast (vs Surface) | Usage |
| :--- | :---: | :---: | :---: | :--- |
| `--bg-canvas` | `#F8FAFC` | `#0B1120` | — | App page canvas |
| `--bg-surface` | `#FFFFFF` | `#111827` | — | Cards, tables, cart panel, modals |
| `--bg-surface-subtle` | `#F1F5F9` | `#1E293B` | — | Table headers, secondary buttons, input fill |
| `--bg-sidebar` | `#0F172A` | `#090E1A` | — | Left navigation rail |
| `--text-primary` | `#0F172A` | `#F8FAFC` | `17.4:1` / `16.2:1` | Headings, prices, table values |
| `--text-secondary` | `#475569` | `#CBD5E1` | `7.5:1` / `11.1:1` | Labels, secondary descriptions |
| `--text-muted` | `#64748B` | `#94A3B8` | `4.7:1` / `5.9:1` | Metadata, KHR secondary prices, timestamps |
| `--border-default` | `#E2E8F0` | `#263248` | — | `1px` card, input, and table borders |
| `--border-strong` | `#CBD5E1` | `#3B4A68` | — | Hover borders, active inputs |

### Semantic Status Tokens
| Role | Light Text | Light BG | Light Border | Dark Text | Dark BG | Dark Border |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Success (Paid / In Stock)** | `#047857` | `#ECFDF5` | `#A7F3D0` | `#34D399` | `#064E3B` | `#065F46` |
| **Warning (Partial / Low Stock)** | `#B45309` | `#FFFBEB` | `#FDE68A` | `#FBBF24` | `#451A03` | `#78350F` |
| **Danger (Void / Debt / Error)** | `#B91C1C` | `#FEF2F2` | `#FECACA` | `#F87171` | `#450A0A` | `#7F1D1D` |
| **Info (Pending / Synced)** | `#0369A1` | `#F0F9FF` | `#BAE6FD` | `#38BDF8` | `#082F49` | `#0C4A6E` |

---

## 2. Typography & Bilingual Khmer Pairing

### Recommended Font Pairing
- **English / Latin / Numerals**: **`Inter`** (weights `400, 500, 600, 700`) — crisp tabular numerals (`font-variant-numeric: tabular-nums`) so USD/KHR columns align vertically to the pixel.
- **Khmer**: **`Kantumruy Pro`** (weights `400, 500, 600, 700`) — modern geometric Khmer typeface designed specifically for UI density without subscript (`ជើង`) clipping.
- **Rule**: Self-host subsetted `.woff2` files in `assets/fonts/` and remove the duplicate `@import` in `css/main.css:6`. Always apply `line-height: 1.55–1.65` and `padding-top/bottom >= 2px` on Khmer headings and badges so vowel diacritics (`ិ ី ឹ ឺ ុ ូ`) never clip.

### Type Scale
| Role | Size | Weight | Line Height (EN / KH) | Usage |
| :--- | :---: | :---: | :---: | :--- |
| `display-kpi` | `26px` | `700` | `1.2 / 1.3` | Dashboard KPI primary figures (`tabular-nums`) |
| `grand-total` | `24px` | `700` | `1.2 / 1.3` | POS Cart Grand Total USD |
| `heading-page` | `18px` | `700` | `1.3 / 1.5` | Topbar page title (`<h1>`) |
| `heading-section` | `15px` | `600` | `1.4 / 1.55` | Card & modal headers |
| `body-default` | `14px` | `400/500` | `1.5 / 1.65` | Form inputs, product titles, table primary cell |
| `body-compact` | `13px` | `400/500` | `1.45 / 1.6` | Table secondary rows, cart line items, sidebar nav |
| `label-meta` | `12px` | `500/600` | `1.4 / 1.55` | Form labels, KHR secondary price, status pills |
| `caption-micro` | `11px` | `600` | `1.3 / 1.45` | Table column headers (`letter-spacing: 0.04em`), shortcut keys |

### Dual Currency Presentation Rule
- **Primary (USD)**: Bold `tabular-nums`, explicit `$` prefix (`$129.00`).
- **Secondary (KHR)**: Muted `12px` `tabular-nums`, explicit `៛` suffix (`528,900៛` — omit `≈` inside tight tables to save width). Never display bare numbers without a currency symbol.

---

## 3. Spacing, Radius, Shadow & Sizing Scales

- **4px Base Spacing Scale**: `4px (--sp-1)`, `8px (--sp-2)`, `12px (--sp-3)`, `16px (--sp-4)`, `20px (--sp-5)`, `24px (--sp-6)`, `32px (--sp-8)`.
- **5-Step Border Radius Scale** *(replaces 26 ad-hoc values)*:
  - `--radius-xs: 4px` (keyboard badges, inline tags)
  - `--radius-sm: 6px` (buttons, inputs, dropdowns)
  - `--radius-md: 10px` (cards, tables, cart items)
  - `--radius-lg: 14px` (modals, drawers)
  - `--radius-full: 9999px` (status pills, avatars)
- **Restrained Shadow System** *(borders first, soft elevation only on overlays)*:
  - `--shadow-card: 0 1px 2px rgba(15, 23, 42, 0.05)`
  - `--shadow-dropdown: 0 6px 16px -4px rgba(15, 23, 42, 0.12)`
  - `--shadow-modal: 0 20px 40px -12px rgba(15, 23, 42, 0.22)`
- **Component Heights & Touch Targets**:
  - Top Header: `56px` Desktop / `52px` Mobile
  - Buttons: `sm = 32px` (inline table actions), `md = 40px` (standard desktop), `lg = 46px` (POS primary Checkout CTA & coarse-pointer touchscreens)
  - Inputs / Selects: `40px` desktop / `44px` touch (`@media (pointer: coarse)`)
  - Icon Sizes: `16px` (inline button/badge), `18px` (sidebar nav), `20px` (header controls) — **Lucide Icons** `stroke-width: 1.75` exclusively (zero OS emojis in UI chrome).

---

## 4. Unified 5-Breakpoint Responsive System

*(Replaces the current 12+ conflicting media queries across 4 CSS files)*

| Breakpoint | Range | Sidebar | POS Cart | Product Grid |
| :--- | :--- | :--- | :--- | :--- |
| `xl` (Desktop) | `>= 1440px` | Expanded `240px` | Docked `380px` | 4 columns |
| `lg` (Business Laptop) | `1200px – 1439px` | Expanded `224px` | Docked `348px` | 3 columns |
| `md` (Landscape Tablet) | `900px – 1199px` | Icon Rail `64px` | Slide-over Drawer (`380px`) + Bottom Bar | 3 columns |
| `sm` (Portrait Tablet) | `640px – 899px` | Off-canvas Drawer | Slide-over Drawer + Bottom Bar | 3 columns |
| `xs` (Mobile) | `< 640px` | Off-canvas Drawer | Full-screen Sheet + Sticky Bottom Checkout Bar | 2 columns |

---

## 5. Production CSS Design Tokens (`css/tokens.css`)

```css
:root {
  color-scheme: light;
  --brand-primary: #1d4ed8;
  --brand-primary-hover: #1e40af;
  --brand-primary-subtle: #eff6ff;
  --brand-accent: #0f766e;
  --brand-accent-subtle: #f0fdfa;

  --bg-canvas: #f8fafc;
  --bg-surface: #ffffff;
  --bg-surface-subtle: #f1f5f9;
  --bg-sidebar: #0f172a;

  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #64748b;
  --text-inverse: #ffffff;

  --border-default: #e2e8f0;
  --border-strong: #cbd5e1;
  --border-focus: #1d4ed8;

  --status-success: #047857; --status-success-bg: #ecfdf5; --status-success-border: #a7f3d0;
  --status-warning: #b45309; --status-warning-bg: #fffbeb; --status-warning-border: #fde68a;
  --status-danger: #b91c1c;  --status-danger-bg: #fef2f2;  --status-danger-border: #fecaca;
  --status-info: #0369a1;    --status-info-bg: #f0f9ff;    --status-info-border: #bae6fd;

  --radius-xs: 4px; --radius-sm: 6px; --radius-md: 10px; --radius-lg: 14px; --radius-full: 9999px;
  --sp-1: 4px; --sp-2: 8px; --sp-3: 12px; --sp-4: 16px; --sp-5: 20px; --sp-6: 24px; --sp-8: 32px;

  --h-btn-sm: 32px; --h-btn-md: 40px; --h-btn-lg: 46px; --h-input: 40px; --h-header: 56px;
  --shadow-card: 0 1px 2px rgba(15, 23, 42, 0.05);
  --shadow-dropdown: 0 6px 16px -4px rgba(15, 23, 42, 0.12);
  --shadow-modal: 0 20px 40px -12px rgba(15, 23, 42, 0.22);

  --font-en: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-kh: 'Kantumruy Pro', 'Inter', sans-serif;
  --scrollbar-thumb: #cbd5e1;
}

[data-theme="dark"] {
  color-scheme: dark;
  --brand-primary: #3b82f6;
  --brand-primary-hover: #60a5fa;
  --brand-primary-subtle: #172554;
  --brand-accent: #14b8a6;
  --brand-accent-subtle: #134e4a;

  --bg-canvas: #0b1120;
  --bg-surface: #111827;
  --bg-surface-subtle: #1e293b;
  --bg-sidebar: #090e1a;

  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
  --text-muted: #94a3b8;

  --border-default: #263248;
  --border-strong: #3b4a68;
  --border-focus: #60a5fa;

  --status-success: #34d399; --status-success-bg: #064e3b; --status-success-border: #065f46;
  --status-warning: #fbbf24; --status-warning-bg: #451a03; --status-warning-border: #78350f;
  --status-danger: #f87171;  --status-danger-bg: #450a0a;  --status-danger-border: #7f1d1d;
  --status-info: #38bdf8;    --status-info-bg: #082f49;    --status-info-border: #0c4a6e;
  --scrollbar-thumb: #334155;
}

:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
