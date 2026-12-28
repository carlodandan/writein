# WriteIn Brand & Visual Identity Guide

This document defines the official brand identity, color palette, typography, iconography standards, and visual assets for **WriteIn** across the desktop application, splashscreen, and web presence (`writein.pages.dev`).

---

## 1. Brand Positioning & Voice

- **Product Name**: WriteIn (always styled as one word with capital `W` and `I`).
- **Tagline**: *The private desktop studio for long-form fiction & novelists.*
- **Design Ethos**: Calm, minimal, bookish, and distraction-free. WriteIn should feel like a quiet editorial desk—never a cluttered SaaS dashboard or an AI-generated template.
- **Core Values**: Local-first privacy, zero subscriptions, typographic clarity, and long-session reading comfort.

---

## 2. Color System

WriteIn uses **Deep Ink Navy (`#233D59`)** as its signature brand color, paired with crisp paper-white neutrals in Light Mode and rich charcoal-black neutrals in Dark Mode.

### Brand Accent Tokens

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--amber-accent` | `#233D59` | `#4F7CAC` | Primary CTA buttons, active focus rings, active tab indicators, progress fills, and primary links |
| `--amber-accent-hover` | `#1A2F45` | `#6693C2` | Hover and active press states for primary accent elements |
| `--amber-soft` | `#EAF0F6` | `#1A2B3E` | Subtle tinted backgrounds for selected chips, text selection highlights, and protagonist badges |
| `--amber-soft-border` | `#C5D4E4` | `#2C4969` | Hairline borders around tinted accent badges and active controls |

> **Note on CSS Variable Naming**: The legacy CSS custom property names (`--amber-accent`, `--amber-soft`, etc.) are intentionally preserved in `src/App.css` and `website/src/index.css` so all existing components inherit the `#233D59` brand palette without breaking token references.

### Surface & Neutral Tokens

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--paper-bg` | `#F8F9FA` | `#121417` | Main application canvas and page backdrop |
| `--paper-surface` | `#FFFFFF` | `#191C21` | Elevated writing sheet, cards, modals, and top header bar |
| `--paper-desk` | `#F1F3F5` | `#0E1013` | Sidebar, inspector panel, and recessed metadata areas |
| `--paper-desk-hover` | `#E6E9EE` | `#20242B` | Subtle hover state on navigation items and secondary controls |
| `--paper-border` | `#DCE1E7` | `#2A2F37` | Standard 1px hairline borders and panel dividers |
| `--paper-border-subtle` | `#E8ECEF` | `#22262D` | Soft internal dividers inside cards and tables |

### Typography (Ink) Tokens

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--ink-primary` | `#181C20` | `#F3F5F7` | Headings, prose body text, active labels |
| `--ink-secondary` | `#49525C` | `#C1C8D1` | Descriptions, secondary controls, inactive nav labels |
| `--ink-muted` | `#737D88` | `#88929E` | Captions, metadata timestamps, keyboard shortcut hints |
| `--ink-faint` | `#A3ACB7` | `#535B66` | Placeholders and subtle disabled states |

### Semantic & Story Role Colors

- **Offline / Saved Status**: Emerald (`#059669` / Tailwind `emerald-600` light, `emerald-400` dark) — rendered as a minimal 6px dot rather than a decorative shield icon.
- **Destructive / Antagonist**: Crimson (`#DC2626` border, `#FEF2F2` fill, `#991B1B` text).
- **Supporting Character / Chapter Node**: Slate Blue (`#3B82F6` border, `#F0F9FF` fill, `#1E40AF` text).
- **Protagonist Character**: Brand Navy (`#233D59` border, `#EAF0F6` fill, `#1A2F45` text).

### Contrast Standards
- Light mode primary button (`#FFFFFF` on `#233D59`): **11.1:1** (WCAG AAA).
- Light mode primary text (`#181C20` on `#FFFFFF`): **17.1:1** (WCAG AAA).
- Dark mode primary text (`#F3F5F7` on `#191C21`): **15.6:1** (WCAG AAA).
- Dark mode accent (`#4F7CAC` on `#121417`): **4.7:1** (WCAG AA).

---

## 3. Typography

| Role | Desktop App (`src/App.css`) | Website (`website/src/index.css`) | Usage |
| :--- | :--- | :--- | :--- |
| **Editorial Serif** (`.font-serif-novel`) | `Georgia, Cambria, "Times New Roman", serif` | `"Newsreader", Georgia, Cambria, serif` | Brand wordmark, novel/chapter titles, manuscript prose, section headings |
| **UI Sans-Serif** | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | `"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | Navigation, buttons, forms, metadata, inspector controls |
| **Monospace** | System monospace + `tabular-nums` | System monospace + `tabular-nums` | Word counts, reading times, percentages, keyboard shortcuts, version labels |

---

## 4. UI & Iconography Principles

1. **Minimalism Over Decoration**: Avoid colored icon-in-rounded-square boxes, giant empty-state icons, and redundant icon prefixes on headings or metric labels.
2. **Functional Icons Only**: Use crisp `lucide-react` icons strictly where they communicate direct actions (search, collapse/expand, formatting toolbar, theme toggle, close, add, edit, delete) or compact sidebar navigation.
3. **Hairline Geometry**: Prefer `rounded-lg` cards (`rounded-md` buttons and inputs) with crisp `1px` `var(--paper-border)` hairlines over puffy `rounded-2xl` containers and heavy drop shadows.
4. **Aligned Numbers**: Always apply `font-mono tabular-nums` to live word counts, target percentages, and statistics tables so digits never jitter while typing.

---

## 5. Brand Assets

| Asset | Location | Specifications |
| :--- | :--- | :--- |
| **Desktop & Web App Icon** | `src/assets/writeicon.png`, `website/public/writeicon.png` | Official WriteIn crest icon used in HeaderBar, splashscreen, and favicons |
| **Native Desktop Icons** | `src-tauri/icons/` | `.ico` (Windows), `.icns` (macOS), multi-size `.png` (Linux) |
| **Open Graph Social Card** | `website/public/og-image.webp` | `1200×630` WebP (`< 60 KB`), evergreen (no version number), featuring `#233D59` brand palette and framed desktop app preview |
| **Favicon** | `website/public/favicon.ico` | Multi-resolution browser tab icon |
