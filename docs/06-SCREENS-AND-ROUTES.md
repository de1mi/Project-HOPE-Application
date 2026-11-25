# 06 — Dedicated Screen Directory & Route Map (App Prototype)

> **Status:** ✅ **100% ALIGNED WITH FIGMA (`Project_HOPE_Mobile_Flow_Native 1`) & FIGMA MAKE (`Vestitude_Project HOPE`)** · **Last updated:** 2026-11-24
> **Core Rule:** The Application Prototype has **no backend**, and **every screen/node in the Figma flow has its own dedicated URL**. Loading any URL below directly in a browser must render that exact mobile screen inside the `390 × 844` mobile frame with complete, realistic default data (`HOPE-2026-00142`).

---

## 1. Mapping All 91 Figma Nodes to Dedicated Deep-Linkable Screen URLs

Every node in the Figma diagram (`Nodes 1–91`) is mapped below to its dedicated URL route (`52 dedicated routes` covering all 91 nodes, plus the Prototype Launchpad `/` and Design System `/design-system/`).

### Phase 0 — Entry, Onboarding & Authentication (`Figma Nodes 1–6`)
| Screen ID | Figma Node ID(s) | Dedicated URL Route | Screen Title & Subtitle | Next / Target URL(s) |
|---|---|---|---|---|
| `P00` | — | `/` | **Prototype Launchpad** (Mobile Frame + 91-Node Interactive Flow Switcher) | `/splash/` or any screen |
| `P01` | — | `/design-system/` | **Mobile Design System Showcase** | `/` |
| `S01` | `Splash_Screen` (1) | `/splash/` | **Splash Screen** — `Brand Intro` | `/onboarding/` |
| `S02` | `Onboarding` (2) | `/onboarding/` | **Onboarding** — `3 Value Prop Slides` (Slide 1/2/3 switcher + URL hash/query) | `/eligibility-check/` |
| `S03` | `Eligibility_Check` (3) | `/eligibility-check/` | **Eligibility Pre-Check** — `Preliminary Criteria` | `/login/` or `/signup/` |
| `S04` | `Log_In` (4) | `/login/` | **Log In** — `Biometrics / PIN` | `/home/` |
| `S05` | `Sign_Up` (5) | `/signup/` | **Sign Up** — `BVN / NIN KYC` (with Vestitude KYC verification step) | `/enrollee-id-issued/` |
| `S06` | `Enrollee_ID` (6) | `/enrollee-id-issued/` | **Enrollee ID Issued** — `Unique Patient ID` (`HOPE-2026-00142` QR Pass) | `/home/` |

---

### Hub 1 — `Home / Dashboard` (`Figma Nodes 7–17`)
| Screen ID | Figma Node ID(s) | Dedicated URL Route | Screen Title & Subtitle | Next / Target URL(s) |
|---|---|---|---|---|
| `H01` | `Hub_Home` (7), `Home_NextAction` (15) | `/home/` | **Home / Dashboard** — `Active Status` (includes `Enrollee ID Badge`, 5-Stage `Programme Stepper`, `Next Action Card`, shortcuts) | `/home/id-badge/`, `/home/stepper/`, `/home/calculator/`, `/home/concierge/`, `/clinics/` |
| `H02` | `Home_IDBadge` (8) | `/home/id-badge/` | **Enrollee ID Badge** — `Quick Access Pass` (`HOPE-2026-00142` QR Modal/Screen) | `/home/` |
| `H03` | `Home_Stepper` (9), `Step_1`..`Step_5` (10–14) | `/home/stepper/` | **Programme Stepper** — `5-Stage Journey` (`1. Enrolled` → `2. Assessed` → `3. Underwritten` → `4. Disbursed` → `5. Repaying`) | Tap any stage to preview or advance to `/clinics/` |
| `H04` | `Home_Calculator` (16) | `/home/calculator/` | **Loan Calculator** — `Estimate Tenor/EMI` | `/financing/customiser/` |
| `H05` | `Home_Concierge` (17) | `/home/concierge/` | **Care Concierge** — `Vestitude Support` | `/profile/concierge/` |

