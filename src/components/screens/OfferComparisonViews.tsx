"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../shell/MobileFrameShell";
import { AppScreenRoute } from "../../data/screensRegistry";
import { SAMPLE_IVF_QUOTATION } from "../../content/siteData";
import { calculateMonthlyEMI, formatNaira } from "../../lib/format";
import { Button } from "../ui/Button";
import {
  VestitudeGovernanceSeal,
  VestitudeLockup,
} from "../brand/VestitudeTrustMarks";
import {
  Building2,
  Check,
  ChevronLeft,
  CreditCard,
  FileCheck2,
  Landmark,
  Lock,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";

interface MatrixRow {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  colA: boolean;
  colB: boolean;
}

interface SheetCardOption {
  id: "A" | "B";
  badge?: string;
  periodLabel: string;
  bigValue: string;
  footerLabel: string;
}

interface ComparisonPageConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  promptLabel: string;
  colALabel: string;
  colBLabel: string;
  rows: MatrixRow[];
  bannerTitle: string;
  bannerSubtitle: string;
  bannerBadge: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  sheetTriggerLabel: string;
  sheetTitle: string;
  sheetSubtitle: string;
  sheetOptions: [SheetCardOption, SheetCardOption];
  sheetTerms: string;
  sheetIcon: React.ReactNode;
}

export function isOfferComparisonRoute(route: string): boolean {
  return (
    route === "/financing/select-bank/" ||
    route === "/financing/reapply/alt-bank/" ||
    route === "/financing/application/" ||
    route === "/financing/repayment-method/" ||
    route === "/financing/status/" ||
    route === "/financing/offer/"
  );
}

