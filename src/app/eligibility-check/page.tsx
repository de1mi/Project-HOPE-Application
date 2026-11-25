"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";

export default function EligibilityCheckPage() {
  const screen = getScreenByRoute("/eligibility-check/");
  const [applicantType, setApplicantType] = useState<"Couple" | "Individual">("Couple");
  const [employment, setEmployment] = useState<"Salaried" | "Self-Employed">("Salaried");
  const [incomeBand, setIncomeBand] = useState<string>("₦500k – ₦1.2M / mo");
  const [outcomePreview, setOutcomePreview] = useState<"eligible" | "not-yet">("eligible");

  return (
    <MobileFrameShell screen={screen} hideBottomTabs>
      <div className="space-y-4">
        <div className="rounded-2xl bg-navy-900 text-neutral-0 p-4 space-y-1.5">
          <div className="flex items-center justify-between">
            <Badge tone="accent" size="sm">
              Soft Check (60 Sec)
            </Badge>
            <span className="text-[11px] font-mono text-teal-300">
              No Credit Score Impact
            </span>
          </div>
          <h1 className="font-display text-xl font-semibold">
            Preliminary Eligibility Pre-Check
          </h1>
          <p className="text-xs text-navy-200 leading-relaxed">
            Confirm programme preliminary criteria before completing BVN/NIN KYC.
          </p>
        </div>

        {/* 1. Applying As */}
        <Card variant="base" padding="sm" className="space-y-2.5">
          <p className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-teal-700" />
            1. Applying as an Individual or Couple?
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(["Couple", "Individual"] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setApplicantType(opt)}
                className={[
                  "py-2.5 px-3 rounded-xl text-xs font-bold border-2 transition-all",
                  applicantType === opt
                    ? "bg-teal-50 border-teal-600 text-navy-900"
                    : "bg-neutral-0 border-neutral-200 text-neutral-700",
                ].join(" ")}
              >
                {opt}
              </button>
            ))}
          </div>
        </Card>

        {/* 2. Employment & Monthly Income */}
        <Card variant="base" padding="sm" className="space-y-2.5">
          <p className="text-xs font-bold text-navy-900">
            2. Employment &amp; Monthly Net Income Band
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(["Salaried", "Self-Employed"] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setEmployment(opt)}
                className={[
                  "py-2 px-3 rounded-xl text-xs font-bold border-2 transition-all",
                  employment === opt
                    ? "bg-navy-900 border-navy-900 text-neutral-0"
                    : "bg-neutral-0 border-neutral-200 text-neutral-700",
                ].join(" ")}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {["₦350k – ₦500k / mo", "₦500k – ₦1.2M / mo", "₦1.2M+ / mo", "Below ₦350k / mo"].map(
              (band) => (
                <button
                  key={band}
                  type="button"
                  onClick={() => {
                    setIncomeBand(band);
                    setOutcomePreview(
                      band === "Below ₦350k / mo" ? "not-yet" : "eligible"
                    );
                  }}
                  className={[
                    "py-2 px-2.5 rounded-xl text-[11px] font-semibold border text-left tabular-nums",
                    incomeBand === band
                      ? "bg-teal-50 border-teal-600 text-navy-900 font-bold"
                      : "bg-neutral-50 border-neutral-200 text-neutral-700",
                  ].join(" ")}
                >
                  {band}
                </button>
              )
            )}
          </div>
        </Card>

        {/* Outcome Switcher Preview */}
        {outcomePreview === "eligible" ? (
          <Card variant="accent" padding="sm" className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge tone="success" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
                Likely Eligible
              </Badge>
              <Link
                href="/eligibility/eligible/"
                className="text-[11px] font-mono text-teal-800 underline"
              >
                /eligibility/eligible/
              </Link>
            </div>
            <p className="text-xs font-bold text-navy-900">
              You meet ProjectHope&apos;s preliminary enrolment criteria ({applicantType} · {employment}).
            </p>
            <p className="text-[11px] text-neutral-700">
              Final financing approval remains subject to independent partner
              bank credit underwriting.
            </p>
          </Card>
        ) : (
          <Card variant="warm" padding="sm" className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge tone="neutral" size="sm" icon={<HeartHandshake className="w-3 h-3" />}>
                Not Eligible Alone Yet · Co-Borrower Suggested
              </Badge>
              <Link
                href="/eligibility/not-eligible/"
                className="text-[11px] font-mono text-gold-800 underline"
              >
                /eligibility/not-eligible/
              </Link>
            </div>
            <p className="text-xs font-bold text-navy-900">
              We recommend combining household income with a spouse or
              co-borrower, or speaking with our Care Concierge.
            </p>
          </Card>
        )}

        {/* Dedicated Branch Routes */}
        <div className="space-y-2 pt-1">
          <Button
            variant="accent"
            size="lg"
            fullWidth
            href="/signup/"
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            New Enrollee — Proceed to Sign Up (KYC)
          </Button>
          <Button variant="primary" size="md" fullWidth href="/login/">
            Existing Enrollee — Log In (Biometrics / PIN)
          </Button>
        </div>

        <p className="text-[11px] text-neutral-600 flex items-center gap-1.5 px-1">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
          Clinical decisions stay with the hospital. Credit decisions stay with
          the bank.
        </p>
      </div>
    </MobileFrameShell>
  );
}