---

### Hub 2 — `Clinics & Assessment` (`Pre-Qualified AFRH` · `Figma Nodes 18–29`)
| Screen ID | Figma Node ID(s) | Dedicated URL Route | Screen Title & Subtitle | Next / Target URL(s) |
|---|---|---|---|---|
| `C01` | `Hub_Clinics` (18), `Clinic_Search` (19), `Clinic_Directory` (21) | `/clinics/` | **Clinics & Assessment Hub / Search AFRH Clinics** — `Directory & Map` (`Accredited Centres`) | `/clinics/filters/`, `/clinics/profile/`, `/clinics/assessment/` |
| `C02` | `Clinic_Filters` (20) | `/clinics/filters/` | **Filters** — `City, State & Scope` | `/clinics/` |
| `C03` | `Clinic_Profile` (22) | `/clinics/profile/` | **Clinic Profile** — `Specialists & Care` (Pre-Qualified AFRH Centre) | `/clinics/book/` |
| `C04` | `Clinic_Book` (23) | `/clinics/book/` | **Book Consultation** — `Select Date & Time` | `/clinics/appointment-pass/` |
| `C05` | `Clinic_QRPass` (24) | `/clinics/appointment-pass/` | **Appointment Pass** — `Digital QR Check-in` (Amber Milestone) | `/clinics/assessment/` |
| `C06` | `Clinic_Assessment` (25), `Clinic_DiagTests` (26) | `/clinics/assessment/` | **Clinical Assessment & Diagnostic Tests** — `Hospital Intake` & `Investigations Run` | `/clinics/quotation/` |
| `C07` | `Clinic_ItemQuote` (27), `Clinic_ReviewBreak` (28) | `/clinics/quotation/` | **Itemised Quotation & Review Breakdown** — `Official Hospital Bill` (`Drugs, Lab, Procedure` — verified by Vestitude) | `/clinics/accept-apply/` |
| `C08` | `Clinic_AcceptApply` (29) | `/clinics/accept-apply/` | **Accept & Apply** — `Forward to Bank CTA` (Amber Action Screen) | `/financing/` |

---

