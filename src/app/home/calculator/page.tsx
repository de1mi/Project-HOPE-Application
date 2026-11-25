"use client";

import React, { useState } from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { calculateMonthlyEMI, formatNaira } from "../../../lib/format";
import { ArrowRight, Lock } from "lucide-react";

export default function HomeCalculatorPage() {
  const screen = getScreenByRoute("/home/calculator/");
  const [quoteSum, setQuoteSum] = useState(3450000);
  const [downPercent, setDownPercent] = useState(20);
  const [tenor, setTenor] = useState(18);

  const downAmount = Math.round((quoteSum * downPercent) / 100);
  const financed = quoteSum - downAmount;
  const emi = calculateMonthlyEMI(financed, tenor, 18);

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <div className="rounded-2xl bg-[image:var(--gradient-hope)] text-neutral-0 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <Badge tone="hope" size="sm">
              Node 16 Â· Loan Calculator
            </Badge>
            <span className="text-xs font-mono text-teal-300">
              {tenor} Mos Tenor
            </span>
          </div>
          <p className="text-xs text-navy-200">Estimated Monthly EMI (Sample)</p>
          <p className="text-3xl font-extrabold tabular-nums">
            {formatNaira(emi)}
            <span className="text-xs font-normal text-navy-200"> / mo</span>
          </p>
          <p className="text-[11px] text-teal-300 flex items-center gap-1">
            <Lock className="w-3 h-3" /> Financed Principal:{" "}
            {formatNaira(financed)} (Paid directly to hospital)
          </p>
        </div>

        <Card variant="base" padding="sm" className="space-y-3.5">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-navy-900">
              <span>Treatment Quotation</span>
              <span className="tabular-nums">{formatNaira(quoteSum)}</span>
            </div>
            <input
              type="range"
              min={1500000}
              max={6000000}
              step={50000}
              value={quoteSum}
              onChange={(e) => setQuoteSum(Number(e.target.value))}
              className="w-full accent-navy-900"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-navy-900">
              <span>Equity Down-Payment ({downPercent}%)</span>
              <span className="tabular-nums text-teal-700">
                {formatNaira(downAmount)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={5}
              value={downPercent}
              onChange={(e) => setDownPercent(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-bold text-navy-900">
              Tenor (6 â€“ 24 Months)
            </span>
            <div className="grid grid-cols-4 gap-2">
              {[6, 12, 18, 24].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTenor(m)}
                  className={`py-2 rounded-xl text-xs font-bold border ${
                    tenor === m
                      ? "bg-navy-900 text-neutral-0 border-navy-900"
                      : "bg-neutral-50 text-navy-900 border-neutral-200"
                  }`}
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>
        </Card>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          href="/home/concierge/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          Contact Care Concierge
        </Button>
      </div>
    </MobileFrameShell>
  );
}
