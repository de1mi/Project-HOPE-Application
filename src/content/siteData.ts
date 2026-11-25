export interface ClinicItem {
  slug: string;
  name: string;
  city: string;
  state: string;
  accreditation: string;
  specialties: string[];
  successTrack: string;
  samplePackageRange: string;
  medicalDirector: string;
  isSample: true;
}

export const SAMPLE_AFRH_CLINICS: ClinicItem[] = [
  {
    slug: "lagos-fertility-reproductive-centre",
    name: "Lagos Fertility & Reproductive Centre",
    city: "Victoria Island",
    state: "Lagos",
    accreditation: "AFRH Accredited · Pre-Qualified Partner",
    specialties: ["IVF / ICSI", "Hormonal & Semen Diagnostics", "Cryopreservation", "Embryo Transfer"],
    successTrack: "15+ years clinical track record · Dedicated embryology lab",
    samplePackageRange: "₦2,800,000 – ₦4,200,000",
    medicalDirector: "Dr. Adebayo Bello, FRCOG (Sample)",
    isSample: true,
  },
  {
    slug: "abuja-assisted-conception-hospital",
    name: "Abuja Assisted Conception & Women's Hospital",
    city: "Maitama",
    state: "FCT Abuja",
    accreditation: "AFRH Accredited · Pre-Qualified Partner",
    specialties: ["IVF / ICSI", "IUI", "Male Factor Andrology", "Fibroid & Reproductive Surgery"],
    successTrack: "12+ years clinical track record · Full diagnostics suite",
    samplePackageRange: "₦2,650,000 – ₦3,950,000",
    medicalDirector: "Dr. Halima Danjuma, FWACS (Sample)",
    isSample: true,
  },
  {
    slug: "port-harcourt-specialist-fertility",
    name: "Garden City Specialist Fertility Centre",
    city: "GRA Phase 2",
    state: "Rivers",
    accreditation: "AFRH Accredited · Pre-Qualified Partner",
    specialties: ["IVF / ICSI", "Oocyte & Embryo Cryopreservation", "Endocrine Diagnostics"],
    successTrack: "10+ years clinical track record · Regional referral hub",
    samplePackageRange: "₦2,500,000 – ₦3,750,000",
    medicalDirector: "Dr. Tamuno Briggs, FMCOG (Sample)",
    isSample: true,
  },
  {
    slug: "ibadan-reproductive-health-institute",
    name: "South-West Reproductive Health Institute",
    city: "Bodija",
    state: "Oyo",
    accreditation: "AFRH Accredited · Pre-Qualified Partner",
    specialties: ["IVF / ICSI", "Ovulation Induction", "Diagnostic Laparoscopy"],
    successTrack: "14+ years clinical track record · High patient satisfaction",
    samplePackageRange: "₦2,200,000 – ₦3,400,000",
    medicalDirector: "Prof. Funmilayo Adeyemi (Sample)",
    isSample: true,
  },
];

export interface QuotationLineItem {
  code: string;
  category: "Diagnostics & Labs" | "Medications & Drugs" | "Lab & Procedures";
  title: string;
  description: string;
  amount: number;
}

export const SAMPLE_IVF_QUOTATION: {
  quoteId: string;
  enrolleeId: string;
  enrolleeName: string;
  partnerName: string;
  clinicName: string;
  validDays: number;
  signedBy: string;
  protocol: string;
  items: QuotationLineItem[];
  totalAmount: number;
  isSample: true;
} = {
  quoteId: "QT-AFRH-2026-0891",
  enrolleeId: "HOPE-2026-00142",
  enrolleeName: "Adaeze Okafor",
  partnerName: "Tunde Okafor",
  clinicName: "Lagos Fertility & Reproductive Centre",
  validDays: 60,
  signedBy: "Dr. Adebayo Bello (Medical Director)",
  protocol: "Standard Antagonist IVF / ICSI Cycle + Blastocyst Transfer",
  items: [
    {
      code: "CLN-01",
      category: "Diagnostics & Labs",
      title: "Hormonal Profile, Pelvic Ultrasound & Semen Analysis",
      description: "AMH, FSH, LH, Prolactin, Follicular baseline scans & andrology workup",
      amount: 320000,
    },
    {
      code: "MED-02",
      category: "Medications & Drugs",
      title: "Ovarian Stimulation & Luteal Support Protocol",
      description: "Gonadotropins, GnRH antagonist, trigger injection & progesterone support",
      amount: 1180000,
    },
    {
      code: "LAB-03",
      category: "Lab & Procedures",
      title: "Oocyte Retrieval, ICSI Fertilisation & Embryo Culture",
      description: "Theatre, sedation, micromanipulation (ICSI) & extended blastocyst culture",
      amount: 1450000,
    },
    {
      code: "LAB-04",
      category: "Lab & Procedures",
      title: "Embryo Transfer & 1-Year Cryopreservation",
      description: "Ultrasound-guided embryo transfer, freezing of surplus embryos & beta-hCG test",
      amount: 500000,
    },
  ],
  totalAmount: 3450000,
  isSample: true,
};


