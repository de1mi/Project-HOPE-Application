"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../shell/MobileFrameShell";
import { AppScreenRoute } from "../../data/screensRegistry";
import { SAMPLE_IVF_QUOTATION } from "../../content/siteData";
import { calculateMonthlyEMI, formatNaira } from "../../lib/format";
import { Button } from "../ui/Button";
import {
  Calendar,
  Check,
  ChevronLeft,
  CreditCard,
  Download,
  FileText,
  Landmark,
  Lock,
  ShieldCheck,
} from "lucide-react";

const REPAY_STEPS = [
  { label: "Overview", route: "/repayments/", icon: <Landmark className="w-3.5 h-3.5" /> },
  { label: "Schedule", route: "/repayments/schedule/", icon: <Calendar className="w-3.5 h-3.5" /> },
  { label: "Mandate", route: "/repayments/mandates/", icon: <CreditCard className="w-3.5 h-3.5" /> },
  { label: "Statement", route: "/repayments/statement/", icon: <Check className="w-3.5 h-3.5" /> },
] as const;

const AMORTISATION_ROWS = [
  { month: "Month 1 · Dec 2026", sub: "Principal ₦132k · Int ₦41.4k", amount: "₦173,400", status: "Paid" },
  { month: "Month 2 · Jan 2027", sub: "Principal ₦134k · Int ₦39.4k", amount: "₦173,400", status: "Paid" },
  { month: "Month 3 · Feb 2027", sub: "Principal ₦136k · Int ₦37.4k", amount: "₦173,400", status: "Next Due" },
  { month: "Month 4 · Mar 2027", sub: "Principal ₦138k · Int ₦35.4k", amount: "₦173,400", status: "Scheduled" },
] as const;

function getStepIndex(route: string): number {
  if (route === "/repayments/") return 0;
  if (route === "/repayments/schedule/") return 1;
  if (route === "/repayments/mandates/" || route === "/repayments/early-payment/") return 2;
  return 3;
}

