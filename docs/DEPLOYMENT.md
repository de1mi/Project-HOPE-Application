# Deployment Rules & Pre-Deployment Code Review Protocol (App Prototype)

> **Status:** Active & Mandatory · **Last updated:** 2026-11-24
> **Target Repository:** https://github.com/De-ORaCle/Project-Hope-Application-Prototype
> **Local Directory:** `c:\Users\DELL\OneDrive\Documents\Web Projects\Vestitude Projects\Project HOPE\app`
> **Sister Repository:** https://github.com/De-ORaCle/Project-HOPE-Web (`web/`)

> [!IMPORTANT]
> **AGENT INSTRUCTION — DO NOT SKIP:**
> Before committing or pushing ANY code or documentation to `Project-Hope-Application-Prototype`, you **MUST** pause and execute the **Pre-Deployment Examination & Code Review Protocol (§3)** line by line. Never deploy unreviewed, untested, or half-verified changes. You must also enforce the Git identity in §1 on every single commit.

---

## 1. Mandatory Git Author & Committer Identity

Every commit and deployment across `Project-Hope-Application-Prototype` **must** use the following identity:

- **Name:** `Bukola Olapade`
- **Email:** `benjaminolapade@gmail.com`

### Required local Git configuration
Before your first commit in `app/`, run and verify:

```powershell
git config user.name "Bukola Olapade"
git config user.email "benjaminolapade@gmail.com"

# Verify before committing:
git config --get user.name
git config --get user.email
```

If an automated script, CI job, or commit command runs, explicitly pass or verify:
```powershell
git -c user.name="Bukola Olapade" -c user.email="benjaminolapade@gmail.com" commit -m "..."
```
After committing, check `git log -1 --format="%an <%ae> | %cn <%ce>"` to confirm both author and committer match `Bukola Olapade <benjaminolapade@gmail.com>`. If they do not match, amend immediately before pushing (`git commit --amend --reset-author --no-edit`).

---

## 2. Repository & Branch Rules

| Setting | Value |
|---|---|
| **Remote URL** | `https://github.com/De-ORaCle/Project-Hope-Application-Prototype.git` |
| **Remote Name** | `origin` |
| **Production Branch** | `main` |
| **Feature Branches** | `feat/<short-slug>`, `fix/<short-slug>`, `docs/<short-slug>` |
| **Working Root** | `app/` (this folder is the root of the Git repository; never initialize git in the parent `Project HOPE/` folder) |

### Confidentiality & `.gitignore` Boundary
- **Never commit `../pre-build context/`** or any internal pitch PDFs/DOCX files into the prototype repository.
- **Never commit secrets** (`.env`, `.env.local`, API keys, private tokens).
- Keep unapproved partner bank names (e.g., Providus Bank from the internal flow diagram) or confidential underwriting terms out of public UI copy unless explicitly cleared by Vestitude Partners Limited.

---

## 3. Pre-Deployment Examination & Code Review Protocol

**Agents: Before running `git push` or triggering any deployment, you are required to thoroughly examine and review the entire change set against the 7 gates below.**

### Gate 1 — Git Status, Diff & Identity Audit
1. Run `git status` to ensure no untracked scratch files, build artifacts (`out/`, `.next/`, `node_modules/`), or sensitive documents are staged.
2. Run `git diff --staged` (or `git diff main`) and **read every changed line**.
3. Verify no debug leftovers remain (`console.log`, `debugger`, commented-out dead blocks, `TODO: remove`).
4. Verify `git config user.name` is `Bukola Olapade` and `git config user.email` is `benjaminolapade@gmail.com`.

### Gate 2 — Static Analysis, Types & Production Build
Run the full verification chain (once the project is scaffolded):
```powershell
npm run lint && npm run typecheck && npm run build
```
- Zero TypeScript errors.
- Zero ESLint / `jsx-a11y` errors.
- Static export (`out/`) completes cleanly and outputs an `index.html` for **every dedicated screen URL** in [06-SCREENS-AND-ROUTES.md](./06-SCREENS-AND-ROUTES.md).

### Gate 3 — Dedicated Deep-Link & Mobile Frame Audit (App-Specific)
1. **Direct URL loading:** Every route in `screensRegistry.ts` (all 44 screens across Onboarding, Eligibility, Enrolment, Hospital Assessment, Quotation, Financing, Controlled Disbursement, Treatment & Repayment) must load directly in a fresh browser tab without requiring prior navigation or crashing on missing state.
2. **No dead-end buttons:** Every primary CTA, secondary button, back chevron, and bottom-tab item links to a valid dedicated route.
3. **Mobile frame shell integrity:** On desktop (`≥ 640px`), the screen renders inside the `390 × 844` mobile frame with status bar, sticky bottom CTA/tab bar, and Prototype Navigator sidebar. On mobile viewports (`< 640px`), it adapts cleanly to full viewport width with no horizontal scroll.

### Gate 4 — Design System & Token Compliance Audit
Cross-check changed components against [04-DESIGN-SYSTEM.md](./04-DESIGN-SYSTEM.md):
1. **No raw hex codes** (`#...`) in component files — all colours use CSS custom properties from `tokens.css`.
2. **Contrast rules enforced:**
   - Never white text on `teal-400` (`#04C5C4`) — always `navy-900` (`#081161`) text on teal fills (`7.75:1`).
   - Never `teal-400` or `gold-400` as body text on white — use `teal-700` (`#006A69`) or `gold-700` (`#775405`).
