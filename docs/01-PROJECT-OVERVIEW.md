# 01 — Project Overview: ProjectHope

> **Status:** Living document · **Owner:** Vestitude Partners Limited · **Last updated:** 2026-11-24
> **Source of truth:** `pre-build context/` (Product Development doc, Bank Pitch deck, Flow PDF, Vestitude logo). If anything here conflicts with those files, the source files win — then update this doc and log it in `SESSION-LOG.md`.

> [!CAUTION]
> **Confidential & proprietary.** The ProjectHope concept, business model, programme structure, workflow and branding are the intellectual property of **Vestitude Partners Limited and/or Dr. Rejoice C. Azodo**. Do not reproduce internal business/financing details (bank economics, risk allocation, partner names not yet public) in public-facing copy without approval. See [DEPLOYMENT.md](./DEPLOYMENT.md) → *Confidentiality*.

---

## 1. One-line summary

**ProjectHope — *Financing New Beginnings*** is a structured fertility-treatment access & financing programme that lets eligible individuals and couples get treatment at pre-qualified fertility hospitals **now**, with a partner bank paying the hospital **directly**, and the patient **repaying over time**.

> *Finance the treatment. Pay the hospital directly. Let the patient repay over time.*

## 2. Naming & terms

| Term | Meaning |
|---|---|
| **ProjectHope** | The programme and patient-facing brand. Written as **ProjectHope** in body copy (as in source docs); the stylised wordmark may read **Project HOPE**. |
| **Financing New Beginnings** | The slogan — connects the financial solution to the emotional purpose of fertility treatment. |
| **Enrollee** | A patient, individual or couple who registers for the programme. Receives a **unique Enrollee ID**. |
| **Participating / pre-qualified hospital** | A fertility hospital vetted and onboarded by Vestitude that runs assessment and treatment. |
| **Partner bank / capital partner** | The financial institution that underwrites, finances, disburses and collects repayments. The Flow PDF names **Providus Bank** as the intended partner — treat the name as **not yet public**; UI copy says "partner bank" unless approved. |
| **Vestitude Partners Limited** | Programme architect & operator. Designs, coordinates and runs ProjectHope. |
| **Controlled account** | A designated account in the enrollee's name into which approved funds are disbursed; funds can **only** be released to the approved hospital. |
| **Treatment plan / itemised quotation** | The hospital-issued plan and costed breakdown that financing is tied to. |
| **AFRH** | Association for Fertility and Reproductive Health — Nigeria's umbrella body for fertility centres; Vestitude has access to it. |

## 3. The problem

- **1 in 6** adults globally experience infertility in their lifetime (WHO, 2023).
- **1 in 3** couples in Nigeria — 31.1% 12-month infertility prevalence among eligible couples (national survey data study).
- Treatment exists. **The barrier is paying the full cost upfront.**

Three gaps keep people from treatment:

1. **Insurance gap** — IVF is generally excluded from standard health insurance.
2. **Affordability gap** — treatment is funded largely out of pocket, in large upfront sums.
3. **Financing gap** — treatment spans consultations, investigations, medication, IVF/ICSI, embryo transfer, cryopreservation, sometimes multiple cycles; generic personal loans fit poorly.

## 4. The solution

ProjectHope is **purpose-bound healthcare financing — not unrestricted consumer credit.** Capital is tied to an approved treatment plan and can only be paid to a pre-qualified fertility provider.

**Simple programme flow (the sentence every page should be able to tell):**

> **Enrol → Get Assessed → Receive Treatment Plan → Apply for Financing → Bank Pays Approved Hospital → Receive Treatment → Repay Over Time**

Full detail: [02-PROCESS-FLOW.md](./02-PROCESS-FLOW.md).

## 5. Stakeholders & what each gets

