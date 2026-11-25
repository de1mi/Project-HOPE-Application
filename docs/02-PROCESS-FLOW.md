# 02 — Programme Process Flow & Ecosystem Architecture

> **Status:** ✅ **VERIFIED AGAINST ALL SOURCES** (Whimsical 4-Swimlane Board, `ProjectHope Flow.pdf`, `ProjectHope PRODUCT DEVELOPMENT.docx`, `ProjectHope_Bank_Pitch_.pdf`, and Figma `Vestitude_Project-HOPE_UserFlows`) · **Last updated:** 2026-11-24

---

## 1. The Whimsical 4-Swimlane Process Flow (20 Nodes, 20 Edges)

**Source:** `https://whimsical.com/bukola-s-workspace28/project-hope-Vfh8ejMF9t5WpHQcYJTktY`
The Whimsical board models the entire cross-system operation across **4 vertical swimlanes** (`Enrollee App`, `Hospital Portal`, `Vestitude Operations`, and `Providus Bank Core`):

```mermaid
flowchart TD
    subgraph L1["Swimlane 1: Enrollee App"]
        W01(["1. Tap 'Enrol' (Start - Blue Pill)"])
        W02["2. Input KYC details"]
        W04["4. Receive Enrollee ID"]
        W05["5. Select hospital"]
        W09["9. Review repayment terms"]
        W10["10. Accept terms and submit application"]
        W16["16. Disburse funds directly to hospital - never cash (Purple)"]
    end

    subgraph L2["Swimlane 2: Hospital Portal"]
        W06["6. Receive referral"]
        W07["7. Upload itemized IVF quotation (Green)"]
        W17["17. Receive funding confirmation"]
        W18["18. Deliver IVF treatment"]
    end

    subgraph L3["Swimlane 3: Vestitude Operations"]
        W03["3. Verify KYC documentation (Orange)"]
        W08["8. Verify hospital quotation"]
        W20(["20. Monitor operations and repayment (End - White Pill)"])
    end

    subgraph L4["Swimlane 4: Providus Bank Core"]
        W11["11. Run credit underwriting"]
        W12{"12. Approved?"}
        W13(["13. Decline and notify enrollee (End - Red Pill)"])
        W14["14. Issue facility offer"]
        W15["15. Open controlled escrow account"]
        W19["19. Activate direct debit repayment"]
    end

    W01 --> W02
    W02 --> W03
    W03 --> W04
    W04 --> W05
    W05 --> W06
    W06 --> W07
    W07 --> W08
    W08 --> W09
    W09 --> W10
    W10 --> W11
    W11 --> W12
    W12 -- "No" --> W13
    W12 -- "Yes" --> W14
    W14 --> W15
    W15 --> W16
    W15 --> W19
    W16 --> W17
    W17 --> W18
    W18 --> W20
    W19 --> W20
```

### Exact Whimsical Node & Edge Inventory
| Step | Exact Node Text | Swimlane | Shape & Outline | Outgoing Connection(s) |
|---|---|---|---|---|
| **1** | `Tap 'Enrol'` | `Enrollee App` | Pill (Start), Blue | $\rightarrow$ `2. Input KYC details` |
| **2** | `Input KYC details` | `Enrollee App` | Rectangle, White | $\rightarrow$ `3. Verify KYC documentation` |
| **3** | `Verify KYC documentation` | `Vestitude Operations` | Rectangle, Orange | $\rightarrow$ `4. Receive Enrollee ID` |
| **4** | `Receive Enrollee ID` | `Enrollee App` | Rectangle, White | $\rightarrow$ `5. Select hospital` |
| **5** | `Select hospital` | `Enrollee App` | Rectangle, White | $\rightarrow$ `6. Receive referral` |
| **6** | `Receive referral` | `Hospital Portal` | Rectangle, White | $\rightarrow$ `7. Upload itemized IVF quotation` |
| **7** | `Upload itemized IVF quotation` | `Hospital Portal` | Rectangle, Green | $\rightarrow$ `8. Verify hospital quotation` |
| **8** | `Verify hospital quotation` | `Vestitude Operations` | Rectangle, White | $\rightarrow$ `9. Review repayment terms` |
| **9** | `Review repayment terms` | `Enrollee App` | Rectangle, White | $\rightarrow$ `10. Accept terms and submit application` |
| **10** | `Accept terms and submit application` | `Enrollee App` | Rectangle, White | $\rightarrow$ `11. Run credit underwriting` |
| **11** | `Run credit underwriting` | `Providus Bank Core` | Rectangle, White | $\rightarrow$ `12. Approved?` |
| **12** | `Approved?` | `Providus Bank Core` | Diamond (Decision) | `--[No]--> 13` · `--[Yes]--> 14` |
| **13** | `Decline and notify enrollee` | `Providus Bank Core` | Pill (End), Red | *(End state — triggers Remediation options in Figma App flow)* |
| **14** | `Issue facility offer` | `Providus Bank Core` | Rectangle, White | $\rightarrow$ `15. Open controlled escrow account` |
| **15** | `Open controlled escrow account` | `Providus Bank Core` | Rectangle, White | Forks in parallel to `16` (Enrollee App) and `19` (Providus Bank Core) |
| **16** | `Disburse funds directly to hospital - never cash` | `Enrollee App` | Rectangle, Purple | $\rightarrow$ `17. Receive funding confirmation` |
| **17** | `Receive funding confirmation` | `Hospital Portal` | Rectangle, White | $\rightarrow$ `18. Deliver IVF treatment` |
| **18** | `Deliver IVF treatment` | `Hospital Portal` | Rectangle, White | $\rightarrow$ `20. Monitor operations and repayment` |
| **19** | `Activate direct debit repayment` | `Providus Bank Core` | Rectangle, White | $\rightarrow$ `20. Monitor operations and repayment` |
| **20** | `Monitor operations and repayment` | `Vestitude Operations` | Pill (End), White | *(End state — continuous oversight)* |

