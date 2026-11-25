# 00 — Agent Context: ProjectHope **Application Prototype**

> Read this first. It is the compressed brief every agent/developer needs before touching this repo. Then follow the reading order in [README.md](./README.md).

## What this repo is
**ProjectHope Application Prototype** — a web-built interactive mobile application prototype for **ProjectHope (*Financing New Beginnings*)**, a structured fertility-treatment access & financing programme operated by **Vestitude Partners Limited**.

- **Repo:** https://github.com/De-ORaCle/Project-Hope-Application-Prototype
- **Local folder:** `Project HOPE/app/`
- **Sister repo:** Web site → https://github.com/De-ORaCle/Project-HOPE-Web (`Project HOPE/web/`). Keep brand, design system, and domain terminology **identical** across both.

## Critical Architectural Requirement (Read Carefully)
1. **Mobile screen on the web:** On desktop and tablet viewports, the prototype renders a realistic **mobile phone bezel frame** (`390 × 844` viewport with simulated iOS/Android status bar and home indicator) centred on a subtle branded stage, alongside an optional collapsible **"Prototype Navigator / Flow Switcher"** drawer so reviewers can jump to any screen or state in one click. On actual mobile devices (`< 640px`), the phone frame collapses so the screen fills the device viewport natively.
2. **NO BACKEND:** Everything runs 100% client-side / statically pre-rendered with deterministic sample data and optional `localStorage` state overrides.
3. **DEDICATED URL FOR EVERY SCREEN:** Every single screen and state in the application flow **must have its own dedicated, shareable URL route** (e.g., `/onboarding/welcome/`, `/enrol/otp/`, `/assessment/quotation/`, `/financing/approved/`, `/disbursement/controlled-account/`, `/repayment/schedule/`). When a user or reviewer loads any link directly in their browser, it **must take them immediately to that exact screen** — never trapping them behind a login redirect or missing-state error.

## The programme in 30 seconds
Eligible individuals or couples **enrol** (get a unique Enrollee ID, e.g., `PH-2026-000123`) → select a **pre-qualified fertility hospital** & attend **clinical assessment** → receive an **itemised treatment plan & quotation** → **apply for financing** in the app → the **partner bank** independently underwrites → approved funds are disbursed into a **designated controlled account** (locked solely for paying the approved hospital) → **direct payment to the hospital** → patient receives **treatment** and **repays over time** (salary deduction, direct debit, or standing instruction).

**Clinical decisions stay with the hospital. Credit decisions stay with the bank.** Vestitude designs, coordinates, and operates the programme.

## Non-negotiables
1. **Design system is law** → [04-DESIGN-SYSTEM.md](./04-DESIGN-SYSTEM.md). Zero hard-coded hex values; use the CSS variables in §14 and the mobile app type scale (`app-display` through `app-caption`).
2. **Dedicated deep-linkable URLs** → [06-SCREENS-AND-ROUTES.md](./06-SCREENS-AND-ROUTES.md). Every screen renders standalone with sensible default mock data even on a cold load.
3. **Empathy in every word** → voice rules in §13 of the design system. Never promise credit approval or pregnancy outcomes; never call financing "cash to withdraw"; never use red (`danger`) for "ineligible" or "not approved" outcomes.
4. **Accessibility** WCAG 2.2 AA, touch targets ≥ `48×48px` inside the mobile frame, Lighthouse a11y ≥ 95.
5. **Confidentiality** — Vestitude IP. Do not commit `../pre-build context/`. Keep unapproved bank partner names off public UI copy unless cleared.
6. **Deploy only via [DEPLOYMENT.md](./DEPLOYMENT.md)** — Git author **`Bukola Olapade <benjaminolapade@gmail.com>`**, mandatory 7-gate review before every push.
7. **Log everything** — append to [SESSION-LOG.md](./SESSION-LOG.md) and update [STEP-BY-STEP.md](./STEP-BY-STEP.md) at the end of every session.

## Doc map
| File | Purpose |
|---|---|
| [README.md](./README.md) | Index & reading order |
| [01-PROJECT-OVERVIEW.md](./01-PROJECT-OVERVIEW.md) | Full project explanation |
| [02-PROCESS-FLOW.md](./02-PROCESS-FLOW.md) | Programme process flow, 18 statuses, decision points |
| [03-USER-FLOWS.md](./03-USER-FLOWS.md) | Mobile application user flows (All 91 Figma nodes across 6 Core Hubs) |
| [04-DESIGN-SYSTEM.md](./04-DESIGN-SYSTEM.md) | Colours, shades, mobile type scale, spacing, buttons, components, tokens |
| [05-BRAND-AND-LOGO.md](./05-BRAND-AND-LOGO.md) | Interim logo, app icon, splash rules |
| [06-SCREENS-AND-ROUTES.md](./06-SCREENS-AND-ROUTES.md) | Every mobile screen, its dedicated URL route, UI anatomy & button links |
| [07-TECH-ARCHITECTURE.md](./07-TECH-ARCHITECTURE.md) | Mobile-frame shell, static routing, mock data store, stack & quality bars |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Deployment rules & mandatory pre-deploy review |
| [STEP-BY-STEP.md](./STEP-BY-STEP.md) | Progress tracker & next steps |
| [SESSION-LOG.md](./SESSION-LOG.md) | Append-only change log |
| [SOURCES.md](./SOURCES.md) | Source status & open questions |
