# 03 — Enrollee Mobile Application User Flow (Exact Figma & Figma Make Transcription)

> **Status:** ✅ **100% VERIFIED AGAINST FIGMA (`Project_HOPE_Mobile_Flow_Native 1`) & FIGMA MAKE (`Vestitude_Project HOPE`)** · **Last updated:** 2026-11-24
> **Title on Board:** `Project HOPE — Enrollee Mobile App User Flow`
> **Subtitle on Board:** `Structured Fertility Treatment Access & Purpose-Bound Financing · Vestitude Partners Limited`
> **Total Nodes:** 91 nodes & 93 connectors across Pre-Dashboard Onboarding/Auth + **6 Core Navigation Hubs**.

---

## 1. Complete Mobile User Flow Diagram (91 Nodes)

```mermaid
flowchart LR
    subgraph Pre["Phase 0: Entry, Onboarding & Auth"]
        Splash["Splash Screen (Brand Intro)"] --> Onb["Onboarding (3 Value Prop Slides)"]
        Onb --> Elig["Eligibility Pre-Check (Preliminary Criteria)"]
        Elig --> Login["Log In (Biometrics / PIN)"]
        Elig --> Signup["Sign Up (BVN / NIN KYC)"]
        Signup --> EID["Enrollee ID Issued (Unique Patient ID)"]
    end

    Login --> Hub1
    EID --> Hub1

    subgraph Spine["Core Navigation Spine (6 Primary Hubs)"]
        Hub1["1. Home / Dashboard (Active Status)"] --> Hub2["2. Clinics & Assessment (Pre-Qualified AFRH)"]
        Hub2 --> Hub3["3. Financing Hub (Bank Underwriting)"]
        Hub3 --> Hub4["4. Care & Treatment (Clinical Journey)"]
        Hub4 --> Hub5["5. Repayments Hub (Loan Servicing)"]
        Hub5 --> Hub6["6. Profile & Settings (Account Management)"]
    end
```

---

## 2. Exact Node-by-Node & Branch Transcription

### PHASE 0 — Entry, Onboarding & Authentication (`Nodes 1–6`)
| Node # | Figma Node ID | Exact Title | Exact Subtitle / Copy | Visual Card Style | Connects To |
|---|---|---|---|---|---|
| 1 | `Splash_Screen` | **Splash Screen** | `Brand Intro` | Standard Card | $\rightarrow$ `Onboarding` |
| 2 | `Onboarding` | **Onboarding** | `3 Value Prop Slides` | Standard Card | $\rightarrow$ `Eligibility_Check` |
| 3 | `Eligibility_Check` | **Eligibility Pre-Check** | `Preliminary Criteria` | Standard Card | Branches to `Log_In` & `Sign_Up` |
| 4 | `Log_In` | **Log In** | `Biometrics / PIN` | Standard Card | $\rightarrow$ `Hub_Home` |
| 5 | `Sign_Up` | **Sign Up** | `BVN / NIN KYC` | Standard Card | $\rightarrow$ `Enrollee_ID` (after Vestitude KYC verification) |
| 6 | `Enrollee_ID` | **Enrollee ID Issued** | `Unique Patient ID` (`HOPE-2026-XXXXX`) | Amber Milestone (`#FFFBEB` / `#D97706`) | $\rightarrow$ `Hub_Home` |

---

### HUB 1 — `Home / Dashboard` (`Active Status` · Navy Hub `#0D2538` · `Nodes 7–17`)
Branches into 5 dashboard modules/views:
1. **Quick ID Pass:**
   - `Home_IDBadge`: **Enrollee ID Badge** — `Quick Access Pass`
2. **5-Stage Programme Stepper (Linear Sequence):**
   - `Home_Stepper`: **Programme Stepper** — `5-Stage Journey`
     - $\rightarrow$ `Step_1`: **1. Enrolled** — `Unique ID Active`
     - $\rightarrow$ `Step_2`: **2. Assessed** — `Itemised Quote`
     - $\rightarrow$ `Step_3`: **3. Underwritten** — `Bank Approved`
     - $\rightarrow$ `Step_4`: **4. Disbursed** — `Controlled Account`
     - $\rightarrow$ `Step_5`: **5. Repaying** — `Treatment Active`
3. **Contextual CTA:**
   - `Home_NextAction`: **Next Action Card** — `Contextual CTA` (Amber Action Card)
4. **Calculator Tool:**
   - `Home_Calculator`: **Loan Calculator** — `Estimate Tenor/EMI`
5. **Concierge Support:**
   - `Home_Concierge`: **Care Concierge** — `Vestitude Support`

---

### HUB 2 — `Clinics & Assessment` (`Pre-Qualified AFRH` · Teal Hub `#005F60` · `Nodes 18–29`)
Branches into 2 horizontal sub-flows:

