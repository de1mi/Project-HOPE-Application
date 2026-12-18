# Step-by-Step Build Plan & Progress Tracker (Application Prototype)

> **Status:** Living checklist · **Last updated:** 2026-12-18
> **Repo:** https://github.com/De-ORaCle/Project-Hope-Application-Prototype (`app/`)
> **Rule for agents:** Update this file every time a step is started (`[~]`) or completed (`[x]`), and log the corresponding work in [SESSION-LOG.md](./SESSION-LOG.md).

---

## Current Status Snapshot
- **Current Phase:** Phases 1 through 9 complete (All 91 Figma Mobile Flow nodes across all 6 Core Navigation Hubs + dedicated Link Partners / Womb Watchers sign-up and Principal Access Control exported as 77 dedicated static URLs inside the Titanium iPhone 15 Pro native mobile shell; Sessions 10–29 verified and deployed to `main`).
- **Overall Progress:** Phase 1 (100%) · Phase 1B (100%) · Phase 2 (100%) · Phase 3 (100%) · Phase 4 (100%) · Phase 5 (100%) · Phase 6 (100%) · Phase 7 (100%) · Phase 8 (100%) · Phase 9 (100%)

---

## Phase 1 — Context, Brand, Design System & Route Map Foundation ✅
- [x] **1.1** Extract and analyse all files in `pre-build context/` (`ProjectHope PRODUCT DEVELOPMENT.docx`, `ProjectHope_Bank_Pitch_.pdf`, `ProjectHope Flow.pdf`, `Vestitude Logo-2.pdf`).
- [x] **1.2** Derive Vestitude OKLab shade scales (`#081161` Navy, `#04C5C4` Teal, `#1A1A1A` Ink, `#14229C` Royal + `#D9A133` Hope Gold) with WCAG contrast verification.
- [x] **1.3** Create interim ProjectHope SVG brand suite in `docs/assets/brand/`.
- [x] **1.4** Define all 44 dedicated deep-linkable mobile screen URLs and user flows (`A1`–`A8`) in [03-USER-FLOWS.md](./03-USER-FLOWS.md) and [06-SCREENS-AND-ROUTES.md](./06-SCREENS-AND-ROUTES.md).
- [x] **1.5** Author full documentation suite in `app/docs/` (`00-CONTEXT.md` through `07-TECH-ARCHITECTURE.md`, `DEPLOYMENT.md`, `STEP-BY-STEP.md`, `SESSION-LOG.md`, `SOURCES.md`, `README.md`) and root `AGENTS.md`.
- [x] **1.6** Initialise local Git repository in `app/` with author `Bukola Olapade <benjaminolapade@gmail.com>`, `.gitignore`, and remote `https://github.com/De-ORaCle/Project-Hope-Application-Prototype.git`.

---

## Phase 1B — Capture External Visual Sources (Whimsical & Figma) ✅
- [x] **1B.1** Inspect Whimsical process flow (`https://whimsical.com/bukola-s-workspace28/project-hope-Vfh8ejMF9t5WpHQcYJTktY`) — captured all 4 swimlanes and 20 nodes/edges into [02-PROCESS-FLOW.md](./02-PROCESS-FLOW.md).
- [x] **1B.2** Inspect Figma User Flows (`https://www.figma.com/design/JuoNSZB65xZZdkhOlrsd7W/Vestitude_Project-HOPE_UserFlows?node-id=0-1`) — captured all 91 nodes across the 6 Core Mobile Navigation Hubs into [03-USER-FLOWS.md](./03-USER-FLOWS.md) and [06-SCREENS-AND-ROUTES.md](./06-SCREENS-AND-ROUTES.md).
- [x] **1B.3** Inspect Figma Make Design Playground (`https://www.figma.com/make/NKO77l9QEyuJj0QwZLsKDe/Design-Playground`) — captured interactive 91-node SVG flow editor specs into [SOURCES.md](./SOURCES.md) and [03-USER-FLOWS.md](./03-USER-FLOWS.md).

---

