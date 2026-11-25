# AGENTS.md — ProjectHope Application Prototype (`Project-Hope-Application-Prototype`)

> **STOP AND READ BEFORE MAKING ANY CHANGES.**
> This repository builds the **Mobile Application Prototype on Web** for **ProjectHope (*Financing New Beginnings*)**, an initiative by **Vestitude Partners Limited**.

## 1. Required Reading Before Coding
Before writing or modifying any code in `app/`, read the documentation in [`docs/`](./docs/README.md):
1. [`docs/00-CONTEXT.md`](./docs/00-CONTEXT.md) — Executive context & the 3 core prototype rules
2. [`docs/01-PROJECT-OVERVIEW.md`](./docs/01-PROJECT-OVERVIEW.md) — Programme domain & stakeholder rules
3. [`docs/02-PROCESS-FLOW.md`](./docs/02-PROCESS-FLOW.md) — Canonical 7-step flow & 18-state status model
4. [`docs/03-USER-FLOWS.md`](./docs/03-USER-FLOWS.md) — Mobile application user flows (`A1`–`A8`)
5. [`docs/04-DESIGN-SYSTEM.md`](./docs/04-DESIGN-SYSTEM.md) — **Design System** (Vestitude colours, OKLab shade scales, mobile type scale, button rules, spacing, tokens)
6. [`docs/05-BRAND-AND-LOGO.md`](./docs/05-BRAND-AND-LOGO.md) — Interim logo, app icon & splash assets (`docs/assets/brand/`)
7. [`docs/06-SCREENS-AND-ROUTES.md`](./docs/06-SCREENS-AND-ROUTES.md) — **Master directory of all 44 dedicated screen URLs**
8. [`docs/07-TECH-ARCHITECTURE.md`](./docs/07-TECH-ARCHITECTURE.md) — `<MobileFrameShell>`, static routing & mock state architecture

## 2. Mandatory Operational Rules
- **Dedicated URL for Every Screen (No Backend):** Every screen in `docs/06-SCREENS-AND-ROUTES.md` must have its own static URL route that renders immediately on a cold browser load inside the `390 × 844` mobile frame shell.
- **Design Tokens Only:** Never hard-code hex values or arbitrary pixel spacing in components. Use the CSS custom properties defined in `docs/04-DESIGN-SYSTEM.md` §14.
- **Empathy & Domain Accuracy:**
  - ProjectHope is **purpose-bound fertility treatment financing** — approved funds are disbursed into a designated controlled account and unlocked solely to pay the pre-qualified hospital directly, never as cash to the patient.
  - Always maintain: *"Clinical decisions stay with the hospital. Credit decisions stay with the bank."*
  - Never use alarm-red (`danger`) for "not eligible" or "not approved" outcomes.
- **Pre-Deployment Code Review & Git Identity:**
  - Read [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) before every commit or push.
  - Always commit and deploy as **`Bukola Olapade <benjaminolapade@gmail.com>`**.
  - Execute the 7-gate review in `docs/DEPLOYMENT.md` §3 before pushing to `https://github.com/De-ORaCle/Project-Hope-Application-Prototype`.
- **Session Housekeeping:**
  - At the end of every work session, update [`docs/STEP-BY-STEP.md`](./docs/STEP-BY-STEP.md) and append a dated entry to [`docs/SESSION-LOG.md`](./docs/SESSION-LOG.md).