#### Sub-Flow 2.1 — Clinic Discovery & Consultation Booking (`Nodes 19–24`)
1. `Clinic_Search`: **Search AFRH Clinics** — `Directory & Map`
2. $\rightarrow$ `Clinic_Filters`: **Filters** — `City, State & Scope`
3. $\rightarrow$ `Clinic_Directory`: **Clinic Directory** — `Accredited Centres`
4. $\rightarrow$ `Clinic_Profile`: **Clinic Profile** — `Specialists & Care`
5. $\rightarrow$ `Clinic_Book`: **Book Consultation** — `Select Date & Time`
6. $\rightarrow$ `Clinic_QRPass`: **Appointment Pass** — `Digital QR Check-in` (Amber Milestone Card)

#### Sub-Flow 2.2 — Clinical Assessment & Hospital Quotation (`Nodes 25–29`)
1. `Clinic_Assessment`: **Clinical Assessment** — `Hospital Intake`
2. $\rightarrow$ `Clinic_DiagTests`: **Diagnostic Tests** — `Investigations Run`
3. $\rightarrow$ `Clinic_ItemQuote`: **Itemised Quotation** — `Official Hospital Bill` (verified by Vestitude Operations)
4. $\rightarrow$ `Clinic_ReviewBreak`: **Review Breakdown** — `Drugs, Lab, Procedure`
5. $\rightarrow$ *(Gold CTA Connector)* `Clinic_AcceptApply`: **Accept & Apply** — `Forward to Bank CTA` (Amber Action Card)

---

### HUB 3 — `Financing Hub` (`Bank Underwriting` · Teal Hub `#005F60` · `Nodes 30–51`)
Branches into 3 horizontal sub-flows:

#### Sub-Flow 3.1 — Loan Structuring & Partner Bank Selection (`Nodes 31–33`)
1. `Fin_Customiser`: **Loan Customiser** — `Tenor & Down-Payment`
2. $\rightarrow$ `Fin_Terms`: **Tenor (6-24 Mos)** — `Equity Contribution`
3. $\rightarrow$ `Fin_SelectBank`: **Select Partner Bank** — `Rates & Criteria`

#### Sub-Flow 3.2 — Credit Application & Document Submission (`Nodes 34–38`)
1. `Fin_CreditApp`: **Credit Application** — `Income & Work Data`
2. $\rightarrow$ `Fin_WorkData`: **Employment Info** — `Salary / Business`
3. $\rightarrow$ `Fin_BankDocs`: **Upload Statements** — `Bank Statements / KYC`
4. $\rightarrow$ `Fin_SelectMandate`: **Repayment Method** — `Salary / Direct Debit`
5. $\rightarrow$ `Fin_Submit`: **Submit Application** — `Forward to Underwriting`

#### Sub-Flow 3.3 — Underwriting Decision, Controlled Escrow & Remediation (`Nodes 39–51`)
- `Fin_Status`: **Underwriting Status** — `Credit Decision` (splits into **Approved** vs **Declined**):
- **Branch A — APPROVED (`#10B981` Emerald Green Path, `Nodes 40–45`):**
  1. `Fin_Offer`: **Bank Offer Letter** — `Approved Amount & APR` (Green Approved Card)
  2. $\rightarrow$ `Fin_ESign`: **Accept & E-Sign** — `Digital Loan Contract`
  3. $\rightarrow$ `Fin_MandateAuth`: **Direct Debit Mandate** — `NIBSS / Remita Setup`
  4. $\rightarrow$ `Fin_Escrow`: **Controlled Account** — `Purpose-Bound Funds` (Green Approved Card)
  5. $\rightarrow$ *(Gold CTA Connector)* `Fin_AuthDisburse`: **Authorize Release** — `Direct Hospital Pay CTA` (Amber Action Card — *"Disburse funds directly to hospital - never cash"*)
  6. $\rightarrow$ `Fin_Advice`: **Remittance Advice** — `Funds Settled to Clinic` (Green Approved Card)
- **Branch B — DECLINED & REMEDIATION (`#EF4444` Path, `Nodes 46–51`):**
  1. `Fin_Decline`: **Decline Notice** — `DTI / Affordability Gap`
  2. $\rightarrow$ `Fin_Reapply`: **Re-Apply Options** — `Remediation Paths` (fans out into 3 options):
     - `Fin_Re_Guarantor`: **Option A: Co-Borrower** — `Spouse / Guarantor`
     - `Fin_Re_Adjust`: **Option B: Adjust Tenor** — `Higher Down-Payment`
     - `Fin_Re_AltBank`: **Option C: Alt Bank** — `Second Partner Bank`
  3. $\rightarrow$ *(All 3 converge via Gold Connectors)* `Fin_Re_Submit`: **Re-Submit Application** — `Updated Credit Review` (Amber Action Card)

---

### HUB 4 — `Care & Treatment` (`Clinical Journey` · Teal Hub `#005F60` · `Nodes 52–63`)
Branches into 4 clinical journey sub-flows:

#### Sub-Flow 4.1 — 4-Phase Clinical Treatment Roadmap (`Nodes 53–57`)
1. `Care_Roadmap`: **Treatment Roadmap** — `4 Clinical Phases`
2. $\rightarrow$ `Care_Phase1`: **Phase 1: Stimulation** — `Monitoring & Scans`
3. $\rightarrow$ `Care_Phase2`: **Phase 2: Retrieval** — `Oocyte Collection & ICSI`
4. $\rightarrow$ `Care_Phase3`: **Phase 3: Transfer** — `Embryo Transfer`
5. $\rightarrow$ `Care_Phase4`: **Phase 4: Follow-up** — `Pregnancy Confirmation`

