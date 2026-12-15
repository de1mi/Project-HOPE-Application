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
  FintechHeader,
  OutlinedField,
  ResultMetricCard,
  SegmentedTabs,
} from "../fintech/FintechPrimitives";
import {
  isOfferComparisonRoute,
  OfferComparisonView,
} from "./OfferComparisonViews";
import { ArrowRight, ChevronRight } from "lucide-react";

export function FinancingHubView({ screen }: { screen: AppScreenRoute }) {
  if (isOfferComparisonRoute(screen.route)) {
    return <OfferComparisonView screen={screen} />;
  }

  return <FinancingStandardView screen={screen} />;
}

function FinancingStandardView({ screen }: { screen: AppScreenRoute }) {
  const route = screen.route;
  const [tab, setTab] = useState<"primary" | "secondary">("primary");

  // Shared interactive financing states
  const [downPercent, setDownPercent] = useState(20);
  const [tenor, setTenor] = useState(18);
  const [rate] = useState(18);
  const [prepayInput, setPrepayInput] = useState("400,000");

  const [selectedBank, setSelectedBank] = useState("Licensed Partner Bank (Primary)");
  const [repayMethod, setRepayMethod] = useState<"Direct Debit" | "Salary Deduction">(
    "Direct Debit"
  );
  const [eSignName, setESignName] = useState("Adaeze Okafor");
  const [eSignAgreed, setESignAgreed] = useState(true);
  const [dualAuthTicked, setDualAuthTicked] = useState(true);
  const [coBorrowerName, setCoBorrowerName] = useState("Tunde Okafor");
  const [coBorrowerIncome, setCoBorrowerIncome] = useState("620,000");

  const quoteTotal = SAMPLE_IVF_QUOTATION.totalAmount;
  const downAmt = Math.round((quoteTotal * downPercent) / 100);
  const principal = quoteTotal - downAmt;
  const emi = calculateMonthlyEMI(principal, tenor, rate);
  const totalInterest = Math.max(0, emi * tenor - principal);

  const prepayVal = Math.min(
    principal,
    Number(prepayInput.replace(/[^0-9]/g, "")) || 400000
  );
  const prepayNewEmi = calculateMonthlyEMI(Math.max(0, principal - prepayVal), tenor, rate);

  const isDeclineOrReapply =
    route === "/financing/decline/" || route.startsWith("/financing/reapply/");

  const handleReset = () => {
    setDownPercent(20);
    setTenor(18);
    setPrepayInput("400,000");
    setSelectedBank("Licensed Partner Bank (Primary)");
    setRepayMethod("Direct Debit");
    setESignName("Adaeze Okafor");
    setTab("primary");
  };

  return (
    <MobileFrameShell
      screen={screen}
      hideTopBar
      cleanWhite
      stickyFooter={
        <div className="space-y-2">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            href={screen.primaryCtaRoute}
            trailingIcon={<ArrowRight className="w-4 h-4" />}
            className="bg-navy-800 hover:bg-navy-900"
          >
            {screen.primaryCtaLabel}
          </Button>
          {screen.secondaryCtaRoute && screen.secondaryCtaLabel && (
            <Button
              variant="soft"
              size="sm"
              fullWidth
              href={screen.secondaryCtaRoute}
            >
              {screen.secondaryCtaLabel}
            </Button>
          )}
        </div>
      }
    >
      <div className="space-y-3.5 pb-2">
        <FintechHeader
          title={screen.title}
          backHref={screen.prevRoute || "/home/"}
          onReset={handleReset}
          historyHref="/home/stepper/"
        />

        {/* F01: Financing Hub Overview */}
        {route === "/financing/" && (
          <>
            <SegmentedTabs
              options={[
                { id: "primary", label: "Facility Summary" },
                { id: "secondary", label: "Journey Steps" },
              ]}
              value={tab}
              onChange={setTab}
            />

            {tab === "primary" ? (
              <>
                <div className="space-y-3 pt-1">
                  <OutlinedField
                    label="Verified Clinic Quote"
                    value={SAMPLE_IVF_QUOTATION.quoteId}
                    badgeText="60-Day Valid"
                    readOnly
                  />
                  <OutlinedField
                    label="Beneficiary AFRH Clinic"
                    value={SAMPLE_IVF_QUOTATION.clinicName}
                    readOnly
                  />
                  <OutlinedField
                    label="Quotation Total"
                    value={formatNaira(quoteTotal)}
                    readOnly
                  />
                  <OutlinedField
                    label="Enrollee ID"
                    value={SAMPLE_IVF_QUOTATION.enrolleeId}
                    badgeText="Stage 2"
                    readOnly
                  />
                </div>

                <ResultMetricCard
                  header="Indicative Purpose-Bound Facility"
                  rows={[
                    [
                      { value: formatNaira(emi), label: "Est. Monthly EMI", tone: "positive" },
                      { value: formatNaira(principal), label: "80% Financed" },
                      { value: `${tenor} mos`, label: "Default Tenor", tone: "accent" },
                    ],
                  ]}
                />
              </>
            ) : (
              <div className="rounded-2xl border border-neutral-200/80 bg-neutral-0 divide-y divide-neutral-100 shadow-[0_6px_22px_rgba(8,17,97,0.05)] overflow-hidden">
                {[
                  { label: "1. Loan Customiser (6–24 Mos)", href: "/financing/customiser/" },
                  { label: "2. Select Partner Bank", href: "/financing/select-bank/" },
                  { label: "3. Credit Application & Income", href: "/financing/application/" },
                  { label: "4. Upload Statements & Docs", href: "/financing/documents/" },
                  { label: "5. Underwriting Status", href: "/financing/status/" },
                  { label: "6. Controlled Escrow & Release", href: "/financing/controlled-account/" },
                ].map((step) => (
                  <Link
                    key={step.href}
                    href={step.href}
                    className="px-4 py-3 flex items-center justify-between text-xs font-semibold text-navy-900 hover:bg-neutral-50"
                  >
                    <span>{step.label}</span>
                    <ChevronRight className="w-4 h-4 text-neutral-400" />
                  </Link>
                ))}
              </div>
            )}
          </>
        )}

        {/* F02 & F17: Loan Customiser / Adjust Tenor */}
        {(route === "/financing/customiser/" ||
          route === "/financing/reapply/adjust-tenor/") && (
          <>
            <SegmentedTabs
              options={[
                { id: "primary", label: "EMI Customiser" },
                { id: "secondary", label: "Early Paydown" },
              ]}
              value={tab}
              onChange={setTab}
            />

            {tab === "primary" ? (
              <>
                <div className="space-y-3 pt-1">
                  <OutlinedField
                    label="Quotation Amount"
                    value={formatNaira(quoteTotal)}
                    readOnly
                  />
                  <OutlinedField
                    label="Indicative Rate %"
                    value={`${rate}.0`}
                    suffix="% p.a."
                    readOnly
                  />

                  <div className="relative rounded-xl border border-neutral-300 bg-neutral-0 px-3.5 py-2.5">
                    <span className="absolute -top-2 left-3 px-1 bg-neutral-0 text-[10px] font-semibold text-neutral-600 leading-none">
                      Equity Down-Payment ({downPercent}%)
                    </span>
                    <div className="grid grid-cols-4 gap-1.5 pt-1">
                      {[10, 20, 30, 40].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => setDownPercent(pct)}
                          className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            downPercent === pct
                              ? "bg-navy-800 text-neutral-0"
                              : "bg-neutral-50 text-navy-900"
                          }`}
                        >
                          {pct}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative rounded-xl border border-neutral-300 bg-neutral-0 px-3.5 py-2.5">
                    <span className="absolute -top-2 left-3 px-1 bg-neutral-0 text-[10px] font-semibold text-neutral-600 leading-none">
                      Repayment Tenor (6 – 24 Months)
                    </span>
                    <div className="grid grid-cols-4 gap-1.5 pt-1">
                      {[6, 12, 18, 24].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setTenor(m)}
                          className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            tenor === m
                              ? "bg-navy-800 text-neutral-0"
                              : "bg-neutral-50 text-navy-900"
                          }`}
                        >
                          {m}m
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <ResultMetricCard
                  header="Results of Customised Loan"
                  rows={[
                    [
                      { value: formatNaira(emi), label: "Monthly EMI", tone: "positive" },
                      { value: formatNaira(principal), label: "Financed" },
                      { value: formatNaira(downAmt), label: "Equity Paid", tone: "accent" },
                    ],
                  ]}
                />
              </>
            ) : (
              <>
                <div className="space-y-3 pt-1">
                  <OutlinedField
                    label="Financed Principal"
                    value={formatNaira(principal)}
                    readOnly
                  />
                  <OutlinedField
                    label="Extra Pre-Payment"
                    value={prepayInput}
                    onChange={setPrepayInput}
                    prefix="₦"
                    inputMode="numeric"
                  />
                </div>
                <ResultMetricCard
                  header="Results of Pre-Payment"
                  rows={[
                    [
                      { value: formatNaira(prepayNewEmi), label: "New EMI", tone: "positive" },
                      { value: formatNaira(emi), label: "Current EMI" },
                      { value: formatNaira(totalInterest), label: "Est. Interest" },
                    ],
                  ]}
                />
              </>
            )}
          </>
        )}

        {/* F05: Upload Statements / Documents */}
        {route === "/financing/documents/" && (
          <>
            <SegmentedTabs
              options={[
                { id: "primary", label: "Required (3)" },
                { id: "secondary", label: "QA Check" },
              ]}
              value={tab}
              onChange={setTab}
            />

            <div className="space-y-3 pt-1">
              <OutlinedField
                label="6-Month Bank Statement"
                value="Bank_Statement_Jun_Nov_2026.pdf"
                badgeText="Verified"
                readOnly
              />
              <OutlinedField
                label="Employment Confirmation"
                value="Atlantic_Energy_Employment_Letter.pdf"
                badgeText="Uploaded"
                readOnly
              />
              <OutlinedField
                label="AFRH Hospital Quotation"
                value="QT-AFRH-2026-0891 (₦3,450,000)"
                badgeText="Attached"
                readOnly
              />
            </div>

            <ResultMetricCard
              header="Document Readiness Summary"
              rows={[
                [
                  { value: "3 / 3", label: "Files Ready", tone: "positive" },
                  { value: "Passed", label: "Vestitude QA" },
                  { value: "PDF", label: "Bank Format", tone: "accent" },
                ],
              ]}
            />
          </>
        )}

        {/* F11: Direct Debit Mandate */}
        {route === "/financing/direct-debit-mandate/" && (
          <>
            <SegmentedTabs
              options={[
                { id: "Direct Debit", label: "NIBSS Direct Debit" },
                { id: "Salary Deduction", label: "Salary Deduction" },
              ]}
              value={repayMethod}
              onChange={setRepayMethod}
            />

            <div className="space-y-3 pt-1">
              <OutlinedField
                label="Mandate Rail"
                value={
                  repayMethod === "Direct Debit"
                    ? "NIBSS / Remita e-Mandate"
                    : "Employer Payroll Source Deduction"
                }
                badgeText="Active"
                readOnly
              />
              <OutlinedField
                label="Collection Account"
                value="Licensed Partner Bank · 0129481920"
                readOnly
              />
              <OutlinedField
                label="Monthly Collection Day"
                value="28th of every month"
                readOnly
              />
            </div>

            <ResultMetricCard
              header="Repayment Mandate Summary"
              rows={[
                [
                  { value: formatNaira(emi), label: "Monthly Debit", tone: "positive" },
                  { value: `${tenor} mos`, label: "Mandate Term" },
                  { value: "Auto", label: "Reconciliation", tone: "accent" },
                ],
              ]}
            />
          </>
        )}

        {/* F07 & F19: Submit & Re-Submit Application */}
        {(route === "/financing/submit/" ||
          route === "/financing/re-submit/") && (
          <>
            <SegmentedTabs
              options={[
                { id: "primary", label: "Dossier Review" },
                { id: "secondary", label: "Disclosures" },
              ]}
              value={tab}
              onChange={setTab}
            />

            <div className="space-y-3 pt-1">
              <OutlinedField
                label="Beneficiary Hospital"
                value={SAMPLE_IVF_QUOTATION.clinicName}
                readOnly
              />
              <OutlinedField
                label="Selected Partner Bank"
                value={selectedBank}
                readOnly
              />
              <OutlinedField
                label="Repayment Rail"
                value={repayMethod}
                badgeText="Verified"
                readOnly
              />
            </div>

            <ResultMetricCard
              header="Underwriting Submission Summary"
              rows={[
                [
                  { value: "Passed", label: "Vestitude QA", tone: "positive" },
                  { value: formatNaira(principal), label: "Principal" },
                  { value: `${tenor} mos`, label: "Tenor", tone: "accent" },
                ],
              ]}
            />
          </>
        )}

        {/* F10: E-Sign */}
        {route === "/financing/e-sign/" && (
          <>
            <div className="flex justify-center">
              <VestitudeLockup variant="certificate" tone="light" />
            </div>

            <SegmentedTabs
              options={[
                { id: "primary", label: "Offer Terms" },
                { id: "secondary", label: "E-Signature" },
              ]}
              value={tab}
              onChange={setTab}
            />

            <div className="space-y-3 pt-1">
              <OutlinedField
                label="Offer Reference"
                value="OFF-PRV-2026-441"
                badgeText="Approved"
                readOnly
              />
              <OutlinedField
                label="Approved Facility"
                value={formatNaira(principal)}
                readOnly
              />
              {route === "/financing/e-sign/" && (
                <>
                  <OutlinedField
                    label="Legal Name for E-Signature"
                    value={eSignName}
                    onChange={setESignName}
                    badgeText="Signed"
                  />
                  <label className="flex items-start gap-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-[11px] text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={eSignAgreed}
                      onChange={(e) => setESignAgreed(e.target.checked)}
                      className="mt-0.5 accent-navy-800"
                    />
                    <span>
                      I authorise purpose-bound disbursement into my Controlled
                      Escrow Account for direct payment to Lagos Fertility Centre.
                    </span>
                  </label>
                </>
              )}
            </div>

            <ResultMetricCard
              header="Approved Facility Terms"
              rows={[
                [
                  { value: formatNaira(emi), label: "Monthly EMI", tone: "positive" },
                  { value: `${tenor} mos`, label: "Tenor" },
                  { value: "100%", label: "Hospital Escrow", tone: "accent" },
                ],
              ]}
            />
          </>
        )}

        {/* F12, F13, F14: Controlled Escrow, Authorize Release & Remittance */}
        {(route === "/financing/controlled-account/" ||
          route === "/financing/authorize-release/" ||
          route === "/financing/remittance-advice/") && (
          <>
            <div className="flex justify-center">
              <VestitudeLockup variant="certificate" tone="light" />
            </div>

            <SegmentedTabs
              options={[
                { id: "primary", label: "Escrow Ledger" },
                { id: "secondary", label: "Controls" },
              ]}
              value={tab}
              onChange={setTab}
            />

            <div className="space-y-3 pt-1">
              <OutlinedField
                label="Controlled Escrow Account"
                value="ESCROW-00142"
                badgeText={route === "/financing/remittance-advice/" ? "Settled" : "Locked"}
                readOnly
              />
              <OutlinedField
                label="Locked Beneficiary"
                value={SAMPLE_IVF_QUOTATION.clinicName}
                readOnly
              />
              <OutlinedField
                label="Cash Withdrawal Access"
                value="Disabled · Direct Hospital Pay Only"
                readOnly
              />
              {route === "/financing/remittance-advice/" && (
                <OutlinedField
                  label="Remittance Reference"
                  value="TXN-PH-2026-88412"
                  badgeText="Clinic Paid"
                  readOnly
                />
              )}
            </div>

            {route === "/financing/authorize-release/" && (
              <label className="flex items-start gap-2 rounded-xl border border-gold-300 bg-gold-50 p-3 text-[11px] font-semibold text-navy-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={dualAuthTicked}
                  onChange={(e) => setDualAuthTicked(e.target.checked)}
                  className="mt-0.5 accent-navy-800"
                />
                <span>
                  Dual-Authorization Release: Co-sign direct settlement of{" "}
                  {formatNaira(quoteTotal)} to Lagos Fertility Centre.
                </span>
              </label>
            )}

            <ResultMetricCard
              header="Purpose-Bound Settlement Summary"
              rows={[
                [
                  { value: formatNaira(quoteTotal), label: "Escrow Value", tone: "positive" },
                  { value: "100%", label: "To Hospital" },
                  { value: "₦0", label: "Patient Cash", tone: "accent" },
                ],
              ]}
            />

            <VestitudeGovernanceSeal
              context={
                route === "/financing/remittance-advice/"
                  ? "disbursement"
                  : "escrow"
              }
            />
          </>
        )}

        {/* F15 & F16: Compassionate Decline & Co-Borrower Remediation */}
        {isDeclineOrReapply &&
          route !== "/financing/reapply/adjust-tenor/" &&
          route !== "/financing/reapply/alt-bank/" && (
            <>
              <SegmentedTabs
                options={[
                  { id: "primary", label: "Remediation" },
                  { id: "secondary", label: "Co-Borrower" },
                ]}
                value={tab}
                onChange={setTab}
              />

              {route === "/financing/reapply/co-borrower/" ||
              tab === "secondary" ? (
                <div className="space-y-3 pt-1">
                  <OutlinedField
                    label="Spouse / Co-Borrower Name"
                    value={coBorrowerName}
                    onChange={setCoBorrowerName}
                  />
                  <OutlinedField
                    label="Co-Borrower Monthly Net"
                    value={coBorrowerIncome}
                    onChange={setCoBorrowerIncome}
                    prefix="₦"
                    inputMode="numeric"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-gold-300 bg-neutral-0 divide-y divide-neutral-100 shadow-[0_6px_22px_rgba(8,17,97,0.05)] overflow-hidden">
                  {[
                    {
                      label: "Option A: Add Spouse / Guarantor Co-Borrower",
                      href: "/financing/reapply/co-borrower/",
                    },
                    {
                      label: "Option B: Extend Tenor (24m) / Equity",
                      href: "/financing/reapply/adjust-tenor/",
                    },
                    {
                      label: "Option C: Route to Second Partner Bank",
                      href: "/financing/reapply/alt-bank/",
                    },
                  ].map((opt) => (
                    <Link
                      key={opt.href}
                      href={opt.href}
                      className="px-4 py-3 flex items-center justify-between text-xs font-semibold text-navy-900 hover:bg-gold-50/50"
                    >
                      <span>{opt.label}</span>
                      <ChevronRight className="w-4 h-4 text-teal-700" />
                    </Link>
                  ))}
                </div>
              )}

              <ResultMetricCard
                header="Supportive Re-Application Paths"
                tone="warm"
                rows={[
                  [
                    { value: "Option A", label: "Co-Borrower", tone: "warm" },
                    { value: "Option B", label: "24m Tenor" },
                    { value: "Option C", label: "Alt Bank", tone: "accent" },
                  ],
                ]}
              />
            </>
          )}

        {/* Calm Domain Governance Line */}
        <p className="text-[11px] text-neutral-600 text-center pt-1">
          Clinical decisions stay with the hospital · Credit decisions stay with the bank.
        </p>
      </div>
    </MobileFrameShell>
  );
}
