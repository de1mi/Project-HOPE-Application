# ProjectHope Application Prototype — Documentation Hub (`app/docs/`)

> **Initiative:** ProjectHope — *Financing New Beginnings* (by **Vestitude Partners Limited**)
> **Repository:** https://github.com/De-ORaCle/Project-Hope-Application-Prototype
> **Sister Repository (Web):** https://github.com/De-ORaCle/Project-HOPE-Web (`../web/`)
> **Git Deploy Identity:** `Bukola Olapade <benjaminolapade@gmail.com>`

Welcome to the documentation hub for the **ProjectHope Application Prototype** — a web-based interactive mobile prototype (`390 × 844` mobile frame) with **no backend** and **a dedicated, shareable URL for every screen in the application flow**.

---

## Mandatory Reading Order for Agents & Developers

1. **[00-CONTEXT.md](./00-CONTEXT.md)** — Start here. 30-second executive brief, the 3 core prototype rules (mobile screen on web, no backend, dedicated URL per screen), and non-negotiables.
2. **[SOURCES.md](./SOURCES.md)** — Check which source documents and external boards (Whimsical, Figma) are captured vs pending, plus open questions.
3. **[01-PROJECT-OVERVIEW.md](./01-PROJECT-OVERVIEW.md)** — Deep dive into ProjectHope, terminology, problem statistics, purpose-bound financing model, stakeholder roles, risk controls, and roadmap.
4. **[02-PROCESS-FLOW.md](./02-PROCESS-FLOW.md)** — The 7-step programme flow, stakeholder sequence diagram, 18-state enrollee status model, and unhappy-path rules.
5. **[03-USER-FLOWS.md](./03-USER-FLOWS.md)** — End-to-end mobile application user flows (`A1` Splash & Onboarding through `A8` Persistent Bottom Tabs).
6. **[04-DESIGN-SYSTEM.md](./04-DESIGN-SYSTEM.md)** — **The visual & UX law.** Vestitude colour scales (`#081161`, `#04C5C4`, `#1A1A1A`, `#14229C`) + Hope Gold (`#D9A133`), contrast table, mobile type scale (`app-display` to `app-caption`), 4px spacing rules, button rules, component specs, WCAG 2.2 AA rules, empathetic microcopy, and ready-to-paste `tokens.css`.
7. **[05-BRAND-AND-LOGO.md](./05-BRAND-AND-LOGO.md)** — Interim ProjectHope logo system (`docs/assets/brand/*.svg`), app icon, splash screen, and Vestitude co-branding rules.
8. **[06-SCREENS-AND-ROUTES.md](./06-SCREENS-AND-ROUTES.md)** — **Master directory of all 44 dedicated mobile screen URLs**, their UI contents, and CTA target links.
9. **[07-TECH-ARCHITECTURE.md](./07-TECH-ARCHITECTURE.md)** — `<MobileFrameShell>` architecture, static export deep-linking, deterministic mock state, folder structure, and quality bars.
10. **[DEPLOYMENT.md](./DEPLOYMENT.md)** — **Read before every commit/push.** Enforces Git identity `Bukola Olapade <benjaminolapade@gmail.com>` and a mandatory 7-gate pre-deployment code review.
11. **[STEP-BY-STEP.md](./STEP-BY-STEP.md)** — Live phase-by-phase build checklist. Update as you work.
12. **[SESSION-LOG.md](./SESSION-LOG.md)** — Append-only chronological changelog. Append an entry at the end of every session.

---

## Brand Assets in This Folder

Located in [`assets/brand/`](./assets/brand/):
- [`projecthope-logo-horizontal.svg`](./assets/brand/projecthope-logo-horizontal.svg) — Primary horizontal lockup (for light backgrounds)
- [`projecthope-logo-horizontal-reversed.svg`](./assets/brand/projecthope-logo-horizontal-reversed.svg) — Reversed horizontal lockup (for `#081161` navy backgrounds)
- [`projecthope-mark.svg`](./assets/brand/projecthope-mark.svg) — Standalone symbol mark (Teal/Navy V cradling the Gold rising sun & hope arc)
- [`projecthope-mark-reversed.svg`](./assets/brand/projecthope-mark-reversed.svg) — App icon / splash screen mark on `#081161` navy tile
- [`projecthope-mark-mono.svg`](./assets/brand/projecthope-mark-mono.svg) — Monochrome navy mark
- [`favicon.svg`](./assets/brand/favicon.svg) — Browser favicon