## Phase 2 — Project Scaffolding, Mobile Frame Shell & Design System ✅
- [x] **2.1** Scaffold Next.js (App Router, TypeScript, `output: 'export'`, `trailingSlash: true`) in `app/`.
- [x] **2.2** Install & configure Tailwind CSS v4, `lucide-react`, and Google Fonts (`Fraunces`, `Plus Jakarta Sans`).
- [x] **2.3** Create `src/styles/tokens.css` verbatim from [04-DESIGN-SYSTEM.md](./04-DESIGN-SYSTEM.md) §14.
- [x] **2.4** Copy brand SVG assets from `docs/assets/brand/` to `public/brand/`.
- [x] **2.5** Create `src/data/screensRegistry.ts` (typed registry of all 91 Figma nodes across 52 dedicated routes, prev/next links, and programme stages) and `src/content/siteData.ts`.
- [x] **2.6** Build `<MobileFrameShell>` (`390 × 844` phone bezel on desktop, simulated status bar, top app bar, 6-hub bottom tab bar, home indicator, and collapsible desktop **Prototype Navigator & Deep-Link Drawer**).
- [x] **2.7** Build mobile UI primitives (`Button`, `Input`, `Card`, `Badge`, `JourneyTracker`, `MoneyPathDiagram`), `/` Prototype Launchpad (`P00`), and internal `/design-system/` screen (`P01`).

---

## Phase 3 — Group 1, 2 & Hub 1 Screens: Splash, Onboarding, Eligibility, KYC Auth & Home Dashboard (`S01`–`H05`) ✅
- [x] **3.1** Build `/` (`P00` Prototype Launchpad), `/splash/` (`S01` with Hope Arc motif), `/onboarding/` (`S02` interactive 3-slide carousel) plus dedicated deep-links `/onboarding/welcome/`, `/onboarding/how-it-works/`, `/onboarding/controlled-care/`, `/login/` (`S04` PIN & Face ID/Touch ID) and `/auth/sign-in/`.
- [x] **3.2** Build `/eligibility-check/` (`S03` interactive Individual/Couple & income band pre-check) plus dedicated deep-links `/eligibility/start/`, `/eligibility/profile/`, `/eligibility/finances/`, `/eligibility/eligible/`, and compassionate `/eligibility/not-eligible/`.
- [x] **3.3** Build `/signup/` (`S05` BVN/NIN KYC & Vestitude KYC Verification checkpoint) and `/enrollee-id-issued/` (`S06` Hope Gold milestone celebration issuing copyable QR pass `HOPE-2026-00142`).
- [x] **3.4** Build all 5 Hub 1 (`Home / Dashboard` — Figma Nodes 7–17) screens: `/home/` (`H01`), `/home/id-badge/` (`H02`), `/home/stepper/` (`H03` interactive 5-Stage Programme Stepper), `/home/calculator/` (`H04` interactive 6–24m EMI Estimator), and `/home/concierge/` (`H05` Vestitude Care Concierge).

---

## Phase 4 — Group 3 Screens: Enrolment & Enrollee ID Issuance (`N01`–`N08`) ✅
- [x] **4.1** Build `/enrol/create-account/`, `/enrol/verify-otp/`, `/enrol/personal-details/`, `/enrol/partner-details/` (with Individual skip option), `/enrol/employment-income/`, `/enrol/consent/`, and `/enrol/review/`.
- [x] **4.2** Build `/enrol/enrollee-id-issued/` celebrating enrolment with Hope Gold card and copyable **Enrollee ID `HOPE-2026-00142`**.

---

## Phase 5 — Group 4 / Hub 2 Screens: Pre-Qualified Hospital, Assessment & Quotation (`C01`–`C08` · Figma Nodes 18–29) ✅
- [x] **5.1** Build `/clinics/` directory (`C01` — Nodes 18, 19, 21), `/clinics/filters/` (`C02` — Node 20), and `/clinics/profile/` (`C03` — Node 22).
- [x] **5.2** Build `/clinics/book/` (`C04` — Node 23), `/clinics/appointment-pass/` (`C05` — Node 24 Digital QR Check-in), `/clinics/assessment/` (`C06` — Nodes 25–26 Clinical Assessment & Diagnostics), `/clinics/quotation/` (`C07` — Nodes 27–28 Itemised IVF Quotation verified by Vestitude), and `/clinics/accept-apply/` (`C08` — Node 29 Gold CTA Milestone).

---

