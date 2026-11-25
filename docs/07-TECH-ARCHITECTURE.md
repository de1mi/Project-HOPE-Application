# 07 — Technical Architecture (Application Prototype)

> **Status:** PROPOSED — confirm in STEP-BY-STEP Phase 2 before scaffolding. Record the final decision in `SESSION-LOG.md`. · **Last updated:** 2026-11-24
> **Repo:** https://github.com/De-ORaCle/Project-Hope-Application-Prototype (`app/`)

---

## 1. Architectural Goal

Build a **web-deployed mobile application prototype** with:
1. **A realistic mobile phone screen shell (`390 × 844`)** when viewed on desktop/tablet browsers, plus a collapsible **Screen & Flow Navigator** sidebar so reviewers can jump to any of the 44 screens or copy a direct screen link. On real mobile phones (`< 640px`), the decorative bezel hides so the app runs full-screen like a native PWA.
2. **Zero backend:** 100% static pre-rendered pages + deterministic client-side mock data (`src/data/mockEnrollee.ts`) + optional `localStorage` persistence for interactive form inputs.
3. **Dedicated URL per screen:** Every single screen in [06-SCREENS-AND-ROUTES.md](./06-SCREENS-AND-ROUTES.md) compiles to its own static HTML entry point (`output: 'export'`, `trailingSlash: true`). Loading `/disbursement/controlled-account/` or `/enrol/enrollee-id-issued/` directly in a new tab immediately renders that exact screen.

---

## 2. Stack (Matches `web/` for 100% Design Token Compatibility)

| Concern | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript**, `output: 'export'`, `trailingSlash: true` | Generates a standalone static HTML file for every screen route so deep links work on GitHub Pages / static hosts without server rewrites. |
| Styling | **Tailwind CSS v4** + `src/styles/tokens.css` (copied verbatim from [04-DESIGN-SYSTEM.md](./04-DESIGN-SYSTEM.md) §14) | Guarantees exact parity with Vestitude colours, OKLab shade scales, radius, elevation, and mobile typography. |
| Fonts | `next/font/google` — **Fraunces** (display) & **Plus Jakarta Sans** (UI/body, `tabular-nums`) | Zero layout shift, crisp rendering inside the mobile frame. |
| Icons | `lucide-react` (`1.75px` stroke) | Matches Design System §9. |
| State / Data | Deterministic stage presets in `src/data/mockEnrollee.ts` + lightweight React Context synced to `localStorage` (`projecthope_prototype_state_v1`) | Allows users to type their own name/amount during a walkthrough while ensuring cold loads on any deep link always have valid data. |
| Testing | Playwright (verifies all 44 routes return 200, render inside the mobile frame, have valid CTA links, and pass `axe` WCAG 2.2 AA checks) | Prevents broken deep links. |
| Hosting | **GitHub Pages via GitHub Actions** (`https://de-oracle.github.io/Project-Hope-Application-Prototype/`) or Vercel/Netlify | Static export works seamlessly on all three. |

### `next.config.ts` essentials
```ts
const isPages = process.env.GITHUB_PAGES === 'true';
export default {
  output: 'export',
  trailingSlash: true, // /financing/approved-offer/ -> /financing/approved-offer/index.html
  images: { unoptimized: true },
  basePath: isPages ? '/Project-Hope-Application-Prototype' : '',
  assetPrefix: isPages ? '/Project-Hope-Application-Prototype/' : '',
};
```
Include an empty `public/.nojekyll` file.

---

## 3. Mobile Shell & Layout Architecture

```
+-------------------------------------------------------------------------+
| Desktop Browser Stage (--navy-950 / subtle gradient or neutral-100)     |
|                                                                         |
|  +-------------------------+       +---------------------------------+  |
|  | Prototype Navigator     |       |   [  9:41        5G  100% ]     |  |
|  | (Collapsible on desktop)|       |  +---------------------------+  |  |
|  |                         |       |  | <- Back    Screen Title   |  |  |
|  | - Current Stage Badge   |       |  +---------------------------+  |  |
|  | - Outcome Switcher      |       |  |                           |  |  |
|  |   (Eligible / Approved /|       |  |   Scrollable Mobile       |  |  |
|  |    Declined)            |       |  |   Viewport (390 x 844)    |  |  |
|  | - All 44 Screen Links   |       |  |                           |  |  |
|  | - Copy Deep Link btn    |       |  +---------------------------+  |  |
|  | - Reset Demo Data btn   |       |  | [ Sticky Primary CTA ]    |  |  |
|  +-------------------------+       |  | Home Journey Hosp Pay Prof|  |  |
|                                    |  |         [ _____ ]         |  |  |
|                                    +---------------------------------+  |
+-------------------------------------------------------------------------+
```

