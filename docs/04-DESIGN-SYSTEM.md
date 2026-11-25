# 04 — ProjectHope Design System

> **Version:** 1.0.0 (foundation) · **Last updated:** 2026-11-24 · **Applies to:** `web/` and `app/` (identical file in both repos — keep them in sync)
> **Built on:** the Vestitude Partners brand palette (`pre-build context/Vestitude Logo-2.pdf`): **#081161** (Vestitude Navy), **#04C5C4** (Vestitude Teal), **#1A1A1A** (Vestitude Ink), plus logo detail colour **#14229C** (Royal) and the brand's yellow background variant.
> **Rule:** No colour, size, radius, shadow or duration may be hard-coded in components. Use the tokens in §14. If you need something new, add a token here first, bump the version, and log it in `SESSION-LOG.md`.

---

## Table of contents
1. Design principles
2. Colour — brand core
3. Colour — tonal scales (shades)
4. Colour — semantic tokens & usage rules
5. Typography
6. Spacing
7. Layout, grid & breakpoints
8. Radius, borders & elevation
9. Iconography & imagery
10. Motion
11. Components (buttons, forms, cards, status, navigation, feedback, data)
12. Accessibility
13. Voice, tone & microcopy
14. Tokens in code (CSS variables + Tailwind mapping)
15. Logo usage → see `05-BRAND-AND-LOGO.md`
16. Changelog

---

## 1. Design principles

| Principle | What it means in practice |
|---|---|
| **Empathy first** | Our users may be carrying grief, hope and financial stress at once. Calm layouts, warm language, no pressure tactics, no countdown timers, no shaming. |
| **Clarity over cleverness** | One primary action per view. Plain words. Show the next step and where they are in the journey. |
| **Trust through transparency** | Make the money path visible (Bank → Controlled account → Hospital). Show who decides what. Show fees/terms clearly when known. |
| **Calm confidence** | Deep navy grounds; teal refreshes; gold is a rare spark of hope. Generous white space. |
| **Inclusive by default** | WCAG 2.2 AA minimum, large touch targets, works on low-end Android and slow networks, readable for non-native English speakers. |
| **Controlled · Traceable · Impactful** | The brand promise. Every screen should feel secure (controlled), show status history (traceable) and connect to the human outcome (impactful). |

---

## 2. Colour — brand core

| Name | Hex | Origin | Role |
|---|---|---|---|
| **Vestitude Navy** | `#081161` | Vestitude palette | Primary brand colour. Headings, primary buttons, nav, dark sections. Token `navy-900`. |
| **Vestitude Royal** | `#14229C` | Vestitude logo detail | Hover/pressed states of navy, links on dark-tinted surfaces, gradients. Token `navy-800`. |
| **Vestitude Teal** | `#04C5C4` | Vestitude palette | Accent: highlights, accent buttons (with navy text), progress, illustrations. Token `teal-400`. |
| **Vestitude Ink** | `#1A1A1A` | Vestitude palette | Body text. Token `neutral-900`. |
| **Hope Gold** | `#D9A133` | ProjectHope concept artwork (Product Development doc cover/wordmark) — harmonised with Vestitude's warm yellow logo-background variant | Rare emotional accent: celebration, "new beginnings" moments, decorative arcs. Token `gold-400`. **Max ~5% of any screen.** |
| White | `#FFFFFF` | — | Base canvas. |

**Colour proportion rule (60 · 30 · 10 · ≤5):** ~60% white/neutral surfaces · ~30% navy (text, nav, dark sections) · ~10% teal accents · ≤5% gold sparks.

---

## 3. Colour — tonal scales (shades)