## Phase 6 — Group 5 & 6 / Hub 3 Screens: Financing, Underwriting, Controlled Escrow & Remediation (`F01`–`F19` · Figma Nodes 30–51) ✅
- [x] **6.1** Build `/financing/` (`F01`), `/financing/customiser/` (`F02`), `/financing/select-bank/` (`F03`), `/financing/application/` (`F04`), `/financing/documents/` (`F05`), `/financing/repayment-method/` (`F06`), and `/financing/submit/` (`F07`).
- [x] **6.2** Build `/financing/status/` (`F08`), `/financing/offer/` (`F09`), `/financing/e-sign/` (`F10`), `/financing/direct-debit-mandate/` (`F11`), `/financing/controlled-account/` (`F12`), `/financing/authorize-release/` (`F13`), and `/financing/remittance-advice/` (`F14`).
- [x] **6.3** Build compassionate `/financing/decline/` (`F15`) and all 3 remediation paths: `/financing/reapply/co-borrower/` (`F16`), `/financing/reapply/adjust-tenor/` (`F17`), `/financing/reapply/alt-bank/` (`F18`), and `/financing/re-submit/` (`F19`).

---

## Phase 7 — Group 7 / Hubs 4, 5 & 6 Screens: Care & Treatment, Repayments & Profile (`T01`–`U07` · Figma Nodes 52–91) ✅
- [x] **7.1** Build Hub 4 `Care & Treatment` routes: `/care/` (`T01`), `/care/check-in/` (`T02`), `/care/medication/` (`T03`), and `/care/review/` (`T04`).
- [x] **7.2** Build Hub 5 `Repayments Hub` routes: `/repayments/` (`R01`), `/repayments/schedule/` (`R02`), `/repayments/mandates/` (`R03`), `/repayments/early-payment/` (`R04`), and `/repayments/statement/` (`R05`).
- [x] **7.3** Build Hub 6 `Profile & Settings` routes: `/profile/` (`U01`), `/profile/enrollee-card/` (`U02`), `/profile/partner/` (`U03`), `/profile/vault/` (`U04`), `/profile/security/` (`U05`), `/profile/concierge/` (`U06`), and `/logout/` (`U07`).

---

## Phase 8 — Deep-Link Audit, Pre-Deployment Review & Live Deployment ✅
- [x] **8.1** Verify all 52 dedicated screen URLs in `screensRegistry.ts` export cleanly as standalone static HTML entry points.
- [x] **8.2** Configure `.github/workflows/deploy.yml` for static deployment.
- [x] **8.3** Execute the 7-gate review in [DEPLOYMENT.md](./DEPLOYMENT.md) §3 and push to `https://github.com/De-ORaCle/Project-Hope-Application-Prototype` as `Bukola Olapade <benjaminolapade@gmail.com>`.

---

## Phase 9 — Multi-Hub Visual Redesign, Navigation Optimization & Pre-Deployment Audit ✅
- [x] **9.1** Redesign Splash (`Welcome Screen` IVF hero & official white/navy Project HOPE brand marks), Sign In (`/login/`, `/auth/sign-in/`), and Session Ended (`/logout/`).
- [x] **9.2** Redesign Home dashboard (`Hi, Adaeze` greeting, Balance Summary & Upcoming Milestone card) and Care Concierge (`Live Chat` & `Direct Desk` Support UI).
- [x] **9.3** Redesign all 19 Financing Hub screens (`F01`–`F19`), all 4 Care & Treatment screens (`T01`–`T04`), all 5 Repayments Hub screens (`R01`–`R05`), and all Profile Hub routes (`U01`–`U05`) with consistent bottom navigation bar.
- [x] **9.4** Eliminate route navigation latency via production static export (`out/`) and RAM-cached static serving, move remaining shell hexes into `src/styles/tokens.css`, anonymize unapproved partner bank references in public UI copy, and complete Gate 1–7 pre-deployment verification.
- [x] **9.5** Session 29: Blue-to-Teal splash gradient, circular `PROJECT BY` Vestitude seal (`dark`/`light` tones), inline blue seal beside `Vestitude KYC` on `/signup/`, Enrollee ID Pass lockup cleanup, Turbopack dev optimization, and full **Link Partners (Womb Watchers / Spouse / Well Wisher)** sign-up (`/signup/link-partners/`), View-Only session mode, and Principal Access Control (`/profile/partner/`).
- [x] **9.6** Session 30: Dynamic role-based theme accenting (`--accent-primary` for Blush Pink / Royal Blue / Clinical Teal) with Profile settings switcher, plus dedicated **HOPE Circle (`/circle/`)** celebratory wing (Announce Pregnancy Studio, Womb Watchers Private Feed, Care Partners Directory, Peer Support Circles & Baby Shower Planner).