3. **Mobile typography & touch targets:** Uses the mobile type scale (`app-display` through `app-caption`), form inputs `≥ 16px`, `tabular-nums` on all Naira (`₦`) amounts and Enrollee IDs (`PH-2026-000142`), and `≥ 48×48px` touch targets.
4. **Button discipline:** Maximum one Primary (`navy-900`) button in the sticky bottom bar per screen; verb-first sentence-case labels.

### Gate 5 — Empathy, Copy & Domain Accuracy Audit
Cross-check all user-visible text against [01-PROJECT-OVERVIEW.md](./01-PROJECT-OVERVIEW.md), [02-PROCESS-FLOW.md](./02-PROCESS-FLOW.md), and Design System §13:
1. **Controlled account accuracy:** Approved funds (`D02` `/disbursement/controlled-account/`) are explicitly shown as **purpose-bound and locked solely for paying the pre-qualified hospital directly** — never as a withdrawable cash balance.
2. **Role boundary disclaimer present** on assessment, quotation, and underwriting screens: *"Clinical decisions stay with the hospital. Credit decisions stay with the bank."*
3. **Compassionate unhappy paths:** `/eligibility/not-eligible/` and `/financing/not-approved/` use warm neutral styling (`neutral-100` / `gold-50`) and supportive copy — **never** red (`danger`) or words like "Rejected / Failed / Denied".
4. **Inclusive language:** Supports both **individuals and couples** (including a clear "Skip partner details" path on `/enrol/partner-details/`).
5. **Sample figures labelled:** All prototype Naira amounts, hospital names, and tenor terms carry a subtle *"Sample / Illustrative"* indicator.

### Gate 6 — Accessibility (WCAG 2.2 AA)
1. Keyboard navigation works through the Prototype Navigator and inside the mobile screen with a visible `:focus-visible` ring (`--shadow-focus`).
2. All form controls have visible labels, programmatic associations, and helpful error recovery text.
3. `prefers-reduced-motion: reduce` disables slide animations cleanly.

### Gate 7 — Documentation & Session Log Sync
1. [SESSION-LOG.md](./SESSION-LOG.md) has been appended with an entry describing what changed, why, files touched, and verification results.
2. [STEP-BY-STEP.md](./STEP-BY-STEP.md) reflects the updated checkbox status and next step.
3. If any shared token, process step, or brand asset changed, the identical update was applied to `../web/docs/`.

---

## 4. Required Pre-Deploy Review Report (Agent Output Template)

Before running `git push`, the agent must output (or record in `SESSION-LOG.md`) a concise review block:

```markdown
### Pre-Deployment Code Review — Project-Hope-Application-Prototype
- **Commit Author:** Bukola Olapade <benjaminolapade@gmail.com> (verified)
- **Target Branch / Remote:** `main` → `https://github.com/De-ORaCle/Project-Hope-Application-Prototype.git`
- **Build & Checks:** lint ✅ | typecheck ✅ | build (all dedicated screen routes exported) ✅
- **Deep-Link & Mobile Frame Audit:** standalone URL load ✅ | no dead-end CTAs ✅ | 390×844 shell & mobile responsive ✅
- **Design System Compliance:** tokens only ✅ | contrast pairs verified ✅ | 48px touch targets ✅
- **Empathy & Domain Copy:** controlled-account lock clear ✅ | hospital/bank disclaimer ✅ | no alarm-red on declines ✅
- **Docs Updated:** `SESSION-LOG.md` ✅ | `STEP-BY-STEP.md` ✅
```

---

## 5. Step-by-Step Deployment Commands

```powershell
# 1. Enter the app prototype repository root
cd "c:\Users\DELL\OneDrive\Documents\Web Projects\Vestitude Projects\Project HOPE\app"

# 2. Enforce author identity
git config user.name "Bukola Olapade"
git config user.email "benjaminolapade@gmail.com"

# 3. Run quality gates (once app is scaffolded)
npm run lint ; npm run typecheck ; npm run build

# 4. Stage and inspect diff
git add -A
git status
git diff --staged --stat

# 5. Commit with Conventional Commit message
git commit -m "feat: <concise summary of change>"

# 6. Verify commit author before pushing
git log -1 --format="Author: %an <%ae> | Committer: %cn <%ce>"

# 7. Push to GitHub
git push -u origin main
```

---

## 6. Post-Deployment Verification & Rollback

1. **Verify deep links on live URL:** After GitHub Actions (`deploy.yml`) finishes, test loading at least 5 deep links directly in a fresh browser tab (`/splash/`, `/enrol/enrollee-id-issued/`, `/treatment-plan/quotation/`, `/disbursement/controlled-account/`, `/repayments/schedule/`).
2. **Rollback procedure:** If a regression reaches `main`, revert cleanly using `git revert <commit-sha>` (authored as `Bukola Olapade <benjaminolapade@gmail.com>`) and push immediately — never force-push (`git push --force`) to `main`.