#### Sub-Flow 4.2 — Milestone Logging & QR Verification (`Nodes 58–59`)
1. `Care_Checkin`: **Milestone Check-in** — `Clinic Visit Logging`
2. $\rightarrow$ `Care_QRScan`: **Hospital QR Scan** — `Verify Service Delivery`

#### Sub-Flow 4.3 — Medication Protocol & Dosing Alerts (`Nodes 60–61`)
1. `Care_Medication`: **Medication Protocol** — `Injections & Prescriptions`
2. $\rightarrow$ `Care_Dosing`: **Dosing Reminders** — `Daily Medication Alerts`

#### Sub-Flow 4.4 — Service & Care Quality Reviews (`Nodes 62–63`)
1. `Care_Review`: **Clinic Review** — `Experience Rating`
2. $\rightarrow$ `Care_Feedback`: **Care Feedback** — `Vestitude Care Rating`

---

### HUB 5 — `Repayments Hub` (`Loan Servicing` · Teal Hub `#005F60` · `Nodes 64–76`)
Branches into 5 loan servicing sub-flows:

1. **Sub-Flow 5.1 — Repayment Overview & Next EMI (`Nodes 65–66`):**
   - `Repay_Overview`: **Repayment Overview** — `Loan Balance & Status` $\rightarrow$ `Repay_Balance`: **Loan Balance & EMI** — `Next Due Date & Sum`
2. **Sub-Flow 5.2 — Amortisation Schedule (`Nodes 67–68`):**
   - `Repay_Sched`: **Amortisation Schedule** — `Monthly Repayments` $\rightarrow$ `Repay_Breakdown`: **Monthly Breakdown** — `Principal vs Interest`
3. **Sub-Flow 5.3 — Direct Debit Mandate Management (`Nodes 69–71`):**
   - `Repay_Mandate`: **Payment Mandates** — `Active Direct Debit` $\rightarrow$ `Repay_AutoDebit`: **Auto-Debit Status** — `Salary / NIBSS Mandate` $\rightarrow$ `Repay_UpdateBank`: **Update Mandate Bank** — `Change Payment Source`
4. **Sub-Flow 5.4 — Manual Early Repayment (`Nodes 72–74`):**
   - `Repay_Early`: **Manual Early Payment** — `Pay Down Principal` $\rightarrow$ `Repay_PayMethod`: **Card / Bank Transfer** — `Instant Settlement` $\rightarrow$ `Repay_Receipt`: **Payment Receipt** — `Updated Balance`
5. **Sub-Flow 5.5 — Statement of Account & Certified Export (`Nodes 75–76`):**
   - `Repay_Stmt`: **Statement of Account** — `Full Repayment History` $\rightarrow$ `Repay_DownloadPDF`: **Download PDF** — `Certified Bank Record`

---

### HUB 6 — `Profile & Settings` (`Account Management` · Navy Hub `#0D2538` · `Nodes 77–91`)
Branches into 6 account & security sub-flows:

1. **Sub-Flow 6.1 — Personal Account & Enrollee ID QR Card (`Nodes 78–80`):**
   - `Prof_Account`: **My Account** — `Profile & Bio` $\rightarrow$ `Prof_PersonalInfo`: **Personal Info** — `Contact & Address` $\rightarrow$ `Prof_EnrolleeCard`: **Enrollee ID Card** — `View & Share QR`
2. **Sub-Flow 6.2 — Linked Partner / Co-Borrower Access (`Nodes 81–82`):**
   - `Prof_Partner`: **Linked Partner** — `Spouse / Co-Borrower` $\rightarrow$ `Prof_SpouseAccess`: **Spouse Profile** — `Shared Treatment View`
3. **Sub-Flow 6.3 — Document Vault (`Nodes 83–85`):**
   - `Prof_Vault`: **Document Vault** — `Secure Cloud Records` $\rightarrow$ `Prof_Quotes`: **Hospital Quotations** — `Itemised PDF Archives` $\rightarrow$ `Prof_Contracts`: **Bank Loan Contracts** — `Signed Credit Docs`
4. **Sub-Flow 6.4 — Security, Biometrics & PIN Management (`Nodes 86–88`):**
   - `Prof_Security`: **Security & PIN** — `Access Controls` $\rightarrow$ `Prof_BioToggle`: **Biometric Login** — `Face ID / Touch ID` $\rightarrow$ `Prof_ChangePIN`: **Change 4-Digit PIN** — `Security Credentials`
5. **Sub-Flow 6.5 — Help Centre & Concierge Support (`Nodes 89–90`):**
   - `Prof_Help`: **Support & FAQs** — `Help Centre` $\rightarrow$ `Prof_Helpdesk`: **Vestitude Concierge** — `Live Chat & Hotline`
6. **Sub-Flow 6.6 — Session Termination (`Node 91`):**
   - `Prof_Logout`: **Log Out** — `End Session` (`#0F172A` Dark Slate Card)