export function OfferComparisonView({ screen }: { screen: AppScreenRoute }) {
  const route = screen.route;
  const [selectedCol, setSelectedCol] = useState<"A" | "B">("B");
  const [sheetOpen, setSheetOpen] = useState(false);

  const principal = Math.round(SAMPLE_IVF_QUOTATION.totalAmount * 0.8);
  const emi12 = calculateMonthlyEMI(principal, 12, 18);
  const emi18 = calculateMonthlyEMI(principal, 18, 18);

  const configs: Record<string, ComparisonPageConfig> = {
    "/financing/select-bank/": {
      eyebrow: "PARTNER FINANCIER",
      title: "Select Partner Bank",
      subtitle: "Compare healthcare financing rates and direct hospital escrow speed.",
      promptLabel: "Compare partner bank terms",
      colALabel: "Bank B",
      colBLabel: "Partner A",
      rows: [
        {
          icon: <Landmark className="w-4 h-4" />,
          title: "Controlled Escrow Account",
          subtitle: "Funds locked solely for hospital settlement",
          colA: true,
          colB: true,
        },
        {
          icon: <Sparkles className="w-4 h-4" />,
          title: "18.0% Indicative Rate",
          subtitle: "Lower monthly repayment across 6–24 mos",
          colA: false,
          colB: true,
        },
        {
          icon: <FileCheck2 className="w-4 h-4" />,
          title: "Instant Quote Sync",
          subtitle: "Same-day QT-AFRH verification & review",
          colA: false,
          colB: true,
        },
        {
          icon: <Wallet className="w-4 h-4" />,
          title: "Up to 24-Month Tenor",
          subtitle: "Flexible monthly repayment comfort",
          colA: true,
          colB: true,
        },
        {
          icon: <ShieldCheck className="w-4 h-4" />,
          title: "Zero Cash Diversion",
          subtitle: "Direct clinic transfer with Remittance Advice",
          colA: true,
          colB: true,
        },
      ],
      bannerTitle: selectedCol === "B" ? "Licensed Partner Bank A" : "Partner Bank B",
      bannerSubtitle:
        selectedCol === "B"
          ? `Indicative 18.0% p.a. · ${formatNaira(emi18)}/mo`
          : `Indicative 19.0% p.a. · Up to 24 months`,
      bannerBadge: selectedCol === "B" ? "Primary" : "Alt Bank",
      primaryCtaLabel: "Continue with Selected Bank",
      primaryCtaHref: screen.primaryCtaRoute,
      sheetTriggerLabel: "Compare Bank Options",
      sheetTitle: "Partner Banks",
      sheetSubtitle: "Save on monthly EMI with our primary escrow partner",
      sheetOptions: [
        {
          id: "A",
          periodLabel: "Partner Bank B",
          bigValue: "19.0%",
          footerLabel: "24 mos max tenor",
        },
        {
          id: "B",
          badge: "Best Rate",
          periodLabel: "Partner Bank A",
          bigValue: "18.0%",
          footerLabel: `${formatNaira(emi18)} /mo`,
        },
      ],
      sheetTerms:
        "Partner bank independently underwrites credit and sets final pricing. Clinical decisions stay with the hospital.",
      sheetIcon: <Landmark className="w-4 h-4 text-navy-900" />,
    },

    "/financing/application/": {
      eyebrow: "CREDIT DOSSIER",
      title: "Credit Application",
      subtitle: "Strengthen underwriting with employment & spouse income data.",
      promptLabel: "Choose application profile",
      colALabel: "Solo",
      colBLabel: "Co-Borrower",
      rows: [
        {
          icon: <Building2 className="w-4 h-4" />,
          title: "Employer Verified",
          subtitle: "Atlantic Energy & Infrastructure Ltd",
          colA: true,
          colB: true,
        },
        {
          icon: <Wallet className="w-4 h-4" />,
          title: "Primary Net Inflow",
          subtitle: "₦780,000 monthly verified salary",
          colA: true,
          colB: true,
        },
        {
          icon: <Sparkles className="w-4 h-4" />,
          title: "Spouse Income Linked",
          subtitle: "Tunde Okafor · +₦620,000 monthly net",
          colA: false,
          colB: true,
        },
        {
          icon: <ShieldCheck className="w-4 h-4" />,
          title: "Lower DTI Ratio (21.4%)",
          subtitle: "Higher underwriting comfort score",
          colA: false,
          colB: true,
        },
        {
          icon: <FileCheck2 className="w-4 h-4" />,
          title: "Hospital Quote Linked",
          subtitle: "QT-AFRH-2026-0891 attached",
          colA: true,
          colB: true,
        },
      ],
      bannerTitle:
        selectedCol === "B" ? "Household Net: ₦1,400,000" : "Solo Net: ₦780,000",
      bannerSubtitle:
        selectedCol === "B"
          ? "Primary + Spouse co-borrower · DTI 21.4%"
          : "Primary applicant profile only",
      bannerBadge: selectedCol === "B" ? "Higher Fit" : "Solo",
      primaryCtaLabel: "Proceed to Upload Statements",
      primaryCtaHref: screen.primaryCtaRoute,
      sheetTriggerLabel: "Compare Solo vs Co-Borrower",
      sheetTitle: "Income Profile",
      sheetSubtitle: "Combine household inflows to improve affordability comfort",
      sheetOptions: [
        {
          id: "A",
          periodLabel: "Individual",
          bigValue: "₦780k",
          footerLabel: "Monthly net inflow",
        },
        {
          id: "B",
          badge: "Recommended",
          periodLabel: "Co-Borrower",
          bigValue: "₦1.40M",
          footerLabel: "21.4% DTI ratio",
        },
      ],
      sheetTerms:
        "Both applicant and co-borrower inflows are assessed confidentially by the partner bank underwriting team.",
      sheetIcon: <Building2 className="w-4 h-4 text-navy-900" />,
    },

    "/financing/repayment-method/": {
      eyebrow: "REPAYMENT MANDATE",
      title: "Repayment Method",
      subtitle: "Pick how your monthly instalments are collected smoothly.",
      promptLabel: "Choose the right rail for you",
      colALabel: "Payroll",
      colBLabel: "Direct Debit",
      rows: [
        {
          icon: <CreditCard className="w-4 h-4" />,
          title: "NIBSS / Remita Auto-Debit",
          subtitle: "Works with any Nigerian salary bank",
          colA: false,
          colB: true,
        },
        {
          icon: <Building2 className="w-4 h-4" />,
          title: "Employer Payroll Deduction",
          subtitle: "Requires enrolled corporate HR link",
          colA: true,
          colB: false,
        },
        {
          icon: <Wallet className="w-4 h-4" />,
          title: "Flexible Payday Alignment",
          subtitle: "Debits on the 28th of each month",
          colA: true,
          colB: true,
        },
        {
          icon: <Sparkles className="w-4 h-4" />,
          title: "Zero Early-Pay Penalty",
          subtitle: "Reduce principal early anytime",
          colA: true,
          colB: true,
        },
        {
          icon: <ShieldCheck className="w-4 h-4" />,
          title: "Auto-Reconciled Receipts",
          subtitle: "Certified statement updates in-app",
          colA: true,
          colB: true,
        },
      ],
      bannerTitle:
        selectedCol === "B" ? "NIBSS Direct Debit" : "Salary Deduction",
      bannerSubtitle:
        selectedCol === "B"
          ? `Licensed Partner Bank · 0129481920 · ${formatNaira(emi18)}/mo`
          : `Corporate payroll source · ${formatNaira(emi18)}/mo`,
      bannerBadge: selectedCol === "B" ? "Instant" : "HR Link",
      primaryCtaLabel: "Confirm & Review Dossier",
      primaryCtaHref: screen.primaryCtaRoute,
      sheetTriggerLabel: "Compare Repayment Rails",
      sheetTitle: "Repayment Rail",
      sheetSubtitle: "Automated monthly servicing with zero missed due dates",
      sheetOptions: [
        {
          id: "A",
          periodLabel: "Employer Rail",
          bigValue: "Payroll",
          footerLabel: "Source deduction",
        },
        {
          id: "B",
          badge: "Fast Setup",
          periodLabel: "NIBSS e-Mandate",
          bigValue: "Auto",
          footerLabel: "Any bank account",
        },
      ],
      sheetTerms:
        "Direct debit mandates are encrypted via NIBSS and can be updated anytime from your Repayments Hub.",
      sheetIcon: <CreditCard className="w-4 h-4 text-navy-900" />,
    },

    "/financing/status/": {
      eyebrow: "CREDIT DECISION",
      title: "Underwriting Status",
      subtitle: "Live partner bank checks completed on your dossier.",
      promptLabel: "Underwriting verification matrix",
      colALabel: "Required",
      colBLabel: "Verified",
      rows: [
        {
          icon: <FileCheck2 className="w-4 h-4" />,
          title: "6-Month Bank Statements",
          subtitle: "Consistent monthly salary inflows",
          colA: true,
          colB: true,
        },
        {
          icon: <ShieldCheck className="w-4 h-4" />,
          title: "CRC / FirstCentral Bureau",
          subtitle: "Clean performing credit history",
          colA: true,
          colB: true,
        },
        {
          icon: <Wallet className="w-4 h-4" />,
          title: "DTI Affordability Check",
          subtitle: "21.4% well within comfort band",
          colA: true,
          colB: true,
        },
        {
          icon: <Sparkles className="w-4 h-4" />,
          title: "Vestitude Quote Audit",
          subtitle: "QT-AFRH-2026-0891 verified valid",
          colA: true,
          colB: true,
        },
        {
          icon: <Lock className="w-4 h-4" />,
          title: "Escrow Account Ready",
          subtitle: "Locked to Lagos Fertility Centre",
          colA: true,
          colB: true,
        },
      ],
      bannerTitle: "Credit Decision: Approved",
      bannerSubtitle: `Approved facility ${formatNaira(principal)} · Ready to review offer`,
      bannerBadge: "Passed 5/5",
      primaryCtaLabel: "View Bank Offer Letter",
      primaryCtaHref: "/financing/offer/",
      sheetTriggerLabel: "Inspect Outcome & Alternatives",
      sheetTitle: "Decision Paths",
      sheetSubtitle: "Your dossier is approved; preview remediation option if needed",
      sheetOptions: [
        {
          id: "A",
          periodLabel: "If High DTI",
          bigValue: "Re-Apply",
          footerLabel: "Co-borrower path",
        },
        {
          id: "B",
          badge: "Approved",
          periodLabel: "Facility Ready",
          bigValue: formatNaira(principal),
          footerLabel: "21.4% DTI passed",
        },
      ],
      sheetTerms:
        "Partner bank holds final underwriting authority. If a dossier needs adjustment, supportive co-borrower paths are available.",
      sheetIcon: <ShieldCheck className="w-4 h-4 text-navy-900" />,
    },

    "/financing/offer/": {
      eyebrow: "OFFER REF · OFF-PRV-2026-441",
      title: "Bank Offer Letter",
      subtitle: "Purpose-bound fertility treatment facility ready for e-sign.",
      promptLabel: "Choose the right tenor for you",
      colALabel: "12 Mos",
      colBLabel: "18 Mos",
      rows: [
        {
          icon: <Landmark className="w-4 h-4" />,
          title: "Approved Facility Principal",
          subtitle: `${formatNaira(principal)} to controlled escrow`,
          colA: true,
          colB: true,
        },
        {
          icon: <Lock className="w-4 h-4" />,
          title: "Direct Hospital Settlement",
          subtitle: "Paid strictly to Lagos Fertility Centre",
          colA: true,
          colB: true,
        },
        {
          icon: <Sparkles className="w-4 h-4" />,
          title: "Lower Monthly EMI",
          subtitle: `${formatNaira(emi18)}/mo vs ${formatNaira(emi12)}/mo`,
          colA: false,
          colB: true,
        },
        {
          icon: <Wallet className="w-4 h-4" />,
          title: "Zero Early-Settlement Fee",
          subtitle: "Pay down principal early anytime",
          colA: true,
          colB: true,
        },
        {
          icon: <FileCheck2 className="w-4 h-4" />,
          title: "60-Day Quotation Protection",
          subtitle: "Locked treatment pricing guaranteed",
          colA: true,
          colB: true,
        },
      ],
      bannerTitle:
        selectedCol === "B"
          ? `${formatNaira(emi18)} / month`
          : `${formatNaira(emi12)} / month`,
      bannerSubtitle:
        selectedCol === "B"
          ? `18-month tenor · ${formatNaira(principal)} facility`
          : `12-month tenor · ${formatNaira(principal)} facility`,
      bannerBadge: selectedCol === "B" ? "Lower EMI" : "Faster",
      primaryCtaLabel: "Accept & E-Sign Offer",
      primaryCtaHref: "/financing/e-sign/",
      sheetTriggerLabel: "Compare 12m vs 18m Offer",
      sheetTitle: "Facility Offer",
      sheetSubtitle: "Lower your monthly EMI by 30% with the 18-month plan",
      sheetOptions: [
        {
          id: "A",
          periodLabel: "12 months",
          bigValue: formatNaira(emi12),
          footerLabel: "Per month · 18% p.a.",
        },
        {
          id: "B",
          badge: "Lower EMI",
          periodLabel: "18 months",
          bigValue: formatNaira(emi18),
          footerLabel: "Per month · 18% p.a.",
        },
      ],
      sheetTerms:
        "Purpose-bound facility disburses solely into your Controlled Escrow Account for hospital settlement. Terms & Privacy apply.",
      sheetIcon: <FileCheck2 className="w-4 h-4 text-navy-900" />,
    },
  };

  // Fallback /financing/reapply/alt-bank/ to select-bank config with alt-bank primary CTA
  const activeConfig =
    route === "/financing/reapply/alt-bank/"
      ? {
          ...configs["/financing/select-bank/"],
          eyebrow: "RE-APPLICATION · OPTION C",
          title: "Alternative Bank",
          primaryCtaLabel: "Submit to Alternative Bank",
          primaryCtaHref: screen.primaryCtaRoute,
        }
      : configs[route] ?? configs["/financing/offer/"];

  const isOfferLetter = route === "/financing/offer/";
  const isBankSelection =
    route === "/financing/select-bank/" ||
    route === "/financing/reapply/alt-bank/";

  const handleConfirmSheet = () => {
    setSheetOpen(false);
  };

  return (
    <MobileFrameShell screen={screen} hideTopBar cleanWhite>
      <div className="relative flex-1 flex flex-col justify-between overflow-y-auto no-scrollbar -mx-6 -mt-1 -mb-4 px-5 pt-2 pb-4 bg-[linear-gradient(180deg,var(--teal-50)_0%,var(--neutral-0)_38%,var(--teal-100)_76%,var(--teal-300)_100%)]">
        {/* Top Back Button */}
        <div>
          <div className="flex items-center justify-between -ml-2 mb-1">
            <Link
              href={screen.prevRoute || "/financing/"}
              aria-label="Go back"
              className="w-8 h-8 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-0/60 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <span className="text-[10px] font-mono font-bold text-teal-800 bg-neutral-0/75 px-2.5 py-0.5 rounded-full">
              {SAMPLE_IVF_QUOTATION.enrolleeId}
            </span>
          </div>

          {/* Partner Bank Offer Letter Certificate Lockup */}
          {isOfferLetter && (
            <div className="flex justify-center mb-2">
              <VestitudeLockup variant="certificate" tone="light" />
            </div>
          )}

          {/* Centered Eyebrow + Title + Subtitle */}
          <div className="text-center space-y-1 px-2 mb-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-navy-800">
              {activeConfig.eyebrow}
            </p>
            <h1 className="font-display text-[22px] leading-tight font-semibold text-navy-900">
              {activeConfig.title}
            </h1>
            <p className="text-[11px] text-neutral-700 leading-snug max-w-[260px] mx-auto">
              {activeConfig.subtitle}
            </p>
          </div>

          {/* Column Header Row */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-teal-200/70">
            <span className="text-[11px] font-medium text-neutral-600">
              {activeConfig.promptLabel}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedCol("A")}
                className={[
                  "px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors cursor-pointer",
                  selectedCol === "A"
                    ? "bg-teal-200 text-navy-900"
                    : "text-neutral-600 hover:text-navy-900",
                ].join(" ")}
              >
                {activeConfig.colALabel}
              </button>
              <button
                type="button"
                onClick={() => setSelectedCol("B")}
                className={[
                  "px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors cursor-pointer",
                  selectedCol === "B"
                    ? "bg-teal-200 text-navy-900"
                    : "text-neutral-600 hover:text-navy-900",
                ].join(" ")}
              >
                {activeConfig.colBLabel}
              </button>
            </div>
          </div>

          {/* 5 Comparison / Verification Checklist Rows */}
          <div className="divide-y divide-teal-200/40">
            {activeConfig.rows.map((row) => (
              <div
                key={row.title}
                className="py-2.5 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-neutral-0/80 text-navy-800 flex items-center justify-center shrink-0">
                    {row.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold text-navy-900 leading-tight truncate">
                      {row.title}
                    </p>
                    <p className="text-[10px] text-neutral-600 truncate mt-0.5">
                      {row.subtitle}
                    </p>
                  </div>
                </div>

                {/* Two Circular Status Checks (Col A & Col B) */}
                <div className="flex items-center gap-5 pr-1 shrink-0">
                  <span
                    className={[
                      "w-5 h-5 rounded-full flex items-center justify-center",
                      row.colA
                        ? "bg-teal-600 text-neutral-0"
                        : "border border-neutral-400/70 text-neutral-400",
                    ].join(" ")}
                    aria-label={row.colA ? "Included" : "Not included"}
                  >
                    {row.colA ? (
                      <Check className="w-3 h-3 stroke-[3]" />
                    ) : (
                      <X className="w-3 h-3 stroke-[2]" />
                    )}
                  </span>
                  <span
                    className={[
                      "w-5 h-5 rounded-full flex items-center justify-center",
                      row.colB
                        ? "bg-teal-600 text-neutral-0"
                        : "border border-neutral-400/70 text-neutral-400",
                    ].join(" ")}
                    aria-label={row.colB ? "Included" : "Not included"}
                  >
                    {row.colB ? (
                      <Check className="w-3 h-3 stroke-[3]" />
                    ) : (
                      <X className="w-3 h-3 stroke-[2]" />
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {isBankSelection && (
            <VestitudeGovernanceSeal context="bank" compact className="mt-2.5" />
          )}
        </div>

        {/* Bottom Frosted Summary Card + Action CTAs */}
        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="w-full text-left rounded-2xl bg-neutral-0/78 backdrop-blur-sm border border-neutral-0/70 p-3.5 shadow-sm hover:bg-neutral-0/90 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-[14px] font-extrabold text-navy-900 truncate">
                {activeConfig.bannerTitle}
              </p>
              <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[10px] font-bold shrink-0">
                {activeConfig.bannerBadge}
              </span>
            </div>
            <p className="text-[11px] text-neutral-700 mt-0.5">
              {activeConfig.bannerSubtitle}
            </p>
          </button>

          <div className="grid grid-cols-1 gap-1.5">
            <Button
              variant="primary"
              size="md"
              fullWidth
              href={activeConfig.primaryCtaHref}
              className="bg-navy-900 hover:bg-navy-800 shadow-sm"
            >
              {activeConfig.primaryCtaLabel}
            </Button>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="text-[11px] font-bold text-navy-900 hover:underline py-1 text-center cursor-pointer"
            >
              {activeConfig.sheetTriggerLabel}
            </button>
          </div>
        </div>

        {/* ================================================================= */}
        {/* INTERACTIVE BOTTOM SHEET (Right Inspiration Screen Pattern)       */}
        {/* ================================================================= */}
        {sheetOpen && (
          <div className="absolute inset-0 z-30 bg-navy-950/45 flex flex-col justify-end">
            <div className="rounded-t-[28px] bg-[linear-gradient(180deg,var(--neutral-0)_0%,var(--teal-50)_100%)] p-5 pt-3 shadow-2xl space-y-4">
              {/* Sheet Drag Handle & Close */}
              <div className="flex items-center justify-between">
                <span className="w-8" />
                <span className="w-9 h-1 rounded-full bg-neutral-300" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close comparison sheet"
                  className="w-8 h-8 rounded-full bg-neutral-100 text-navy-900 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Icon Badge + Title */}
              <div className="text-center space-y-1.5">
                <div className="inline-flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-teal-200 flex items-center justify-center">
                    {activeConfig.sheetIcon}
                  </span>
                  <h2 className="font-display text-lg font-semibold text-navy-900">
                    {activeConfig.sheetTitle}
                  </h2>
                </div>
                <p className="text-[11px] text-neutral-700 max-w-[250px] mx-auto">
                  {activeConfig.sheetSubtitle}
                </p>
              </div>

              {/* Two Side-by-Side Comparison Cards */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                {activeConfig.sheetOptions.map((opt) => {
                  const isActive = selectedCol === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedCol(opt.id)}
                      className={[
                        "relative rounded-2xl pt-5 flex flex-col justify-between text-center transition-all cursor-pointer",
                        isActive
                          ? "bg-neutral-0 border-2 border-teal-500 shadow-md"
                          : "bg-teal-50/80 border border-teal-200/70 opacity-90",
                      ].join(" ")}
                    >
                      {opt.badge && (
                        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-teal-600 text-neutral-0 text-[10px] font-bold whitespace-nowrap shadow-xs">
                          {opt.badge}
                        </span>
                      )}

                      <div className="px-2 pb-4 space-y-1">
                        <p className="text-[11px] font-medium text-neutral-600">
                          {opt.periodLabel}
                        </p>
                        <p className="text-[19px] font-extrabold text-navy-900 tabular-nums tracking-tight">
                          {opt.bigValue}
                        </p>
                      </div>

                      <div
                        className={[
                          "py-2 px-2 rounded-b-[14px] text-[10px] font-bold",
                          isActive
                            ? "bg-teal-200 text-navy-900"
                            : "bg-teal-100/70 text-neutral-700",
                        ].join(" ")}
                      >
                        {opt.footerLabel}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Terms & Confirm */}
              <div className="space-y-2.5 pt-1">
                <p className="text-[10px] text-neutral-600 text-center leading-relaxed">
                  {activeConfig.sheetTerms}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="soft"
                    size="md"
                    fullWidth
                    onClick={handleConfirmSheet}
                  >
                    Apply Selection
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    fullWidth
                    href={activeConfig.primaryCtaHref}
                    className="bg-navy-900 hover:bg-navy-800"
                  >
                    Continue
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MobileFrameShell>
  );
}