Scales were generated in **OKLab** so steps are perceptually even; brand hexes are pinned at their step. Contrast ratios are WCAG 2.x against white (#FFFFFF) and Ink (#1A1A1A).

**Shade rules**
- **50–100**: backgrounds, subtle fills, selected rows.
- **200–300**: borders on tinted surfaces, disabled fills, decorative.
- **400–500**: brand accents, icons, large graphics. *Not for body text on white.*
- **600**: minimum step for text/icons on white that must pass 3:1 (UI) — check the table.
- **700–950**: text, strong fills, dark sections.
- Text on white must be **≥ 4.5:1** (normal) or **≥ 3:1** (≥ 24px regular / ≥ 18.66px bold). Use the "on white" column.

### Navy (primary)
| Token | Hex | on white | on Ink | Typical use |
|---|---|---|---|---|
| `navy-50` | `#F0F7FF` | 1.08 | 16.12 | Info background, selected state, section tint |
| `navy-100` | `#E6EDFD` | 1.17 | 14.83 | Hover on ghost buttons, chips |
| `navy-200` | `#D0DBF3` | 1.39 | 12.52 | Tinted borders |
| `navy-300` | `#B3C4EB` | 1.75 | 9.96 | Decorative, text on navy-900 (secondary) |
| `navy-400` | `#93AAE1` | 2.31 | 7.52 | Decorative, icons on dark |
| `navy-500` | `#708CD5` | 3.28 | 5.31 | Large graphics |
| `navy-600` | `#4F6EC8` | 4.78 | 3.64 | Icons, secondary links |
| `navy-700` | `#314FBA` | 7.10 | 2.45 | Text links on tint |
| `navy-800` | `#14229C` | 12.08 | 1.44 | **Royal** — hover of primary |
| `navy-900` | `#081161` | 16.63 | 1.05 | **Vestitude Navy** — primary |
| `navy-950` | `#040A3D` | 18.82 | 1.08 | Pressed, deepest dark surfaces |

### Teal (accent)
| Token | Hex | on white | on Ink | Typical use |
|---|---|---|---|---|
| `teal-50` | `#ECFAFA` | 1.07 | 16.26 | Accent section tint, success-adjacent calm fill |
| `teal-100` | `#D7F4F3` | 1.16 | 15.02 | Chips, progress track |
| `teal-200` | `#ACE8E6` | 1.36 | 12.80 | Borders on tint |
| `teal-300` | `#6ED8D7` | 1.68 | 10.33 | Focus ring on dark, text on navy-900 (accent) |
| `teal-400` | `#04C5C4` | 2.15 | 8.11 | **Vestitude Teal** — accent fills (with navy-900 text), progress fill |
| `teal-500` | `#00A6A5` | 3.00 | 5.80 | Accent hover, icons ≥ 24px on white |
| `teal-600` | `#008787` | 4.36 | 3.99 | Focus ring on light, icons on white |
| `teal-700` | `#006A69` | 6.43 | 2.71 | **Text links on white**, teal text |
| `teal-800` | `#004F4F` | 9.41 | 1.85 | Link hover |
| `teal-900` | `#003636` | 13.28 | 1.31 | — |
| `teal-950` | `#002020` | 17.11 | 1.02 | — |

### Gold (hope accent — use sparingly)
| Token | Hex | on white | on Ink | Typical use |
|---|---|---|---|---|
| `gold-50` | `#FDF6EB` | 1.07 | 16.21 | **Warm canvas** for emotional/story sections |
| `gold-100` | `#F9EBD5` | 1.18 | 14.81 | Celebration card fill |
| `gold-200` | `#F2D7AB` | 1.39 | 12.50 | Decorative |
| `gold-300` | `#E8BD72` | 1.76 | 9.91 | Decorative arcs, on-navy accents |
| `gold-400` | `#D9A133` | 2.31 | 7.54 | **Hope Gold** — icons, arcs, stars, never text on white |
| `gold-500` | `#B9840D` | 3.30 | 5.28 | Large decorative |
| `gold-600` | `#976C09` | 4.70 | 3.70 | Small gold icons on white |
| `gold-700` | `#775405` | 6.87 | 2.53 | Gold text on white/gold-50 |
| `gold-800` | `#593E03` | 9.93 | 1.75 | — |
| `gold-900` | `#3E2A01` | 13.67 | 1.27 | — |
| `gold-950` | `#251801` | 17.36 | 1.00 | — |

### Neutral (navy-tinted greys; Ink at 900)
| Token | Hex | on white | on Ink | Typical use |
|---|---|---|---|---|
| `neutral-0` | `#FFFFFF` | 1.00 | 17.40 | Canvas, cards |
| `neutral-50` | `#F5F7FC` | 1.07 | 16.24 | App background, muted sections |
| `neutral-100` | `#EBEDF2` | 1.17 | 14.86 | Disabled fill, dividers on muted |
| `neutral-200` | `#D9DBDF` | 1.39 | 12.55 | **Default borders/dividers** (decorative) |
| `neutral-300` | `#C2C4C9` | 1.75 | 9.97 | Strong dividers |
| `neutral-400` | `#A9ABAF` | 2.30 | 7.57 | Placeholder icons (decorative) |
| `neutral-500` | `#8D8F93` | 3.24 | 5.37 | **Input borders** (meets 3:1), disabled text |
| `neutral-600` | `#737479` | 4.66 | 3.73 | Tertiary text / captions (AA on white only) |
| `neutral-700` | `#595B5F` | 6.80 | 2.56 | **Secondary text** |
| `neutral-800` | `#424447` | 9.77 | 1.78 | Strong secondary text |
| `neutral-900` | `#1A1A1A` | 17.40 | 1.00 | **Vestitude Ink** — body text |
| `neutral-950` | `#0E0E10` | 19.28 | 1.11 | — |

### Status scales
| Token | success | warning | danger |
|---|---|---|---|
| 50 | `#EFFAF3` | `#FFF4EA` | `#FFF2EF` |
| 100 | `#E4F1E8` | `#FDE9D8` | `#FDE7E4` |
| 200 | `#C8E2D2` | `#FAD2B0` | `#F9CFCA` |
| 300 | `#A5D0B5` | `#F5B57C` | `#F3B1A9` |
| 400 | `#7DBB96` | `#ED9234` | `#E98E84` |
| 500 | `#4AA473` | `#E3861B` | `#DC655A` |
| 600 | `#1E8E5A` (4.14) | `#AB5E00` (4.85) | `#C8443C` (4.83) |
| 700 | `#006D40` (6.44) | `#874900` (7.04) | `#9F2B26` (7.37) |
| 800 | `#00522F` | `#663600` | `#791E1A` |
| 900 | `#00381F` | `#472400` | `#551210` |

Info uses the **navy** scale. Status text on its `-50` background must use the **700** step.

---

## 4. Colour — semantic tokens & usage rules

Components consume **semantic** tokens, never raw scale tokens.

| Semantic token | Value | Use |
|---|---|---|
| `--color-bg` | `neutral-0` | Page canvas (web) |
| `--color-bg-muted` | `neutral-50` | App screen background, alternating sections |
| `--color-bg-warm` | `gold-50` | Story / testimonial / emotional sections |
| `--color-bg-brand` | `navy-900` | Dark hero, footer, feature bands |
| `--color-bg-accent-subtle` | `teal-50` | Highlight panels, "how it works" |
| `--color-surface` | `neutral-0` | Cards, sheets, inputs |
| `--color-surface-raised` | `neutral-0` + `shadow-md` | Floating cards, menus |
| `--color-text` | `neutral-900` | Body text |
| `--color-text-heading` | `navy-900` | Headings |
| `--color-text-secondary` | `neutral-700` | Supporting text |
| `--color-text-tertiary` | `neutral-600` | Captions, meta (on white only) |
| `--color-text-disabled` | `neutral-500` | Disabled labels |
| `--color-text-inverse` | `neutral-0` | Text on navy/dark |
| `--color-text-inverse-secondary` | `navy-300` | Secondary text on navy-900 |
| `--color-text-link` | `teal-700` | Links on light |
| `--color-text-link-hover` | `teal-800` | |
| `--color-text-link-inverse` | `teal-300` | Links on navy |
| `--color-border` | `neutral-200` | Card/divider borders (decorative) |
| `--color-border-strong` | `neutral-300` | |
| `--color-border-input` | `neutral-500` | Form control borders (≥3:1) |
| `--color-border-focus` | `teal-600` | Focus ring on light |
| `--color-focus-inverse` | `teal-300` | Focus ring on dark |
| `--color-primary` | `navy-900` | Primary action fill |
| `--color-primary-hover` | `navy-800` | |
| `--color-primary-active` | `navy-950` | |
| `--color-on-primary` | `neutral-0` | |
| `--color-accent` | `teal-400` | Accent fill |
| `--color-accent-hover` | `teal-300` | |
| `--color-accent-active` | `teal-500` | |
| `--color-on-accent` | `navy-900` | **Text on teal is always navy-900 (7.75:1), never white (2.15:1 ✗).** |
| `--color-hope` | `gold-400` | Decorative hope accent |
| `--color-success-bg / -fg / -border` | `success-50 / success-700 / success-200` | |
| `--color-warning-bg / -fg / -border` | `warning-50 / warning-700 / warning-200` | |
| `--color-danger-bg / -fg / -border` | `danger-50 / danger-700 / danger-200` | |
| `--color-danger` | `danger-600` | Destructive button fill (white text 4.83:1) |
| `--color-info-bg / -fg / -border` | `navy-50 / navy-800 / navy-200` | |

### Approved colour pairings (text / background)
| ✅ Do | Ratio |
|---|---|
| Ink `#1A1A1A` on white | 17.4 |
| Navy-900 on white | 16.6 |
| White on Navy-900 | 16.6 |
| White on Royal (navy-800) | 12.1 |
| Navy-900 on Teal-400 | 7.75 |
| Teal-700 on white | 6.43 |
| Neutral-700 on white | 6.80 |
| Teal-300 on Navy-900 | ≈ 9.9 |
| Gold-300 on Navy-900 | ≈ 9.4 |

| ❌ Don't | Why |
|---|---|
| White text on Teal-400/500 | 2.15 / 3.0 — fails |
| Teal-400 text on white | 2.15 — fails |
| Gold-400 text on white | 2.31 — fails |
| Red for "declined"/"ineligible" status | Feels like failure/blame — use warm neutral (see §11.6) |
| Gradients behind body text | Contrast becomes unpredictable |
| More than one accent colour competing in a component | Visual noise |

### Gradients (decorative only)
| Token | Value | Use |
|---|---|---|
| `--gradient-hope` | `linear-gradient(135deg, #081161 0%, #14229C 55%, #00A6A5 100%)` | Hero bands, app splash, approval moments |
| `--gradient-dawn` | `linear-gradient(180deg, #FDF6EB 0%, #FFFFFF 100%)` | Warm section openers |
| `--gradient-teal-mist` | `linear-gradient(180deg, #ECFAFA 0%, #FFFFFF 100%)` | Calm info sections |
| `--gradient-gold-arc` | `linear-gradient(90deg, #E8BD72 0%, #D9A133 50%, #B9840D 100%)` | The "hope arc" stroke motif only |

---

## 5. Typography

### Typefaces (Google Fonts, free, variable)
| Role | Family | Why | Fallback stack |
|---|---|---|---|
| **Display / headings** | **Fraunces** (opsz, wght 400–700, "SOFT" 50–100) | A warm, soft serif — echoes the serif ProjectHope concept wordmark; feels human and hopeful, not corporate. | `"Fraunces", Georgia, "Times New Roman", serif` |
| **UI / body** | **Plus Jakarta Sans** (wght 400–800) | Friendly geometric humanist sans, excellent legibility on small screens, close in spirit to the Vestitude wordmark. | `"Plus Jakarta Sans", "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif` |
| Numbers (money, IDs) | Plus Jakarta Sans with `font-variant-numeric: tabular-nums` | Aligned amounts. | — |

**Rules**
- Fraunces is for **headings & emotional moments only** (H1–H3 on web, hero and celebration titles in the app). Never for form labels, buttons, tables or body.
- Weights: Fraunces 500–600 for headings; Plus Jakarta Sans 400 (body), 500 (labels), 600 (buttons, emphasis), 700 (small headings in app). Avoid 800 except numbers in stat callouts.
- Sentence case everywhere (headings, buttons, labels). UPPERCASE only for **overlines** (letter-spaced, as in the pitch deck).
- Max line length: **68ch** for body, 40ch for hero subtitles.
- Load with `font-display: swap`; preload only the weights used.

### Web type scale (fluid, 360px → 1440px)
| Token | Font | Size | Line height | Weight | Tracking |
|---|---|---|---|---|---|
| `display-2xl` | Fraunces | `clamp(2.75rem, 2rem + 3.2vw, 4.5rem)` (44→72) | 1.05 | 600 | -0.02em |
| `display-xl` | Fraunces | `clamp(2.25rem, 1.8rem + 2vw, 3.5rem)` (36→56) | 1.1 | 600 | -0.02em |
| `h1` | Fraunces | `clamp(2rem, 1.6rem + 1.6vw, 2.75rem)` (32→44) | 1.15 | 600 | -0.015em |
| `h2` | Fraunces | `clamp(1.625rem, 1.4rem + 1vw, 2.125rem)` (26→34) | 1.2 | 600 | -0.01em |
| `h3` | Fraunces | `1.5rem` (24) | 1.3 | 500 | -0.005em |
| `h4` | Plus Jakarta | `1.25rem` (20) | 1.35 | 700 | 0 |
| `h5` | Plus Jakarta | `1.125rem` (18) | 1.4 | 700 | 0 |
| `body-lg` | Plus Jakarta | `1.125rem` (18) | 1.65 | 400 | 0 |
| `body` | Plus Jakarta | `1rem` (16) | 1.6 | 400 | 0 |
| `body-sm` | Plus Jakarta | `0.875rem` (14) | 1.55 | 400 | 0 |
| `caption` | Plus Jakarta | `0.75rem` (12) | 1.5 | 500 | 0.01em |
| `overline` | Plus Jakarta | `0.75rem` (12) | 1.2 | 700 | 0.14em, uppercase |
| `label` | Plus Jakarta | `0.875rem` (14) | 1.4 | 600 | 0 |
| `button` | Plus Jakarta | `1rem` (16) | 1 | 600 | 0.005em |
| `stat` | Plus Jakarta | `clamp(2.5rem, 2rem + 2vw, 3.5rem)` | 1 | 800 | -0.02em, tabular |

### App type scale (fixed, mobile — 390pt reference)
| Token | Font | Size / line | Weight |
|---|---|---|---|
| `app-display` | Fraunces | 32 / 38 | 600 |
| `app-title-1` | Fraunces | 28 / 34 | 600 |
| `app-title-2` | Plus Jakarta | 22 / 28 | 700 |
| `app-title-3` | Plus Jakarta | 20 / 26 | 700 |
| `app-headline` | Plus Jakarta | 17 / 24 | 600 |
| `app-body` | Plus Jakarta | 16 / 24 | 400 |
| `app-callout` | Plus Jakarta | 15 / 22 | 400 |
| `app-subhead` | Plus Jakarta | 14 / 20 | 500 |
| `app-footnote` | Plus Jakarta | 13 / 18 | 400 |
| `app-caption` | Plus Jakarta | 12 / 16 | 500 |
| `app-amount-xl` | Plus Jakarta | 36 / 40 | 800 tabular |

- **Minimum text size: 12px.** Form inputs **≥ 16px** (prevents iOS zoom).
- Respect user font scaling: use `rem` on web; in the prototype, layouts must not break at 130% zoom.

---

## 6. Spacing

**Base unit: 4px.** Use only these steps.

| Token | px | rem | Typical use |
|---|---|---|---|
| `space-0` | 0 | 0 | — |
| `space-0.5` | 2 | 0.125 | Hairline offsets, icon nudges |
| `space-1` | 4 | 0.25 | Icon ↔ text in chips |
| `space-2` | 8 | 0.5 | Icon ↔ label in buttons, tight stacks |
| `space-3` | 12 | 0.75 | Label ↔ input, list item inner gap |
| `space-4` | 16 | 1 | Default component padding, card padding (app) |
| `space-5` | 20 | 1.25 | **App screen gutter**, field ↔ field |
| `space-6` | 24 | 1.5 | Card padding (web), group gap |
| `space-8` | 32 | 2 | Between groups/sections inside a screen |
| `space-10` | 40 | 2.5 | Web component clusters |
| `space-12` | 48 | 3 | Section padding (mobile web) |
| `space-16` | 64 | 4 | Section padding (tablet) |
| `space-20` | 80 | 5 | Section padding (desktop) |
| `space-24` | 96 | 6 | Large section padding |
| `space-32` | 128 | 8 | Hero vertical padding (desktop) |

**Spacing rules**
1. **Proximity = relationship.** Related items 4–12px; items in a group 16–24px; separate groups 32px+; sections 48–128px.
2. **Inside ≤ outside:** a component's internal padding is never larger than the space around it.
3. Vertical rhythm: stack text with margin-bottom only; headings get more space above than below (e.g. H2: 48px above, 16px below).
4. Form fields: label → input 8px (`space-2`); input → helper 6px; field → field 20px (`space-5`); field group → field group 32px.
5. App screens: horizontal gutter 20px; top content padding 16px below header; bottom padding = sticky CTA height + 16px + safe area.
6. Never use odd values (e.g. 13px, 18px) for spacing.

---

## 7. Layout, grid & breakpoints

### Breakpoints (mobile-first, `min-width`)
| Token | px | Target |
|---|---|---|
| `xs` | 0 | Small phones (design check at 360) |
| `sm` | 640 | Large phones |
| `md` | 768 | Tablets |
| `lg` | 1024 | Small laptops |
| `xl` | 1280 | Desktops |
| `2xl` | 1536 | Large desktops |

### Web grid
| Range | Columns | Gutter | Side margin | Max container |
|---|---|---|---|---|
| < 768 | 4 | 16 | 20 | 100% |
| 768–1023 | 8 | 24 | 32 | 100% |
| ≥ 1024 | 12 | 24 | 40 | **1200px** content (1280 incl. margins) |

- Wide "bleed" sections allowed for backgrounds/imagery; content stays in the container.
- Reading column: max 68ch (≈ 720px).
- Forms on web: max 560px wide, centred or 7/12 columns with a supporting panel.

### App (prototype) frame
- Reference device: **390 × 844** (iPhone 14/15 class). Also verify 360 × 800 (common Android).
- 4-column grid, 20px margins, 12px gutters.
- Safe areas: status bar 47px (top), home indicator 34px (bottom). Simulate both in the frame.
- Header (top app bar): 56px. Bottom tab bar: 64px + safe area. Sticky bottom CTA area: 16px padding + 52px button.

### Z-index scale
`base 0 · raised 10 · sticky 100 · header 200 · overlay 300 · modal 400 · toast 500 · tooltip 600`

---

## 8. Radius, borders & elevation

### Radius
| Token | px | Use |
|---|---|---|
| `radius-none` | 0 | Full-bleed images |
| `radius-xs` | 4 | Tags inside tables, focus offsets |
| `radius-sm` | 8 | Small chips, checkboxes (6 for checkbox) |
| `radius-md` | 12 | **Inputs**, small cards, toasts |
| `radius-lg` | 16 | **App cards**, list groups, dropdowns |
| `radius-xl` | 24 | **Web feature cards**, modals, bottom-sheet top corners |
| `radius-2xl` | 32 | Hero media, large image containers |
| `radius-full` | 9999 | **Buttons (pill)**, badges, avatars, toggles |

Rule: soft, rounded shapes reinforce warmth — no sharp-cornered UI elements except full-bleed media. Nested radius = outer radius − padding (e.g. 24px card with 8px padding → 16px inner).

### Borders
- Width: `1px` default; `1.5px` inputs & outline buttons; `2px` focus ring / selected cards.
- Colour: `--color-border` (decorative), `--color-border-input` (controls).
- Prefer **shadow or tint over borders** for cards on white; prefer **borders** for cards on muted backgrounds.

### Elevation (navy-tinted shadows — never pure black)
| Token | Value | Use |
|---|---|---|
| `shadow-xs` | `0 1px 2px rgba(8,17,97,0.06)` | Inputs, subtle lift |
| `shadow-sm` | `0 1px 2px rgba(8,17,97,0.04), 0 2px 6px rgba(8,17,97,0.06)` | Resting cards |
| `shadow-md` | `0 8px 24px -6px rgba(8,17,97,0.10)` | Hover cards, dropdowns |
| `shadow-lg` | `0 16px 40px -12px rgba(8,17,97,0.16)` | Modals, sheets, sticky CTA bar |
| `shadow-xl` | `0 32px 64px -16px rgba(8,17,97,0.22)` | Phone frame in prototype, hero media |
| `shadow-focus` | `0 0 0 2px #FFFFFF, 0 0 0 4px #008787` | Focus-visible ring (light) |
| `shadow-focus-inverse` | `0 0 0 2px #081161, 0 0 0 4px #6ED8D7` | Focus-visible ring (dark) |

---

## 9. Iconography & imagery

### Icons
- Library: **Lucide** (open source, rounded, consistent).
- Size: 24px default, 20px dense UI, 16px inline with caption text, 32–48px in feature tiles (inside a 56–64px tinted circle).
- Stroke: **1.75px**, round caps & joins. Do not mix filled and outline icons in one group.
- Colour: inherits text colour; feature icons use `teal-600` on `teal-50` circle or `navy-900` on `navy-50`.
- Icons never carry meaning alone — always pair with a text label or `aria-label`.
- Suggested mapping: Enrol `user-plus` · Assessment `stethoscope` · Treatment plan `clipboard-list` · Financing `landmark` · Controlled account `shield-check` · Hospital `hospital` · Treatment `heart-pulse` · Repayment `calendar-check` · Support `message-circle-heart` · Hope `sunrise`.

### Photography
- **Warm, natural light; real, dignified people.** Predominantly Black Nigerian individuals and couples, varied ages (late 20s–40s+), varied body types; include **single women** (enrollees can be individuals) and men as active participants.
- Moments of **togetherness, calm, quiet optimism** — conversations with clinicians, couples planning, hands held, morning light.
- **Avoid:** needles/syringes close-ups, negative pregnancy tests, distressed crying, sterile blue stock clinics, excessive "perfect baby" imagery (can hurt people still on the journey), money piles or cash imagery (financing is never cash to the patient).
- Treatment: subtle warm grade; optional soft navy→transparent overlay for text legibility (min 4.5:1 on text area).
- Always provide meaningful `alt` text; decorative images `alt=""`.

### Illustration & motifs
- **The hope arc**: a thin gold arc (from the concept artwork) used as a section divider or over headings. Max one per viewport.
- Soft organic waves in navy/teal (from the concept cover) for hero/footer edges.
- Flat, rounded, line-plus-fill style; palette limited to navy, teal, gold, neutrals.

---

## 10. Motion

| Token | Value | Use |
|---|---|---|
| `duration-instant` | 100ms | Press feedback, toggles |
| `duration-fast` | 150ms | Hover, colour changes |
| `duration-base` | 220ms | Most transitions (dropdowns, tabs) |
| `duration-slow` | 320ms | Modals, sheets, page/screen transitions |
| `duration-gentle` | 480ms | Celebratory/hero reveals |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default |
| `ease-enter` | `cubic-bezier(0, 0, 0.2, 1)` | Things appearing |
| `ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Things leaving |
| `ease-gentle` | `cubic-bezier(0.33, 1, 0.68, 1)` | Soft emotional reveals |

**Rules**
- Motion is **calm and purposeful** — no bouncing, shaking, or flashy parallax. Error states never shake.
- App screen transitions: forward = slide-in from right 24px + fade (320ms); back = reverse; modal/sheet = slide up.
- Press state: `transform: scale(0.98)` for 100ms.
- Celebration (e.g. approval, fully repaid): gentle gold arc draw + fade, ≤ 1.2s, plays once.
- **`prefers-reduced-motion: reduce` → disable transforms/parallax; keep opacity fades ≤ 150ms.**
- Skeleton shimmer: 1.4s linear, low contrast (`neutral-100 → neutral-50`).

---

## 11. Components

Every component must define: **anatomy, variants, sizes, states (default, hover, focus-visible, active, disabled, loading, error where relevant), accessibility, and content rules.**

### 11.1 Buttons

**Variants**
| Variant | Fill | Text | Border | Hover | Active | Use |
|---|---|---|---|---|---|---|
| **Primary** | `navy-900` | white | — | `navy-800` | `navy-950` | The single main action per view |
| **Accent** | `teal-400` | `navy-900` | — | `teal-300` | `teal-500` | Hero/marketing CTA on dark or white ("Check eligibility") — max one per section, never alongside a Primary in the same group |
| **Secondary (outline)** | transparent | `navy-900` | 1.5px `navy-900` | `navy-50` fill | `navy-100` fill | Alternative action |
| **Tertiary (ghost)** | transparent | `navy-900` | — | `navy-50` fill | `navy-100` fill | Low-emphasis actions, toolbars |
| **Link** | — | `teal-700`, underline on hover | — | `teal-800` | — | Inline navigation |
| **Destructive** | `danger-600` | white | — | `danger-700` | `danger-800` | Irreversible actions (always confirmed) |
| **On-dark primary** | white | `navy-900` | — | `navy-50` | `navy-100` | On navy/gradient backgrounds |
| **On-dark outline** | transparent | white | 1.5px white | white 10% fill | white 16% fill | Secondary on dark |

**Sizes**
| Size | Height | Padding-x | Font | Icon | Radius |
|---|---|---|---|---|---|
| `sm` | 36px | 16px | 14 / 600 | 16px | full |
| `md` (default web) | 44px | 20px | 16 / 600 | 20px | full |
| `lg` (default app & hero) | 52px | 28px | 16 / 600 (17 in app) | 20px | full |

**States**
- **Focus-visible:** `shadow-focus` ring (never remove outlines without replacement).
- **Disabled:** fill `neutral-100`, text `neutral-500`, no shadow, `cursor: not-allowed`, `aria-disabled="true"`. Don't rely on opacity alone. Prefer keeping buttons enabled and showing validation messages over disabling.
- **Loading:** keep width, replace label with spinner + visually-hidden "Loading…", set `aria-busy="true"`, block double submit.
- **Pressed:** scale 0.98.

**Rules**
1. **One Primary per view** (or per independent section on long web pages).
2. Labels: **verb-first, sentence case, 1–3 words** — "Check eligibility", "Continue", "Accept offer", "Upload document". Never "Click here", "Submit" (prefer specific verbs), or ALL CAPS.
3. Icons: leading icon for actions ("+ Add partner"); trailing `arrow-right` only for forward navigation.
4. **App:** primary CTA is full-width in a sticky bottom bar; secondary as a ghost/link button above it.
5. **Web forms:** primary on the right, "Back" (tertiary) on the left; on mobile stack with primary on top.
6. Minimum touch target **44×44px** (web) / **48×48px** (app), even for icon buttons.
7. Destructive actions require a confirmation dialog restating the consequence.
8. Never place two filled buttons of different colours side by side.

**Icon button:** circular, 40px (web) / 44px (app), ghost style, mandatory `aria-label`.

### 11.2 Form controls

**Text input**
- Anatomy: label (always visible, above) → input → helper text / error text. Optional: leading icon/prefix (₦, +234), trailing icon (clear, show password).
- Height 48px web / 52px app; padding-x 16px; radius `md` (12); border 1.5px `--color-border-input`; bg white; text 16px.
- States: hover border `neutral-700`; focus border `teal-600` + `shadow-focus`; error border `danger-600` + message in `danger-700` with `alert-circle` icon; disabled bg `neutral-100`, text `neutral-500`; read-only bg `neutral-50`, no border.
- **No placeholder-as-label.** Placeholders only show format examples ("e.g. 0803 123 4567").
- Mark **optional** fields with "(optional)" rather than marking required ones with asterisks (most fields are required).
- Validate on blur, not on every keystroke; summarise errors at the top of long forms with anchor links.
- Error copy explains how to fix: "Enter your phone number in the format 0803 123 4567" not "Invalid input".

**Specialised inputs**
| Control | Rules |
|---|---|
| **Currency** | `₦` prefix, thousands separators as you type, `inputmode="decimal"`, tabular numbers. |
| **Phone** | `+234` country prefix chip, `inputmode="tel"`, format `0803 123 4567`. |
| **Date** | Three fields (DD / MM / YYYY) or native date picker in the app; never a tiny calendar only. |
| **OTP** | 6 boxes, 48×56px, auto-advance, paste support, `autocomplete="one-time-code"`, resend timer shown as text ("Resend code in 0:45"). |
| **Select / dropdown** | Native `<select>` on mobile; custom listbox on desktop only if fully accessible. ≥ 7 options → searchable. |
| **Radio cards** | For key choices (e.g. "Applying as: Individual / Couple"). 2px `teal-600` border + `teal-50` fill when selected, check icon top-right. |
| **Checkbox** | 20px box, radius 6, 1.5px border; checked fill `navy-900` with white check. Label clickable. |
| **Radio** | 20px circle; selected 6px `navy-900` dot inside navy ring. |
| **Toggle** | 44×24 track, `radius-full`, 20px white thumb with `shadow-xs`; on = `navy-900` track; off = `neutral-500` track (meets 3:1). Only for instant settings, never in forms requiring submit. |
| **File upload** | Dashed 1.5px `neutral-300` dropzone, radius `lg`, `upload-cloud` icon, accepted types & max size stated; uploaded files listed with name, size, progress, remove. App: "Take photo" / "Choose file" options sheet. |
| **Consent checkbox** | Full sentence label with links to terms; never pre-ticked. |

### 11.3 Cards
| Variant | Spec |
|---|---|
| **Base card** | `surface`, radius `lg` (app) / `xl` (web), padding 16–20 (app) / 24–32 (web), `shadow-sm` on white or 1px border on muted. |
| **Interactive card** | + hover `shadow-md` & translateY(-2px) (web only), whole card clickable with one link, focus ring on card. |
| **Feature card** | Icon in 56px tinted circle, H4 title, body-sm text. |
| **Hospital card** | Image/logo, name, location, accreditation badge "Pre-qualified", specialties chips, CTA. |
| **Stat card** | Overline, stat number (`stat` token, navy-900), caption with source. |
| **Highlight card** | `--gradient-hope` background, white text, used for the journey summary / approval. |
| **Celebration card** | `gold-50` fill, gold arc motif, Fraunces title. |

### 11.4 Journey tracker (signature component)
Shows where the enrollee is in the 7-step flow.
- **Horizontal stepper (web ≥ md):** 7 nodes connected by a 2px line. Completed = filled `teal-500` circle with white check, line `teal-500`; current = `navy-900` ring 2px + filled center, label bold; upcoming = `neutral-300` outline, label `neutral-600`.
- **Vertical timeline (app & mobile web):** same states, with date stamps and short status text; current step expanded with next action button.
- Compact variant: progress bar + "Step 4 of 7 · Financing review".
- Accessibility: `<ol>` with `aria-current="step"`; each step has text status, not only colour.

### 11.5 Money & data display
- Currency: **₦1,250,000** in summaries; **₦1,250,000.00** in quotations/offers/statements. Use `Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' })`.
- Dates: `24 Nov 2026` (short) / `24 November 2026` (long). Times: `3:20 pm`.
- Enrollee ID format (proposed): `PH-2026-000123` — monospace-like tabular numerals, copy button.
- **Quotation table:** item, description, amount; zebra rows `neutral-50`; total row bold, top border 2px `navy-900`. On mobile collapse into stacked list rows.
- **Offer summary:** approved amount (large), monthly repayment, tenor, interest/fees (when known), repayment method, first payment date. Every prototype figure labelled "Sample figures".
- **Money path diagram:** Bank → Controlled account (`shield-check`) → Hospital; used in onboarding, approval and disbursement screens.

### 11.6 Status badges / chips
- Pill, height 24 (sm) / 28 (md), padding-x 10–12, `caption`/`label` text, optional leading dot or icon.

| Tone | bg | text | Use |
|---|---|---|---|
| Neutral | `neutral-100` | `neutral-800` | Getting started, Not eligible yet, **Not approved** |
| Info | `navy-50` | `navy-800` | Enrolled, Hospital chosen |
| Accent | `teal-50` | `teal-800` | Assessment, Treatment plan ready, In treatment |
| Pending | `warning-50` | `warning-700` | Application sent, Under review, Action needed |
| Success | `success-50` | `success-700` | Approved, Funds secured, Hospital paid, Fully repaid |
| Hope | `gold-50` | `gold-700` | Milestones / celebration |

> **Empathy rule:** "declined" and "ineligible" states use the **Neutral** tone + supportive copy, never red. Red (`danger`) is reserved for **system errors and destructive actions**, not for life outcomes.

### 11.7 Feedback
| Component | Spec |
|---|---|
| **Inline alert / banner** | Radius `md`, padding 16, left icon, title (600) + body; tones: info, success, warning, danger; optional action link; dismissible only if non-critical. |
| **Toast** | Bottom-centre (app, above tab bar) / bottom-left (web); navy-900 bg, white text, radius `md`, auto-dismiss 5s (pause on hover/focus), `role="status"`. Never for errors needing action. |
| **Modal (dialog)** | Radius `xl`, max-width 480 (web), padding 24–32, `shadow-lg`, overlay `rgba(8,17,97,0.48)`, focus trapped, Esc closes, title + body + actions (primary right). |
| **Bottom sheet (app)** | Top radius 24, drag handle 36×4 `neutral-300`, max 90% height. |
| **Empty state** | Illustration/icon (64px), H5 title, one line of helpful copy, one action. Warm, never blaming ("You haven't added any documents yet"). |
| **Skeleton** | Matches final layout; radius matches component; shimmer per §10. |
| **Spinner** | 20/24px, `teal-500` arc on `teal-100` track. Only for < 3s; longer waits show progress text. |
| **Progress bar** | 8px height, radius full, track `teal-100`, fill `teal-500` (or `--gradient-hope`). |

### 11.8 Navigation
| Component | Spec |
|---|---|
| **Web header** | 72px desktop / 64px mobile; white with `shadow-xs` on scroll (or transparent over hero, turning white on scroll); logo left, nav centre/right, primary CTA "Check eligibility" (accent) right. Mobile: hamburger → full-screen menu with large tap targets. Sticky. |
| **Web footer** | `navy-900` bg, white/`navy-300` text, columns: Programme, For partners, Company (Vestitude), Legal; "A Vestitude Partners initiative" + Vestitude logo (reversed); confidentiality/IP line. |
| **App top bar** | 56px; back chevron (44px target) left; title centre (`app-headline`); optional action right. Large-title variant on root tabs (`app-title-1`). |
| **App bottom tab bar** | 64px + safe area; white, top border `neutral-200`; 4–5 items: **Home · Journey · Hospitals · Payments · Profile**; icon 24 + label 12; active = `navy-900` icon & label + 4px `teal-400` indicator pill; inactive `neutral-600`. |
| **Tabs** | Underline style: active 2px `navy-900` underline, label 600; inactive `neutral-600`. Segmented-control variant for 2–3 options (radius full, `neutral-100` track, white selected thumb). |
| **Breadcrumbs (web)** | body-sm, `neutral-600`, separator `chevron-right` 16px. |
| **Accordion (FAQ)** | Full-width row 56px min, title 600, `plus`/`minus` icon, divider `neutral-200`; `aria-expanded`. |

### 11.9 Avatars, lists & misc
- **Avatar:** 32/40/56px, radius full, initials on `navy-100` with `navy-800` text when no photo.
- **List row (app):** min 56px, 16px padding-x, leading icon (24) in 40px tinted circle, title + secondary text, trailing chevron/value; grouped in a radius-`lg` card.
- **Divider:** 1px `neutral-200`; inset dividers align with text start.
- **Tooltip:** navy-900 bg, white body-sm, radius `sm`, 8×12 padding; never hide essential info in tooltips.

---

## 12. Accessibility (non-negotiable)

- **WCAG 2.2 AA** minimum. Lighthouse Accessibility ≥ **95** on every page/screen.
- Contrast per §3–4; check every new colour pair.
- All interactive elements reachable & operable by keyboard; visible `:focus-visible` ring; logical tab order; skip-to-content link on web.
- Touch targets ≥ 44px (web) / 48px (app); 8px min spacing between targets.
- Semantic HTML first (`button`, `a`, `nav`, `main`, `header`, `footer`, `ol` for steps, `table` for quotations); ARIA only to fill gaps.
- Every form control has a programmatic label; errors linked via `aria-describedby`; error summary focused on submit.
- Never convey information with colour alone (status = colour + text + icon).
- Respect `prefers-reduced-motion`, and support 200% zoom without horizontal scroll (web).
- `lang="en-NG"` on `<html>`. Alt text on meaningful images.
- Plain language: aim for reading age ~12–14; explain financial terms in-line ("Tenor — how long you'll take to repay").

---

## 13. Voice, tone & microcopy

**Voice:** warm, honest, steady — a knowledgeable friend who understands both the clinic and the bank.

| We are | We are not |
|---|---|
| Hopeful | Over-promising |
| Gentle | Vague |
| Clear about money | Salesy or pushy |
| Respectful of privacy | Clinical or cold |
| Inclusive (individuals & couples) | Assuming everyone is a married couple |

**Words to use → avoid**
| Use | Avoid |
|---|---|
| "people facing infertility", "your fertility journey" | "infertile couples", "barren", "failure" |
| "financing", "repay over time", "treatment financing" | "loan" in headlines (fine in legal/terms), "debt", "credit line" |
| "funds secured for your treatment" | "your money", "cash", "balance to withdraw" |
| "Not approved this time" | "Rejected", "Denied", "Failed" |
| "Your partner bank will review…" | "We approve…" (Vestitude doesn't make credit decisions) |
| "Your doctor will recommend…" | "We recommend treatment…" (clinical decisions are the hospital's) |

**Microcopy rules**
1. Lead with the benefit, then the requirement.
2. Explain why we ask for sensitive information ("We ask about income so your partner bank can work out repayments that are comfortable for you.").
3. Every error says what happened and how to fix it.
4. Every waiting state says what's happening and roughly how long.
5. Celebrate gently ("This is a big step. We're with you.") — no confetti-heavy hype.
6. Disclaimers in plain language, near the decision: *"Clinical decisions are made by your hospital. Financing decisions are made by the partner bank."*
7. Privacy: reassure at sensitive steps ("Your medical details are only shared with your chosen hospital.").

---

## 14. Tokens in code

Paste into the global stylesheet (`src/styles/tokens.css`). **This is the single source of truth in code.**

```css
:root {
  /* ---- Brand scales ---- */
  --navy-50:#F0F7FF; --navy-100:#E6EDFD; --navy-200:#D0DBF3; --navy-300:#B3C4EB; --navy-400:#93AAE1;
  --navy-500:#708CD5; --navy-600:#4F6EC8; --navy-700:#314FBA; --navy-800:#14229C; --navy-900:#081161; --navy-950:#040A3D;
  --teal-50:#ECFAFA; --teal-100:#D7F4F3; --teal-200:#ACE8E6; --teal-300:#6ED8D7; --teal-400:#04C5C4;
  --teal-500:#00A6A5; --teal-600:#008787; --teal-700:#006A69; --teal-800:#004F4F; --teal-900:#003636; --teal-950:#002020;
  --gold-50:#FDF6EB; --gold-100:#F9EBD5; --gold-200:#F2D7AB; --gold-300:#E8BD72; --gold-400:#D9A133;
  --gold-500:#B9840D; --gold-600:#976C09; --gold-700:#775405; --gold-800:#593E03; --gold-900:#3E2A01; --gold-950:#251801;
  --neutral-0:#FFFFFF; --neutral-50:#F5F7FC; --neutral-100:#EBEDF2; --neutral-200:#D9DBDF; --neutral-300:#C2C4C9;
  --neutral-400:#A9ABAF; --neutral-500:#8D8F93; --neutral-600:#737479; --neutral-700:#595B5F; --neutral-800:#424447;
  --neutral-900:#1A1A1A; --neutral-950:#0E0E10;
  --success-50:#EFFAF3; --success-200:#C8E2D2; --success-500:#4AA473; --success-600:#1E8E5A; --success-700:#006D40;
  --warning-50:#FFF4EA; --warning-200:#FAD2B0; --warning-500:#E3861B; --warning-600:#AB5E00; --warning-700:#874900;
  --danger-50:#FFF2EF;  --danger-200:#F9CFCA;  --danger-500:#DC655A;  --danger-600:#C8443C;  --danger-700:#9F2B26; --danger-800:#791E1A;

  /* ---- Semantic ---- */
  --color-bg:var(--neutral-0); --color-bg-muted:var(--neutral-50); --color-bg-warm:var(--gold-50);
  --color-bg-brand:var(--navy-900); --color-bg-accent-subtle:var(--teal-50);
  --color-surface:var(--neutral-0);
  --color-text:var(--neutral-900); --color-text-heading:var(--navy-900); --color-text-secondary:var(--neutral-700);
  --color-text-tertiary:var(--neutral-600); --color-text-disabled:var(--neutral-500); --color-text-inverse:var(--neutral-0);
  --color-text-inverse-secondary:var(--navy-300);
  --color-text-link:var(--teal-700); --color-text-link-hover:var(--teal-800); --color-text-link-inverse:var(--teal-300);
  --color-border:var(--neutral-200); --color-border-strong:var(--neutral-300); --color-border-input:var(--neutral-500);
  --color-border-focus:var(--teal-600); --color-focus-inverse:var(--teal-300);
  --color-primary:var(--navy-900); --color-primary-hover:var(--navy-800); --color-primary-active:var(--navy-950); --color-on-primary:var(--neutral-0);
  --color-accent:var(--teal-400); --color-accent-hover:var(--teal-300); --color-accent-active:var(--teal-500); --color-on-accent:var(--navy-900);
  --color-hope:var(--gold-400);
  --color-success-bg:var(--success-50); --color-success-fg:var(--success-700); --color-success-border:var(--success-200);
  --color-warning-bg:var(--warning-50); --color-warning-fg:var(--warning-700); --color-warning-border:var(--warning-200);
  --color-danger-bg:var(--danger-50);   --color-danger-fg:var(--danger-700);   --color-danger-border:var(--danger-200); --color-danger:var(--danger-600);
  --color-info-bg:var(--navy-50); --color-info-fg:var(--navy-800); --color-info-border:var(--navy-200);
  --overlay:rgba(8,17,97,0.48);

  /* ---- Gradients ---- */
  --gradient-hope:linear-gradient(135deg,#081161 0%,#14229C 55%,#00A6A5 100%);
  --gradient-dawn:linear-gradient(180deg,#FDF6EB 0%,#FFFFFF 100%);
  --gradient-teal-mist:linear-gradient(180deg,#ECFAFA 0%,#FFFFFF 100%);
  --gradient-gold-arc:linear-gradient(90deg,#E8BD72 0%,#D9A133 50%,#B9840D 100%);

  /* ---- Typography ---- */
  --font-display:"Fraunces",Georgia,"Times New Roman",serif;
  --font-sans:"Plus Jakarta Sans","Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif;

  /* ---- Spacing (4px base) ---- */
  --space-0:0; --space-0-5:2px; --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-5:20px;
  --space-6:24px; --space-8:32px; --space-10:40px; --space-12:48px; --space-16:64px; --space-20:80px; --space-24:96px; --space-32:128px;

  /* ---- Radius ---- */
  --radius-xs:4px; --radius-sm:8px; --radius-md:12px; --radius-lg:16px; --radius-xl:24px; --radius-2xl:32px; --radius-full:9999px;

  /* ---- Elevation ---- */
  --shadow-xs:0 1px 2px rgba(8,17,97,.06);
  --shadow-sm:0 1px 2px rgba(8,17,97,.04),0 2px 6px rgba(8,17,97,.06);
  --shadow-md:0 8px 24px -6px rgba(8,17,97,.10);
  --shadow-lg:0 16px 40px -12px rgba(8,17,97,.16);
  --shadow-xl:0 32px 64px -16px rgba(8,17,97,.22);
  --shadow-focus:0 0 0 2px #FFFFFF,0 0 0 4px #008787;
  --shadow-focus-inverse:0 0 0 2px #081161,0 0 0 4px #6ED8D7;

  /* ---- Motion ---- */
  --duration-instant:100ms; --duration-fast:150ms; --duration-base:220ms; --duration-slow:320ms; --duration-gentle:480ms;
  --ease-standard:cubic-bezier(.2,0,0,1); --ease-enter:cubic-bezier(0,0,.2,1); --ease-exit:cubic-bezier(.4,0,1,1); --ease-gentle:cubic-bezier(.33,1,.68,1);

  /* ---- Layout ---- */
  --container-max:1200px; --reading-max:68ch; --header-h:72px; --app-bar-h:56px; --tab-bar-h:64px;
  --z-raised:10; --z-sticky:100; --z-header:200; --z-overlay:300; --z-modal:400; --z-toast:500; --z-tooltip:600;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important;
    transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```

### Tailwind CSS v4 mapping (if Tailwind is used)
```css
@import "tailwindcss";
@import "./tokens.css";
@theme inline {
  --color-navy-50:var(--navy-50); /* …repeat for every scale step… */
  --color-navy-900:var(--navy-900);
  --color-teal-400:var(--teal-400);
  --color-gold-400:var(--gold-400);
  --color-ink:var(--neutral-900);
  --font-display:var(--font-display);
  --font-sans:var(--font-sans);
  --radius-md:var(--radius-md); --radius-lg:var(--radius-lg); --radius-xl:var(--radius-xl);
  --shadow-sm:var(--shadow-sm); --shadow-md:var(--shadow-md); --shadow-lg:var(--shadow-lg);
  --breakpoint-sm:640px; --breakpoint-md:768px; --breakpoint-lg:1024px; --breakpoint-xl:1280px; --breakpoint-2xl:1536px;
}
```
Map **every** scale step; do not let Tailwind's default palette (e.g. `blue-500`) be used — disable or lint against defaults.

---

## 15. Logo usage
See [05-BRAND-AND-LOGO.md](./05-BRAND-AND-LOGO.md) for the interim ProjectHope logo, clear-space, minimum sizes, and co-branding with Vestitude.

## 16. Changelog
| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-11-24 | Foundation: palette from Vestitude logo, OKLab scales, semantic tokens, type, spacing, layout, radius, elevation, motion, components, a11y, voice. |