export function RepaymentsHubView({ screen }: { screen: AppScreenRoute }) {
  const route = screen.route;
  const currentStep = getStepIndex(route);

  const [earlyPayInput, setEarlyPayInput] = useState("250,000");
  const [earlyPaidDone, setEarlyPaidDone] = useState(false);
  const [editingBank, setEditingBank] = useState(false);
  const [mandateBank, setMandateBank] = useState("Partner Bank •••• 1920");
  const [pdfExported, setPdfExported] = useState(false);

  const principal = Math.round(SAMPLE_IVF_QUOTATION.totalAmount * 0.8);
  const emi = calculateMonthlyEMI(principal, 18, 18);
  const repaidSoFar = 346800;
  const remainingBalance = Math.max(0, principal - repaidSoFar);
  const earlyPayAmt = Number(earlyPayInput.replace(/[^0-9]/g, "")) || 250000;

  const pageTitle =
    route === "/repayments/"
      ? "Repayments"
      : route === "/repayments/schedule/"
      ? "Amortisation"
      : route === "/repayments/mandates/"
      ? "Payment Mandate"
      : route === "/repayments/early-payment/"
      ? "Early Payment"
      : "Statement";

  return (
    <MobileFrameShell screen={screen} hideTopBar>
      <div className="space-y-4 pt-1 pb-3">
        {/* Clean Minimal Top Header */}
        <div className="flex items-center justify-between">
          <Link
            href={screen.prevRoute || "/care/review/"}
            aria-label="Go back"
            className="w-9 h-9 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-0 transition-colors -ml-1.5"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-[15px] font-bold text-navy-900">{pageTitle}</h1>
          <span className="w-9" />
        </div>

        {/* 4-Step Connected Horizontal Circular Stepper */}
        <div className="px-2">
          <div className="flex items-start justify-between relative">
            {REPAY_STEPS.map((st, idx) => {
              const isCompleted = idx < currentStep || (idx === 3 && currentStep === 3);
              const isCurrent = idx === currentStep;
              return (
                <React.Fragment key={st.route}>
                  <Link
                    href={st.route}
                    className="flex flex-col items-center gap-1.5 relative z-10 w-14"
                  >
                    <span
                      className={[
                        "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                        isCompleted
                          ? "bg-success-600 text-neutral-0 shadow-xs"
                          : isCurrent
                          ? "bg-navy-800 text-neutral-0 shadow-xs"
                          : "bg-navy-100 text-navy-700",
                      ].join(" ")}
                    >
                      {st.icon}
                    </span>
                    <span
                      className={[
                        "text-[10px] font-semibold leading-none",
                        isCompleted
                          ? "text-success-700"
                          : isCurrent
                          ? "text-navy-900 font-bold"
                          : "text-neutral-500",
                      ].join(" ")}
                    >
                      {st.label}
                    </span>
                  </Link>
                  {idx < REPAY_STEPS.length - 1 && (
                    <div
                      className={[
                        "flex-1 h-[1.5px] mt-4 -mx-2",
                        idx < currentStep ? "bg-success-500" : "bg-navy-200",
                      ].join(" ")}
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Main Summary Card (Checkout Inspiration Card) */}
        <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.06)] p-4 space-y-3.5">
          {/* R01: Repayments Hub Overview */}
          {route === "/repayments/" && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-[13px] font-bold text-navy-900">
                  Loan Servicing Summary
                </h2>
                <Link
                  href="/repayments/early-payment/"
                  className="text-[11px] font-bold text-teal-700 hover:underline"
                >
                  Pay early
                </Link>
              </div>

              <div className="divide-y divide-neutral-100">
                <Link
                  href="/repayments/schedule/"
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-11 h-11 rounded-xl bg-navy-50 border border-neutral-200/50 text-navy-800 flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-navy-900 truncate">
                        Next Monthly EMI (Feb 28)
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        Installment 3 of 18
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-extrabold text-navy-900 tabular-nums">
                      {formatNaira(emi)}
                    </p>
                    <p className="text-[10px] text-teal-700 font-semibold">
                      Auto-Debit
                    </p>
                  </div>
                </Link>

                <Link
                  href="/repayments/statement/"
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-navy-900 truncate">
                        Principal Repaid So Far
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        2 of 18 instalments settled
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-extrabold text-success-600 tabular-nums">
                      {formatNaira(repaidSoFar)}
                    </p>
                    <p className="text-[10px] text-neutral-500">Completed</p>
                  </div>
                </Link>
              </div>

              <div className="space-y-1.5 pt-1 border-t border-neutral-100 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Financed Facility</span>
                  <span className="font-semibold text-navy-900 tabular-nums">
                    {formatNaira(principal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Annual Rate</span>
                  <span className="font-semibold text-navy-900">18.0% p.a.</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Early Pay Penalty</span>
                  <span className="font-semibold text-success-600">₦0</span>
                </div>
              </div>

              <div className="rounded-xl bg-navy-50 px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-navy-900">
                  Remaining Balance
                </span>
                <span className="text-[15px] font-extrabold text-navy-800 tabular-nums">
                  {formatNaira(remainingBalance)}
                </span>
              </div>
            </>
          )}

          {/* R02: Amortisation Schedule */}
          {route === "/repayments/schedule/" && (
            <>
              <h2 className="text-[13px] font-bold text-navy-900">
                18-Month Schedule Breakdown
              </h2>

              <div className="divide-y divide-neutral-100">
                {AMORTISATION_ROWS.map((row) => (
                  <div
                    key={row.month}
                    className="py-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-navy-900 truncate">
                        {row.month}
                      </p>
                      <p className="text-[10.5px] text-neutral-500 truncate">
                        {row.sub}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-extrabold text-navy-900 tabular-nums">
                        {row.amount}
                      </p>
                      <p
                        className={`text-[10px] font-bold ${
                          row.status === "Paid"
                            ? "text-success-600"
                            : row.status === "Next Due"
                            ? "text-gold-700"
                            : "text-neutral-500"
                        }`}
                      >
                        {row.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-navy-50 px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-navy-900">
                  Monthly EMI
                </span>
                <span className="text-[15px] font-extrabold text-navy-800 tabular-nums">
                  {formatNaira(emi)}
                </span>
              </div>
            </>
          )}

          {/* R03: Payment Mandates */}
          {route === "/repayments/mandates/" && (
            <>
              <h2 className="text-[13px] font-bold text-navy-900">
                Mandate Summary
              </h2>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Mandate Reference</span>
                  <span className="font-mono font-bold text-navy-900">
                    NIBSS-MD-2026-9921
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Mandate Rail</span>
                  <span className="font-semibold text-navy-900">
                    NIBSS / Remita Auto-Debit
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Collection Day</span>
                  <span className="font-semibold text-navy-900">
                    28th of every month
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Status</span>
                  <span className="font-bold text-success-600">Active</span>
                </div>
              </div>

              <div className="rounded-xl bg-navy-50 px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-navy-900">
                  Scheduled Debit
                </span>
                <span className="text-[15px] font-extrabold text-navy-800 tabular-nums">
                  {formatNaira(emi)}
                </span>
              </div>
            </>
          )}

          {/* R04: Manual Early Payment */}
          {route === "/repayments/early-payment/" && (
            <>
              <h2 className="text-[13px] font-bold text-navy-900">
                Early Principal Paydown
              </h2>

              <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5">
                <label className="block text-[10px] font-semibold text-neutral-500">
                  Enter Paydown Amount (₦)
                </label>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-sm font-bold text-neutral-600">₦</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={earlyPayInput}
                    onChange={(e) => {
                      setEarlyPayInput(e.target.value);
                      setEarlyPaidDone(false);
                    }}
                    className="w-full bg-transparent text-[16px] font-extrabold text-navy-900 tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Current Balance</span>
                  <span className="font-semibold text-navy-900 tabular-nums">
                    {formatNaira(remainingBalance)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Early Settlement Fee</span>
                  <span className="font-semibold text-success-600">₦0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Receipt Reference</span>
                  <span className="font-mono font-semibold text-teal-700">
                    RCP-EARLY-2026
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-navy-50 px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-navy-900">
                  New Remaining Balance
                </span>
                <span className="text-[15px] font-extrabold text-navy-800 tabular-nums">
                  {formatNaira(Math.max(0, remainingBalance - earlyPayAmt))}
                </span>
              </div>

              {earlyPaidDone && (
                <div className="rounded-xl bg-success-50 border border-success-200 p-2.5 text-[11px] font-bold text-success-700 text-center">
                  Payment simulated · Receipt RCP-EARLY-2026 issued ✓
                </div>
              )}
            </>
          )}

          {/* R05: Statement of Account */}
          {route === "/repayments/statement/" && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-[13px] font-bold text-navy-900">
                  Certified Ledger
                </h2>
                <button
                  type="button"
                  onClick={() => setPdfExported(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 hover:underline cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{pdfExported ? "PDF Saved ✓" : "Download PDF"}</span>
                </button>
              </div>

              <div className="divide-y divide-neutral-100">
                <div className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-navy-50 text-navy-800 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-bold text-navy-900">Escrow Payout</p>
                      <p className="text-[10.5px] text-neutral-500">
                        24 Nov 2026 · Lagos Fertility
                      </p>
                    </div>
                  </div>
                  <strong className="text-navy-900 tabular-nums">
                    ₦2,760,000
                  </strong>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-success-50 text-success-700 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-bold text-navy-900">EMI #1 &amp; #2</p>
                      <p className="text-[10.5px] text-neutral-500">
                        Dec 2026 &amp; Jan 2027
                      </p>
                    </div>
                  </div>
                  <strong className="text-success-600 tabular-nums">
                    -₦346,800
                  </strong>
                </div>
              </div>

              <div className="rounded-xl bg-navy-50 px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-navy-900">
                  Outstanding Principal
                </span>
                <span className="text-[15px] font-extrabold text-navy-800 tabular-nums">
                  {formatNaira(remainingBalance)}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Payment Method Card (Matches `Payment Method | Card •••• 4242 | Edit`) */}
        <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_4px_18px_rgba(8,17,97,0.05)] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-bold text-navy-900">
              Payment Method
            </h2>
            {editingBank && (
              <span className="text-[10px] font-bold text-teal-700">
                Select Bank
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-7 rounded-md bg-navy-800 text-neutral-0 flex items-center justify-center shrink-0">
                <CreditCard className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold text-navy-900 truncate tabular-nums">
                {mandateBank}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setEditingBank((v) => !v)}
              className="text-xs font-bold text-navy-800 hover:text-teal-700 cursor-pointer shrink-0"
            >
              {editingBank ? "Done" : "Edit"}
            </button>
          </div>

          {editingBank && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {["Partner Bank •••• 1920", "Salary Bank •••• 4242"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setMandateBank(opt);
                    setEditingBank(false);
                  }}
                  className={[
                    "py-1.5 px-2.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer",
                    mandateBank === opt
                      ? "bg-navy-800 text-neutral-0 border-navy-800"
                      : "bg-neutral-50 text-navy-900 border-neutral-200",
                  ].join(" ")}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Full-Width Lock Primary CTA + Secure Servicing Footer */}
        <div className="space-y-2.5 pt-0.5">
          {route === "/repayments/early-payment/" ? (
            <div className="space-y-2">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => setEarlyPaidDone(true)}
                leadingIcon={<Lock className="w-4 h-4" />}
                className="bg-navy-800 hover:bg-navy-900 rounded-xl"
              >
                Confirm Early Payment ({formatNaira(earlyPayAmt)})
              </Button>
              <Button
                variant="soft"
                size="md"
                fullWidth
                href={screen.primaryCtaRoute}
                className="rounded-xl"
              >
                {screen.primaryCtaLabel}
              </Button>
            </div>
          ) : (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              href={screen.primaryCtaRoute}
              leadingIcon={<Lock className="w-4 h-4" />}
              className="bg-navy-800 hover:bg-navy-900 rounded-xl"
            >
              {screen.primaryCtaLabel}
            </Button>
          )}

          <p className="text-[11px] font-medium text-neutral-600 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-success-600 shrink-0" />
            <span>Secure NIBSS Direct Debit Servicing</span>
          </p>
        </div>
      </div>
    </MobileFrameShell>
  );
}