### Hub 3 — `Financing Hub` (`Bank Underwriting` · `Figma Nodes 30–51`)
| Screen ID | Figma Node ID(s) | Dedicated URL Route | Screen Title & Subtitle | Next / Target URL(s) |
|---|---|---|---|---|
| `F01` | `Hub_Financing` (30) | `/financing/` | **Financing Hub** — `Bank Underwriting` Overview | `/financing/customiser/`, `/financing/application/`, `/financing/status/` |
| `F02` | `Fin_Customiser` (31), `Fin_Terms` (32) | `/financing/customiser/` | **Loan Customiser** — `Tenor (6-24 Mos)` & `Equity Contribution` (Down-Payment) | `/financing/select-bank/` |
| `F03` | `Fin_SelectBank` (33) | `/financing/select-bank/` | **Select Partner Bank** — `Rates & Criteria` (Providus Bank & Partner Network) | `/financing/application/` |
| `F04` | `Fin_CreditApp` (34), `Fin_WorkData` (35) | `/financing/application/` | **Credit Application & Employment Info** — `Income & Work Data` (`Salary / Business`) | `/financing/documents/` |
| `F05` | `Fin_BankDocs` (36) | `/financing/documents/` | **Upload Statements** — `Bank Statements / KYC` | `/financing/repayment-method/` |
| `F06` | `Fin_SelectMandate` (37) | `/financing/repayment-method/` | **Repayment Method** — `Salary / Direct Debit` | `/financing/submit/` |
| `F07` | `Fin_Submit` (38) | `/financing/submit/` | **Submit Application** — `Forward to Underwriting` | `/financing/status/` |
| `F08` | `Fin_Status` (39) | `/financing/status/` | **Underwriting Status** — `Credit Decision` (Branches to **Approved** or **Declined**) | `/financing/offer/` or `/financing/decline/` |
| `F09` | `Fin_Offer` (40) | `/financing/offer/` | **Bank Offer Letter** — `Approved Amount & APR` (Green Approved State) | `/financing/e-sign/` |
| `F10` | `Fin_ESign` (41) | `/financing/e-sign/` | **Accept & E-Sign** — `Digital Loan Contract` | `/financing/direct-debit-mandate/` |
| `F11` | `Fin_MandateAuth` (42) | `/financing/direct-debit-mandate/` | **Direct Debit Mandate** — `NIBSS / Remita Setup` | `/financing/controlled-account/` |
| `F12` | `Fin_Escrow` (43) | `/financing/controlled-account/` | **Controlled Account** — `Purpose-Bound Funds` (Virtual Escrow locked for clinic) | `/financing/authorize-release/` |
| `F13` | `Fin_AuthDisburse` (44) | `/financing/authorize-release/` | **Authorize Release** — `Direct Hospital Pay CTA` (*"Disburse funds directly to hospital - never cash"*) | `/financing/remittance-advice/` |
| `F14` | `Fin_Advice` (45) | `/financing/remittance-advice/` | **Remittance Advice** — `Funds Settled to Clinic` (Green Approved Receipt) | `/care/` |
| `F15` | `Fin_Decline` (46), `Fin_Reapply` (47) | `/financing/decline/` | **Decline Notice & Re-Apply Options** — `DTI / Affordability Gap` & `Remediation Paths` | `/financing/reapply/co-borrower/`, `/financing/reapply/adjust-tenor/`, `/financing/reapply/alt-bank/` |
| `F16` | `Fin_Re_Guarantor` (48) | `/financing/reapply/co-borrower/` | **Option A: Co-Borrower** — `Spouse / Guarantor` | `/financing/re-submit/` |
| `F17` | `Fin_Re_Adjust` (49) | `/financing/reapply/adjust-tenor/` | **Option B: Adjust Tenor** — `Higher Down-Payment` | `/financing/re-submit/` |
| `F18` | `Fin_Re_AltBank` (50) | `/financing/reapply/alt-bank/` | **Option C: Alt Bank** — `Second Partner Bank` | `/financing/re-submit/` |
| `F19` | `Fin_Re_Submit` (51) | `/financing/re-submit/` | **Re-Submit Application** — `Updated Credit Review` (Amber CTA State) | `/financing/status/` |

---

### Hub 4 — `Care & Treatment` (`Clinical Journey` · `Figma Nodes 52–63`)
| Screen ID | Figma Node ID(s) | Dedicated URL Route | Screen Title & Subtitle | Next / Target URL(s) |
|---|---|---|---|---|
| `T01` | `Hub_Care` (52), `Care_Roadmap` (53), `Care_Phase1..4` (54–57) | `/care/` | **Care & Treatment Hub / Treatment Roadmap** — `4 Clinical Phases` (`Phase 1: Stimulation` → `Phase 2: Retrieval` → `Phase 3: Transfer` → `Phase 4: Follow-up`) | `/care/check-in/`, `/care/medication/`, `/care/review/`, `/repayments/` |
| `T02` | `Care_Checkin` (58), `Care_QRScan` (59) | `/care/check-in/` | **Milestone Check-in & Hospital QR Scan** — `Clinic Visit Logging` & `Verify Service Delivery` | `/care/` |
| `T03` | `Care_Medication` (60), `Care_Dosing` (61) | `/care/medication/` | **Medication Protocol & Dosing Reminders** — `Injections & Prescriptions` & `Daily Medication Alerts` | `/care/` |
| `T04` | `Care_Review` (62), `Care_Feedback` (63) | `/care/review/` | **Clinic Review & Care Feedback** — `Experience Rating` & `Vestitude Care Rating` | `/repayments/` |