export interface WhimsicalFlowNode {
  step: number;
  text: string;
  swimlane: "Enrollee App" | "Hospital Portal" | "Vestitude Operations" | "Providus Bank Core";
  highlight?: "start" | "orange-verify" | "green-quote" | "decision" | "decline" | "purple-escrow" | "end";
  detail: string;
}

export const WHIMSICAL_20_NODE_FLOW: WhimsicalFlowNode[] = [
  {
    step: 1,
    text: "Tap 'Enrol'",
    swimlane: "Enrollee App",
    highlight: "start",
    detail: "Applicant begins enrolment in the ProjectHope mobile app or web portal.",
  },
  {
    step: 2,
    text: "Input KYC details",
    swimlane: "Enrollee App",
    detail: "Captures identity (BVN / NIN), contact, employment/income basics, and optional spouse/co-borrower profile.",
  },
  {
    step: 3,
    text: "Verify KYC documentation",
    swimlane: "Vestitude Operations",
    highlight: "orange-verify",
    detail: "Vestitude Operations performs preliminary KYC & documentation quality assurance before issuing an ID.",
  },
  {
    step: 4,
    text: "Receive Enrollee ID",
    swimlane: "Enrollee App",
    detail: "Unique Patient ID (HOPE-2026-XXXXX) and scannable digital QR pass are issued to the enrollee.",
  },
  {
    step: 5,
    text: "Select hospital",
    swimlane: "Enrollee App",
    detail: "Enrollee chooses an accredited fertility centre from the pre-qualified AFRH directory and books consultation.",
  },
  {
    step: 6,
    text: "Receive referral",
    swimlane: "Hospital Portal",
    detail: "Hospital verifies HOPE-2026-XXXXX at intake, opens a clinical dossier, and runs hormonal/andrology diagnostics.",
  },
  {
    step: 7,
    text: "Upload itemized IVF quotation",
    swimlane: "Hospital Portal",
    highlight: "green-quote",
    detail: "Hospital formulates the IVF/ICSI protocol and uploads an itemised quotation signed by the Medical Director (valid 60 days).",
  },
  {
    step: 8,
    text: "Verify hospital quotation",
    swimlane: "Vestitude Operations",
    highlight: "orange-verify",
    detail: "Vestitude audits the itemised hospital quotation against programme clinical tariff and protocol standards.",
  },
  {
    step: 9,
    text: "Review repayment terms",
    swimlane: "Enrollee App",
    detail: "Enrollee customises tenor (6–24 months) and optional equity contribution (down-payment) to preview monthly EMI.",
  },
  {
    step: 10,
    text: "Accept terms and submit application",
    swimlane: "Enrollee App",
    detail: "Enrollee uploads 6-month bank statements, selects Salary Deduction or NIBSS Direct Debit, and submits for underwriting.",
  },
  {
    step: 11,
    text: "Run credit underwriting",
    swimlane: "Providus Bank Core",
    detail: "Partner bank independently assesses net inflows, CRC/FirstCentral credit bureau checks, and DTI affordability.",
  },
  {
    step: 12,
    text: "Approved?",
    swimlane: "Providus Bank Core",
    highlight: "decision",
    detail: "Independent bank credit decision diamond: branches to Yes (Facility Offer) or No (Decline & Remediation).",
  },
  {
    step: 13,
    text: "Decline and notify enrollee",
    swimlane: "Providus Bank Core",
    highlight: "decline",
    detail: "If declined for DTI/affordability gap, enrollee receives a compassionate notice with 3 Re-Apply Options (Co-Borrower, Adjust Tenor, Alt Bank).",
  },
  {
    step: 14,
    text: "Issue facility offer",
    swimlane: "Providus Bank Core",
    detail: "If approved, the bank issues a digital Offer Letter (Approved Amount & APR) for the enrollee to accept and e-sign.",
  },
  {
    step: 15,
    text: "Open controlled escrow account",
    swimlane: "Providus Bank Core",
    detail: "Bank opens a designated purpose-bound controlled escrow account in the enrollee's name. Forks in parallel to Step 16 and Step 19.",
  },
  {
    step: 16,
    text: "Disburse funds directly to hospital - never cash",
    swimlane: "Enrollee App",
    highlight: "purple-escrow",
    detail: "Enrollee authorises release and Vestitude co-signs (Dual-Authorization). Capital is paid directly to the hospital — never cash to the patient.",
  },
  {
    step: 17,
    text: "Receive funding confirmation",
    swimlane: "Hospital Portal",
    detail: "Hospital receives direct bank credit into its Purpose-Bound Account along with official Remittance Advice proof.",
  },
  {
    step: 18,
    text: "Deliver IVF treatment",
    swimlane: "Hospital Portal",
    detail: "Hospital delivers the 4 clinical phases (1. Stimulation → 2. Retrieval → 3. Embryo Transfer → 4. Follow-up) with QR milestone check-ins.",
  },
  {
    step: 19,
    text: "Activate direct debit repayment",
    swimlane: "Providus Bank Core",
    detail: "In parallel with treatment delivery, automated NIBSS / Remita Direct Debit or Salary Deduction servicing begins.",
  },
  {
    step: 20,
    text: "Monitor operations and repayment",
    swimlane: "Vestitude Operations",
    highlight: "end",
    detail: "Vestitude monitors fund utilisation, clinical service delivery, repayment reconciliation, and ESG women's health impact metrics.",
  },
];

