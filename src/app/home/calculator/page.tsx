"use client";

import React, { useState } from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { calculateMonthlyEMI, formatNaira } from "../../../lib/format";
import {
  FintechHeader,
  OutlinedField,
  ResultMetricCard,
  SegmentedTabs,
} from "../../../components/fintech/FintechPrimitives";
import { ArrowRight } from "lucide-react";

function parseDigits(raw: string, fallback: number): number {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const num = Number(cleaned);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

export default function HomeCalculatorPage() {
  const screen = getScreenByRoute("/home/calculator/");
  const [mode, setMode] = useState<"emi" | "prepay">("emi");

  const [quoteInput, setQuoteInput] = useState("3,450,000");
  const [downPercent, setDownPercent] = useState(20);
  const [rateInput, setRateInput] = useState("18.0");
  const [tenor, setTenor] = useState(18);
  const [prepayInput, setPrepayInput] = useState("500,000");

  const quoteSum = Math.min(20000000, Math.max(500000, parseDigits(quoteInput, 3450000)));
  const rate = Math.min(40, Math.max(1, parseDigits(rateInput, 18)));
  const prepayAmt = Math.min(quoteSum, parseDigits(prepayInput, 500000));

  const downAmount = Math.round((quoteSum * downPercent) / 100);
  const principal = Math.max(0, quoteSum - downAmount);
  const baseEmi = calculateMonthlyEMI(principal, tenor, rate);
  const totalRepayable = baseEmi * tenor;
  const totalInterest = Math.max(0, totalRepayable - principal);

  // Pre-payment calculations
  const reducedPrincipal = Math.max(0, principal - prepayAmt);
  const newEmi = calculateMonthlyEMI(reducedPrincipal, tenor, rate);
  const emiDiff = Math.max(0, baseEmi - newEmi);
  const newTotalInterest = Math.max(0, newEmi * tenor - reducedPrincipal);
  const interestSaved = Math.max(0, totalInterest - newTotalInterest);
  const monthsSaved =
    baseEmi > 0 ? Math.max(0, Math.round(prepayAmt / baseEmi)) : 0;
  const newMonths = Math.max(1, tenor - monthsSaved);

  const handleReset = () => {
    setQuoteInput("3,450,000");
    setDownPercent(20);
    setRateInput("18.0");
    setTenor(18);
    setPrepayInput("500,000");
  };

  return (
    <MobileFrameShell
      screen={screen}
      hideTopBar
      cleanWhite
      stickyFooter={
        <Button
          variant="primary"
          size="lg"
          fullWidth
          href="/financing/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
          className="bg-navy-800 hover:bg-navy-900"
        >
          Apply for This Plan
        </Button>
      }
    >
      <div className="space-y-3.5 pb-2">
        <FintechHeader
          title="Loan Calculator"
          backHref="/home/"
          onReset={handleReset}
          historyHref="/repayments/schedule/"
        />

        <SegmentedTabs
          options={[
            { id: "emi", label: "EMI Plan" },
            { id: "prepay", label: "Pre-Payment" },
          ]}
          value={mode}
          onChange={setMode}
        />

        {mode === "emi" ? (
          <>
            <div className="space-y-3 pt-1">
              <OutlinedField
                label="Treatment Quotation (₦)"
                value={quoteInput}
                onChange={setQuoteInput}
                inputMode="numeric"
                prefix="₦"
              />
              <OutlinedField
                label="Annual Rate %"
                value={rateInput}
                onChange={setRateInput}
                inputMode="decimal"
                suffix="% p.a."
              />

              {/* Equity Down-Payment Selector */}
              <div className="relative rounded-xl border border-neutral-300 bg-neutral-0 px-3.5 py-2.5">
                <span className="absolute -top-2 left-3 px-1 bg-neutral-0 text-[10px] font-semibold text-neutral-600 leading-none">
                  Equity Down-Payment ({downPercent}% · {formatNaira(downAmount)})
                </span>
                <div className="grid grid-cols-4 gap-1.5 pt-1">
                  {[10, 20, 30, 40].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setDownPercent(pct)}
                      className={[
                        "py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer",
                        downPercent === pct
                          ? "bg-navy-800 text-neutral-0"
                          : "bg-neutral-50 text-navy-900 hover:bg-navy-50",
                      ].join(" ")}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Tenor Selector */}
              <div className="relative rounded-xl border border-neutral-300 bg-neutral-0 px-3.5 py-2.5">
                <span className="absolute -top-2 left-3 px-1 bg-neutral-0 text-[10px] font-semibold text-neutral-600 leading-none">
                  Repayment Tenor (Months)
                </span>
                <div className="grid grid-cols-4 gap-1.5 pt-1">
                  {[6, 12, 18, 24].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTenor(m)}
                      className={[
                        "py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer",
                        tenor === m
                          ? "bg-navy-800 text-neutral-0"
                          : "bg-neutral-50 text-navy-900 hover:bg-navy-50",
                      ].join(" ")}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <ResultMetricCard
              header="Results of Monthly EMI Plan"
              rows={[
                [
                  { value: formatNaira(baseEmi), label: "Monthly EMI", tone: "positive" },
                  { value: formatNaira(principal), label: "Financed" },
                  { value: formatNaira(downAmount), label: "Equity Paid", tone: "accent" },
                ],
                [
                  { value: formatNaira(totalInterest), label: "Est. Interest", tone: "positive" },
                  { value: formatNaira(totalRepayable), label: "Total Repay" },
                  { value: `${tenor} mos`, label: "Selected Tenor" },
                ],
              ]}
            />

            <ResultMetricCard
              header="Controlled Account Settlement"
              rows={[
                [
                  { value: "100%", label: "Clinic Payout", tone: "positive" },
                  { value: formatNaira(quoteSum), label: "Total Quote" },
                  { value: "₦0", label: "Cash to Patient" },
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
                label="Current Rate %"
                value={rateInput}
                onChange={setRateInput}
                inputMode="decimal"
              />
              <OutlinedField
                label="Current Monthly EMI"
                value={formatNaira(baseEmi)}
                readOnly
              />
              <OutlinedField
                label="Pre-Payment Amount"
                value={prepayInput}
                onChange={setPrepayInput}
                inputMode="numeric"
                prefix="₦"
              />
            </div>

            <ResultMetricCard
              header="Results of EMI Change"
              rows={[
                [
                  { value: formatNaira(newEmi), label: "New EMI", tone: "positive" },
                  { value: formatNaira(baseEmi), label: "Old EMI" },
                  { value: `-${formatNaira(emiDiff)}`, label: "Difference" },
                ],
                [
                  { value: formatNaira(newTotalInterest), label: "New Interest", tone: "positive" },
                  { value: formatNaira(totalInterest), label: "Old Interest" },
                  { value: `-${formatNaira(interestSaved)}`, label: "Interest Saved" },
                ],
              ]}
            />

            <ResultMetricCard
              header="Results of Tenor Change"
              rows={[
                [
                  { value: `${newMonths}`, label: "New Months", tone: "positive" },
                  { value: `${tenor}`, label: "Old Months" },
                  { value: `-${monthsSaved} mos`, label: "Difference" },
                ],
              ]}
            />
          </>
        )}
      </div>
    </MobileFrameShell>
  );
}