---

## 2. Executive & Patient-Facing Summaries of the Flow

- **7-Node Executive Summary (`ProjectHope Flow.pdf`):**
  `Enrollee Registers & Gets Unique ID` $\rightarrow$ `Clinical Assessment at Pre-qualified Hospital` $\rightarrow$ `Hospital Issues Itemized Treatment Quotation` $\rightarrow$ `Providus Bank Independent Underwriting & Approval` $\rightarrow$ `Funds Disbursed to Controlled Account` $\rightarrow$ `Direct Payment to Hospital for Treatment` $\rightarrow$ `Patient Receives Treatment & Repays via Direct Debit/Salary Deduction`
- **Patient-Facing Sentence (`ProjectHope PRODUCT DEVELOPMENT.docx`):**
  `Enrol → Get Assessed → Receive Treatment Plan → Apply for Financing → Bank Pays Approved Hospital → Receive Treatment → Repay Over Time`
- **Compact 5-Stage Programme Stepper (Pitch Deck & Figma Mobile App `Home_Stepper`):**
  1. **`1. Enrolled`** (`Unique ID Active` — `HOPE-2026-XXXXX`)
  2. **`2. Assessed`** (`Itemised Quote`)
  3. **`3. Underwritten`** (`Bank Approved`)
  4. **`4. Disbursed`** (`Controlled Account`)
  5. **`5. Repaying`** (`Treatment Active`)

---

## 3. Enrollee Status Model (18 States across the 5 Core Stepper Stages)

| Stage | Status Code | UI Badge Label | Visual Tone |
|---|---|---|---|
| **0. Pre-Enrol** | `registered` | Preliminary Check | Neutral |
| **0. Pre-Enrol** | `ineligible` | Not Eligible Yet | Warm Neutral |
| **1. Enrolled** | `kyc_verification` | Vestitude KYC Verification | Pending / Amber |
| **1. Enrolled** | `enrolled` | 1. Enrolled (`HOPE-2026-XXXXX`) | Navy / Info |
| **1. Enrolled** | `appointment_booked` | Consultation Booked (QR Pass) | Teal / Accent |
| **2. Assessed** | `in_assessment` | Diagnostics & Labs in Progress | Teal / Accent |
| **2. Assessed** | `quotation_verify` | Vestitude Verifying Quotation | Pending / Amber |
| **2. Assessed** | `quotation_issued` | 2. Assessed — Quote Verified (60d) | Amber Milestone |
| **3. Underwritten** | `underwriting` | Bank Underwriting in Progress | Pending / Amber |
| **3. Underwritten** | `approved_offer` | 3. Underwritten — Facility Offer Issued | Approved / Emerald |
| **3. Underwritten** | `declined_remediation` | Action Needed — Re-Apply Options | Soft Rose / Warm Neutral |
| **4. Disbursed** | `escrow_opened` | 4. Disbursed — Controlled Escrow Opened | Approved / Emerald |
| **4. Disbursed** | `awaiting_dual_auth` | Awaiting Dual-Control Release | Amber Action |
| **4. Disbursed** | `hospital_settled` | Remittance Advice — Hospital Confirmed | Approved / Emerald |
| **5. Repaying** | `treatment_phase_1_4` | 5. Repaying — Delivering IVF (Phases 1–4) | Teal / Accent |
| **5. Repaying** | `direct_debit_active` | Direct Debit Repayment Active | Navy / Info |
| **5. Repaying** | `cycle_completed` | Clinical Cycle Completed | Approved / Emerald |
| **5. Repaying** | `loan_closed` | Financing Fully Repaid | Hope Gold Celebration |