### Anatomy of `<MobileFrameShell>` (`src/components/shell/MobileFrameShell.tsx`)
1. **Status Bar (`47px`):** Simulated clock (`9:41`), dynamic island / camera cutout pill, signal, Wi-Fi, battery icon; auto-switches between dark text (on light headers) and white text (on `--gradient-hope` / `navy-900` screens).
2. **Top App Bar (`56px`):** Back button (`48×48px` touch target linking to the deterministic previous screen URL), screen title (`app-headline`), optional step counter (`Step 3 of 7`) or help icon.
3. **Scrollable Content Area:** `flex-1 overflow-y-auto`, `20px` horizontal gutter (`--space-5`), smooth scrolling.
4. **Sticky Bottom Action Bar / Tab Bar:**
   - Wizard / flow screens: Sticky bottom bar with full-width `52px` (`lg`) pill Primary CTA + optional subtle secondary link above it.
   - Dashboard / hub screens: `64px` 5-tab bar (**Home · Journey · Hospitals · Payments · Profile**) + `34px` home indicator safe area.
5. **Query param `?embed=1` or `< 640px` viewport:** Hides the desktop sidebar and outer phone bezel so the screen renders edge-to-edge.

---

## 4. Folder Structure

```
app/
├─ AGENTS.md                     # Agent entry point → docs/
├─ docs/                         # This documentation suite
├─ public/                       # favicon.svg, brand SVGs, .nojekyll
├─ src/
│  ├─ app/                       # 44 static routes matching 06-SCREENS-AND-ROUTES.md
│  │  ├─ layout.tsx              # Fonts, PrototypeStateProvider, MobileFrameShell
│  │  ├─ page.tsx                # P00 Prototype Launchpad
│  │  ├─ design-system/          # P01 Mobile Design System showcase
│  │  ├─ splash/                 # S01
│  │  ├─ onboarding/             # S02–S04
│  │  ├─ auth/                   # S05
│  │  ├─ eligibility/            # E01–E05
│  │  ├─ enrol/                  # N01–N08
│  │  ├─ home/                   # H01
│  │  ├─ hospitals/              # H02–H03
│  │  ├─ assessment/             # H04–H06
│  │  ├─ treatment-plan/         # H07
│  │  ├─ financing/              # F01–F10, D01
│  │  ├─ disbursement/           # D02–D04
│  │  ├─ treatment/              # T01
│  │  ├─ repayments/             # R01–R04
│  │  ├─ journey/                # J01
│  │  ├─ profile/                # U01
│  │  └─ support/                # U02
│  ├─ components/
│  │  ├─ shell/                  # MobileFrameShell, StatusBar, TopAppBar, BottomTabBar, PrototypeNavigator
│  │  ├─ ui/                     # Button, Input, OTPInput, RadioCard, Badge, Card, Sheet, Alert…
│  │  └─ patterns/               # JourneyTracker, MoneyPathDiagram, QuotationCard, ControlledAccountCard…
│  ├─ data/
│  │  ├─ screensRegistry.ts      # Master typed registry of all 44 screens (ID, route, title, group, prev/next)
│  │  ├─ mockEnrollee.ts         # Deterministic sample enrollee, quotation, bank offer, repayment schedule
│  │  └─ mockHospitals.ts        # Pre-qualified fertility centres (labelled Sample)
│  ├─ lib/                       # Naira formatter, date formatter, localStorage helpers
│  └─ styles/                    # tokens.css, globals.css
├─ tests/                        # Playwright deep-link audit & axe accessibility suite
└─ .github/workflows/deploy.yml
```

---

## 5. Quality Bars (Must Pass Before Every Push)

| Check | Requirement |
|---|---|
| **Deep-link independence** | Every one of the 44 routes in `screensRegistry.ts` loads directly in an incognito tab with HTTP 200 and zero console/hydration errors. |
| **No dead ends** | Every screen has a working primary CTA and back navigation linking to a valid route. |
| **Design token compliance** | Zero raw hex codes (`#...`) in `src/app` or `src/components`; all colours come from `tokens.css`. |
| **Accessibility** | WCAG 2.2 AA contrast, ≥ `48×48px` touch targets inside the mobile viewport, keyboard & screen-reader operable. |
| **Type & Lint** | `npm run lint && npm run typecheck && npm run build` exits with code 0. |