export interface FaqCategory {
  category: string;
  items: { q: string; a: string }[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: "About ProjectHope & Eligibility",
    items: [
      {
        q: "What is ProjectHope — Financing New Beginnings?",
        a: "ProjectHope is a structured fertility treatment access and purpose-bound financing programme designed and operated by Vestitude Partners Limited. It enables eligible individuals and couples to receive fertility treatment at pre-qualified AFRH hospitals immediately, while a partner bank pays the hospital directly and the enrollee repays over 6 to 24 months.",
      },
      {
        q: "Can both individuals and married couples apply?",
        a: "Yes. ProjectHope welcomes both individuals and couples. When applying as a couple, you can link your spouse or partner as a co-borrower to combine household affordability and share clinical journey updates.",
      },
      {
        q: "Does taking the 1-minute Eligibility Pre-Check affect my credit score?",
        a: "No. The preliminary eligibility check on our website or mobile app is completely soft and confidential. A formal credit bureau check (CRC / FirstCentral) is only run by the partner bank after you accept a hospital quotation and formally submit a credit application.",
      },
    ],
  },
  {
    category: "Controlled Account & Direct Hospital Payment",
    items: [
      {
        q: "Will the approved loan money be paid into my personal bank account as cash?",
        a: "No. ProjectHope is purpose-bound healthcare financing, not unrestricted consumer cash credit. Once approved, funds are placed in a designated Controlled Escrow Account and can only be unlocked via Dual-Authorization (your release + Vestitude audit co-sign) to directly credit your chosen pre-qualified fertility hospital.",
      },
      {
        q: "Who decides my medical treatment plan and who decides my loan approval?",
        a: "Clinical decisions stay 100% with your pre-qualified fertility hospital and doctor. Credit underwriting, pricing, and approval decisions stay 100% with the participating partner bank. Vestitude Partners Limited coordinates the ecosystem, vets hospitals, verifies quotations, and monitors service delivery.",
      },
      {
        q: "What happens if my financing application is not approved on the first try?",
        a: "If the partner bank identifies an affordability or debt-to-income (DTI) gap, you are never treated as a failure. Our app and Care Concierge guide you through three structured Remediation Paths: Option A (Add a Spouse/Guarantor Co-Borrower), Option B (Adjust Tenor up to 24 months or increase down-payment), or Option C (Route your dossier to a second Partner Bank).",
      },
    ],
  },
  {
    category: "Pre-Qualified AFRH Hospitals & Repayments",
    items: [
      {
        q: "Which hospitals can I use under ProjectHope?",
        a: "You can choose from any pre-qualified fertility centre in the ProjectHope network. Every participating hospital is vetted in partnership with the Association for Fertility and Reproductive Health (AFRH) across six strict criteria: clinical capacity, embryology infrastructure, track record, specialist capability, accessibility, and regulatory compliance.",
      },
      {
        q: "What fertility procedures are covered in the itemised quotation?",
        a: "Your hospital's official itemised quotation (valid for 60 days) typically covers the complete cycle: hormonal & semen diagnostics, ovarian stimulation medications, egg retrieval, IVF/ICSI lab fertilisation, embryo transfer, and cryopreservation. Phase 2 of our roadmap also extends to related procedures such as fibroid surgery.",
      },
      {
        q: "How do I repay over time, and can I pay off my balance early?",
        a: "Monthly repayments run automatically via an agreed NIBSS / Remita Direct Debit mandate, employer Salary Deduction, or Standing Instruction over 6, 12, 18, or 24 months. You can also make manual early repayments at any time in the Repayments Hub to pay down principal.",
      },
    ],
  },
];