---

### Hub 5 — `Repayments Hub` (`Loan Servicing` · `Figma Nodes 64–76`)
| Screen ID | Figma Node ID(s) | Dedicated URL Route | Screen Title & Subtitle | Next / Target URL(s) |
|---|---|---|---|---|
| `R01` | `Hub_Repayments` (64), `Repay_Overview` (65), `Repay_Balance` (66) | `/repayments/` | **Repayments Hub / Overview** — `Loan Balance & EMI` (`Next Due Date & Sum`) | `/repayments/schedule/`, `/repayments/mandates/`, `/repayments/early-payment/`, `/repayments/statement/` |
| `R02` | `Repay_Sched` (67), `Repay_Breakdown` (68) | `/repayments/schedule/` | **Amortisation Schedule & Monthly Breakdown** — `Monthly Repayments` (`Principal vs Interest`) | `/repayments/` |
| `R03` | `Repay_Mandate` (69), `Repay_AutoDebit` (70), `Repay_UpdateBank` (71) | `/repayments/mandates/` | **Payment Mandates & Auto-Debit Status** — `Salary / NIBSS Mandate` & `Update Mandate Bank` | `/repayments/` |
| `R04` | `Repay_Early` (72), `Repay_PayMethod` (73), `Repay_Receipt` (74) | `/repayments/early-payment/` | **Manual Early Payment & Receipt** — `Pay Down Principal` via `Card / Bank Transfer` $\rightarrow$ `Payment Receipt` | `/repayments/statement/` |
| `R05` | `Repay_Stmt` (75), `Repay_DownloadPDF` (76) | `/repayments/statement/` | **Statement of Account & Download PDF** — `Full Repayment History` (`Certified Bank Record`) | `/profile/` |

---

### Hub 6 — `Profile & Settings` (`Account Management` · `Figma Nodes 77–91`)
| Screen ID | Figma Node ID(s) | Dedicated URL Route | Screen Title & Subtitle | Next / Target URL(s) |
|---|---|---|---|---|
| `U01` | `Hub_Profile` (77), `Prof_Account` (78), `Prof_PersonalInfo` (79) | `/profile/` | **Profile & Settings Hub / My Account** — `Personal Info` (`Contact & Address`) | `/profile/enrollee-card/`, `/profile/partner/`, `/profile/vault/`, `/profile/security/`, `/profile/concierge/`, `/logout/` |
| `U02` | `Prof_EnrolleeCard` (80) | `/profile/enrollee-card/` | **Enrollee ID Card** — `View & Share QR` (`HOPE-2026-00142`) | `/profile/` |
| `U03` | `Prof_Partner` (81), `Prof_SpouseAccess` (82) | `/profile/partner/` | **Linked Partner & Spouse Profile** — `Spouse / Co-Borrower` (`Shared Treatment View`) | `/profile/` |
| `U04` | `Prof_Vault` (83), `Prof_Quotes` (84), `Prof_Contracts` (85) | `/profile/vault/` | **Document Vault** — `Hospital Quotations` (`Itemised PDF Archives`) & `Bank Loan Contracts` (`Signed Credit Docs`) | `/profile/` |
| `U05` | `Prof_Security` (86), `Prof_BioToggle` (87), `Prof_ChangePIN` (88) | `/profile/security/` | **Security & PIN** — `Biometric Login` (`Face ID / Touch ID`) & `Change 4-Digit PIN` | `/profile/` |
| `U06` | `Prof_Help` (89), `Prof_Helpdesk` (90) | `/profile/concierge/` | **Support, FAQs & Vestitude Concierge** — `Help Centre` (`Live Chat & Hotline`) | `/profile/` |
| `U07` | `Prof_Logout` (91) | `/logout/` | **Log Out** — `End Session` (`#0F172A` Terminal Card with "Sign Back In" action) | `/login/` |