| Stakeholder | Role | What they get |
|---|---|---|
| **Enrollee** (ultimate beneficiary) | Enrols, gets assessed, applies, receives treatment, repays. | Access to vetted providers; an organised diagnosis-to-treatment path; costs spread over time; financial predictability. *Final financing eligibility is always subject to the bank's underwriting.* |
| **Pre-qualified hospitals** | Assess, quote, deliver treatment. **Solely responsible for clinical decisions & outcomes.** | Higher patient conversion; predictable payment; less reliance on instalment plans; structured referral pipeline; better use of infrastructure. Selected on capacity, infrastructure, track record, clinical capability, location/accessibility, regulatory compliance. |
| **Partner bank** | Sets eligibility, underwrites, prices, approves/declines, disburses, collects, manages credit risk. | Lending with a defined use of proceeds; new healthcare-financing product; portfolio growth; interest & fee income; employer & hospital relationships; measurable social impact. |
| **Vestitude Partners** | Programme architect & operator: onboards/evaluates hospitals, runs enrolment, coordinates documents, monitors fund utilisation, maintains data, reporting, monitors service delivery, manages the partnership. | — *Does not replace the hospital's clinical judgement or the bank's credit decision.* |

> **Two lines that must stay true everywhere in the product:**
> **Clinical decisions stay with the hospital. Credit decisions stay with the bank.**

## 6. Risk-control framework (product must reflect these)

| Control | How it shows up in the product |
|---|---|
| Credit risk control | Bank decides eligibility → UI never promises approval. |
| Use-of-funds control | Funds shown as "held for your treatment", never as cash balance to withdraw. |
| Provider control | Only pre-qualified hospitals are listed/selectable. |
| Treatment verification | Financing request is always attached to a hospital quotation. |
| Payment control | Disbursement visualised as Bank → Controlled account → Hospital. |
| Repayment control | Repayment mandate step (salary deduction, direct debit, standing instruction, other bank-approved). |
| Operational oversight | Status timeline / audit trail visible to the enrollee. |

Brand promise from the pitch: **Controlled · Traceable · Impactful.**

## 7. Competitive position

Access Bank's **Maternal Health Service Support (MHSS)** validates demand but is a single bank-led loan product. ProjectHope is a **multi-provider programme platform** with controlled disbursement and an operating partner managing the healthcare side.

## 8. Roadmap (product vision)

| Phase | Scope |
|---|---|
| **1** | Fertility treatment financing — IVF/ICSI & assisted reproduction through pre-qualified centres. *(Current build.)* |
| **2** | High-cost related procedures, e.g. fibroid surgery. |
| **3** | Lifelong family account — continues after birth into a financing account for the child's care and education. |

Design and IA should leave room for Phases 2–3 (e.g. "treatment type" is a field, not hard-coded IVF).

## 9. What we are building

| Deliverable | Repo | Description |
|---|---|---|
| **ProjectHope Web** | https://github.com/De-ORaCle/Project-HOPE-Web (local: `web/`) | A perfect, beautiful, empathetic website for ProjectHope (public site + web journey, per Figma user flows). |
| **ProjectHope App Prototype** | https://github.com/De-ORaCle/Project-Hope-Application-Prototype (local: `app/`) | A web-built prototype showing a **mobile phone screen** that imitates the entire application flow. **No backend.** Every screen has its **own dedicated URL** so loading that link opens that exact screen. |

## 10. Design references

| Reference | Link | Status |
|---|---|---|
| Process flow (Whimsical) | https://whimsical.com/bukola-s-workspace28/project-hope-Vfh8ejMF9t5WpHQcYJTktY | ✅ 100% Captured (4 swimlanes, 20 nodes) — see [02-PROCESS-FLOW.md](./02-PROCESS-FLOW.md) |
| User flows — app & web (Figma Design) | https://www.figma.com/design/JuoNSZB65xZZdkhOlrsd7W/Vestitude_Project-HOPE_UserFlows?node-id=0-1 | ✅ 100% Captured (Mobile App 91 nodes + 3 Stakeholder Web Portals) — see [03-USER-FLOWS.md](./03-USER-FLOWS.md) |
| Design playground (Figma Make) | https://www.figma.com/make/NKO77l9QEyuJj0QwZLsKDe/Design-Playground | ✅ 100% Captured (Interactive SVG Flow Editor & Viewer) — see [SOURCES.md](./SOURCES.md) |
| Vestitude logo & palette | `pre-build context/Vestitude Logo-2.pdf` | ✅ Captured in [04-DESIGN-SYSTEM.md](./04-DESIGN-SYSTEM.md) |
