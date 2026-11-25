# 05 — Brand & Interim Logo

> **Status:** Interim (v0.1) · **Last updated:** 2026-11-24 · Identical in `web/docs` and `app/docs`.
> ProjectHope does **not** have an official logo yet. The assets below are a **placeholder identity** built on Vestitude colours so the builds look finished. When an official logo arrives, replace files in `docs/assets/brand/` (keep the same filenames) and log it in `SESSION-LOG.md`.

---

## 1. Brand architecture

- **ProjectHope** is the patient-facing programme brand.
- **Vestitude Partners Limited** is the operator/endorser → always credited as *"A Vestitude Partners initiative"* (footer, splash screen, About page).
- Slogan: **Financing New Beginnings** (always this exact wording, title case).
- Brand promise (from pitch): **Controlled · Traceable · Impactful.**

## 2. Interim logo concept

**"A sunrise held in the V."** The two blades of the Vestitude **V** (teal left, navy right — exactly as in the Vestitude mark) cradle a **gold rising sun** beneath a thin **hope arc**. Read together it also suggests a person with arms raised / an embrace.

- **V blades** → heritage & backing of Vestitude (controlled, trustworthy).
- **Gold sun** → a new beginning, new life (impactful). Gold is taken from the ProjectHope concept artwork in the Product Development document.
- **Hope arc** → the arc motif from that concept wordmark; protection and promise.
- **Wordmark** → "Project" in Vestitude Navy + "Hope" in teal, set in **Fraunces** (soft serif, echoing the concept wordmark); tagline in **Plus Jakarta Sans** bold caps, letter-spaced.

> [!NOTE]
> The Product Development doc contains an earlier **concept wordmark** (serif "ProjectHope" with a gold mother-and-child "O" and a gold arc). Our interim logo keeps its spirit (serif + teal "Hope" + gold arc) but simplifies it into a scalable, app-icon-friendly mark tied to the Vestitude V. The client may prefer to finalise that concept instead — **confirm with Vestitude**.

## 3. Files (`docs/assets/brand/`)

| File | Use |
|---|---|
| `projecthope-mark.svg` | Symbol only — app icon, favicon, avatar, small spaces |
| `projecthope-mark-reversed.svg` | Symbol on navy tile — app icon / splash / dark UI |
| `projecthope-mark-mono.svg` | Single-colour navy — print, watermarks, fax-quality docs |
| `projecthope-logo-horizontal.svg` | Primary lockup on light backgrounds |
| `projecthope-logo-horizontal-reversed.svg` | Primary lockup on navy backgrounds |
| `favicon.svg` | Copy of the mark for `<link rel="icon">` |

> [!IMPORTANT]
> The wordmark SVGs use live `<text>` with the Fraunces / Plus Jakarta Sans font stacks. In production, either load those fonts on the page or **convert text to outlines** (e.g. in Figma) so the logo renders identically everywhere. Generate PNG app icons (1024, 512, 192, 180, 32) from the mark during the build step.

## 4. Colour versions

| Version | Background | Mark | "Project" | "Hope" | Tagline |
|---|---|---|---|---|---|
| Full colour (primary) | White / neutral-50 / gold-50 | Teal + Navy + Gold-400 | `#081161` | `#008787` (teal-600) | `#081161` |
| Reversed | Navy-900 / `--gradient-hope` | Teal + White + Gold-300 | `#FFFFFF` | `#04C5C4` | `#B3C4EB` |
| Mono dark | Any light | Navy-900 | Navy-900 | Navy-900 | Navy-900 |
| Mono light | Any dark/photo | White | White | White | White |

Never place the full-colour logo on teal, gold or busy photography — use mono light/dark.

## 5. Clear space & minimum size

- **Clear space:** at least the diameter of the gold sun (≈ ¼ of mark height) on all sides.
- **Minimum size:** horizontal lockup **120px** wide (digital) / 30mm (print); mark alone **24px** (favicon may be 16px using the mark without the arc if needed).
- Tagline may be dropped below **160px** lockup width.

## 6. Don'ts

- Don't recolour outside the versions above, add gradients/shadows to the logo, stretch, rotate, outline, or re-typeset the wordmark.
- Don't separate the gold sun from the V.
- Don't place the ProjectHope logo larger than ~1.5× the Vestitude logo when co-branding on partner materials (Vestitude is the endorser, ProjectHope is the hero on patient-facing surfaces).

## 7. Co-branding with Vestitude

- Footer / About / splash: *"A Vestitude Partners initiative"* + Vestitude logo (use the official Vestitude assets from `pre-build context/Vestitude Logo-2.pdf`; reversed white version on navy).
- Separate the two logos with a 1px divider (`neutral-300` on light / white 24% on dark) and clear space equal to the ProjectHope clear space.
- Partner bank / hospital logos appear **only** once approved by Vestitude; until then use neutral placeholders ("Partner bank", "Pre-qualified hospital").

## 8. App icon

- Use `projecthope-mark-reversed.svg` (navy tile, white/teal V, gold sun). iOS corner radius is applied by the OS — export a square.
- Splash: `--gradient-hope` background, centred reversed mark (96px), wordmark below, "A Vestitude Partners initiative" at the bottom.
