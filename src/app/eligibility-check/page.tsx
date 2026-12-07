"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  HeartHandshake,
  Users,
} from "lucide-react";

const INCOME_BANDS = [
  "₦350k – ₦500k / mo",
  "₦500k – ₦1.2M / mo",
  "₦1.2M+ / mo",
  "Below ₦350k / mo",
] as const;

export default function EligibilityCheckPage() {
  const screen = getScreenByRoute("/eligibility-check/");
  const [applicantType, setApplicantType] = useState<"Couple" | "Individual">("Couple");
  const [employment, setEmployment] = useState<"Salaried" | "Self-Employed">("Salaried");
  const [incomeBand, setIncomeBand] = useState<string>("₦500k – ₦1.2M / mo");

  const isEligible = incomeBand !== "Below ₦350k / mo";

  return (
    <MobileFrameShell screen={screen} hideBottomTabs hideTopBar cleanWhite>
      <div className="flex-1 flex flex-col justify-between bg-neutral-0 pt-2 pb-3">
        <div>
          {/* Minimal Top Navigation Row */}
          <div className="flex items-center justify-between -ml-2 mb-5">
            <Link
              href="/onboarding/controlled-care/"
              aria-label="Go back"
              className="w-10 h-10 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-50 active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
              Soft Check · 60 sec
            </span>
          </div>

          {/* Bold Left-Aligned Heading */}
          <h1 className="font-display text-[26px] leading-[1.18] font-semibold tracking-tight text-navy-800 mb-1.5">
            Eligibility
            <br />
            Pre-Check
          </h1>
          <p className="text-[12px] text-neutral-600 mb-6">
            No credit score impact. Confirm preliminary criteria before KYC.
          </p>

          {/* 3 Stacked Soft Floating White Cards */}
          <div className="space-y-3">
            {/* Card 1: Applying As */}
            <div className="rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-neutral-500">
                  Applying as
                </span>
                <span
                  className="w-5 h-5 rounded-full bg-success-50 text-success-600 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(["Couple", "Individual"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setApplicantType(opt)}
                    className={[
                      "py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                      applicantType === opt
                        ? "bg-navy-800 text-neutral-0 shadow-xs"
                        : "bg-neutral-50 text-neutral-700 hover:bg-neutral-100",
                    ].join(" ")}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Card 2: Employment Type */}
            <div className="rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-neutral-500">
                  Employment profile
                </span>
                <span
                  className="w-5 h-5 rounded-full bg-success-50 text-success-600 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(["Salaried", "Self-Employed"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setEmployment(opt)}
                    className={[
                      "py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                      employment === opt
                        ? "bg-navy-800 text-neutral-0 shadow-xs"
                        : "bg-neutral-50 text-neutral-700 hover:bg-neutral-100",
                    ].join(" ")}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Card 3: Monthly Net Income */}
            <div className="rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-neutral-500">
                  Monthly net income band
                </span>
                {isEligible ? (
                  <span
                    className="w-5 h-5 rounded-full bg-success-50 text-success-600 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-gold-700 bg-gold-50 px-2 py-0.5 rounded-full">
                    Co-borrower advised
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {INCOME_BANDS.map((band) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => setIncomeBand(band)}
                    className={[
                      "py-2 px-2.5 rounded-xl text-[11px] font-semibold text-left tabular-nums transition-all cursor-pointer",
                      incomeBand === band
                        ? "bg-teal-50 text-navy-900 ring-1 ring-teal-500"
                        : "bg-neutral-50 text-neutral-700 hover:bg-neutral-100",
                    ].join(" ")}
                  >
                    {band}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Calm Preliminary Status Note */}
          <p className="mt-3 text-[11px] leading-relaxed text-neutral-600 px-1">
            {isEligible ? (
              <>
                <strong className="text-success-700 font-semibold">Likely eligible</strong> ({applicantType} · {employment}). Partner bank makes final credit decision.
              </>
            ) : (
              <>
                <strong className="text-gold-700 font-semibold">Co-borrower suggested:</strong> Add a spouse or guarantor during Sign Up, or speak with our Care Concierge.
              </>
            )}
          </p>

          {/* Right-Aligned Micro-Link Row */}
          <div className="mt-3 flex justify-end">
            <Link
              href="/login/"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-neutral-700 hover:text-navy-900 transition-colors"
            >
              <span>Already have an account?</span>
              <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
            </Link>
          </div>

          {/* Primary Pill CTA Leading to Sign Up */}
          <div className="mt-4">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              href="/signup/"
              className="bg-navy-800 hover:bg-navy-900 shadow-[0_10px_24px_-6px_rgba(8,17,97,0.38)]"
            >
              Proceed to Sign Up
            </Button>
          </div>
        </div>

        {/* Bottom Dual Floating Options (Second Path to Sign Up + Concierge) */}
        <div className="pt-5 pb-1 flex flex-col items-center">
          <p className="text-[12px] font-medium text-neutral-700 mb-3">
            Or choose another enrolment path
          </p>
          <div className="flex items-center justify-center gap-3 w-full">
            <Link
              href="/signup/?type=couple"
              className="flex-1 h-12 px-3 rounded-2xl bg-neutral-0 border border-neutral-200/50 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-navy-200 active:scale-95 transition-all flex items-center justify-center gap-2 text-xs font-semibold text-navy-900"
            >
              <Users className="w-4 h-4 text-navy-800 shrink-0" />
              <span className="truncate">Sign Up · Co-Borrower</span>
            </Link>
            <Link
              href="/home/concierge/"
              className="h-12 px-4 rounded-2xl bg-neutral-0 border border-neutral-200/50 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-teal-300 active:scale-95 transition-all flex items-center justify-center gap-2 text-xs font-semibold text-navy-900 shrink-0"
            >
              <HeartHandshake className="w-4 h-4 text-teal-600 shrink-0" />
              <span>Concierge</span>
            </Link>
          </div>
        </div>
      </div>
    </MobileFrameShell>
  );
}
