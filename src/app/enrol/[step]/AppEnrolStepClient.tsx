"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { Input } from "../../../components/ui/Input";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const ENROL_META: Record<
  string,
  {
    stepNum: number;
    title: string;
    subtitle: string;
    nextHref: string;
    nextLabel: string;
    prevHref: string;
  }
> = {
  "create-account": {
    stepNum: 1,
    title: "Enrol 1 — Create Account",
    subtitle: "Account & Mobile Credentials",
    nextHref: "/enrol/verify-otp/",
    nextLabel: "Send 6-Digit Verification OTP",
    prevHref: "/eligibility-check/",
  },
  "verify-otp": {
    stepNum: 2,
    title: "Enrol 2 — Verify Phone",
    subtitle: "6-Digit SMS Security Code",
    nextHref: "/enrol/personal-details/",
    nextLabel: "Verify & Continue to Personal KYC",
    prevHref: "/enrol/create-account/",
  },
  "personal-details": {
    stepNum: 3,
    title: "Enrol 3 — Personal & KYC",
    subtitle: "DOB, Address & BVN / NIN",
    nextHref: "/enrol/partner-details/",
    nextLabel: "Continue to Partner Details",
    prevHref: "/enrol/verify-otp/",
  },
  "partner-details": {
    stepNum: 4,
    title: "Enrol 4 — Partner Details",
    subtitle: "Spouse / Co-Borrower (or Skip)",
    nextHref: "/enrol/employment-income/",
    nextLabel: "Continue to Employment & Income",
    prevHref: "/enrol/personal-details/",
  },
  "employment-income": {
    stepNum: 5,
    title: "Enrol 5 — Work & Income",
    subtitle: "Employer & Monthly Net Pay (₦)",
    nextHref: "/enrol/consent/",
    nextLabel: "Continue to Privacy Consent",
    prevHref: "/enrol/partner-details/",
  },
  consent: {
    stepNum: 6,
    title: "Enrol 6 — Consent & Privacy",
    subtitle: "Hospital & Partner Bank Governance",
    nextHref: "/enrol/review/",
    nextLabel: "Review Enrolment Dossier",
    prevHref: "/enrol/employment-income/",
  },
  review: {
    stepNum: 7,
    title: "Enrol 7 — Review Application",
    subtitle: "Vestitude KYC Verification Check",
    nextHref: "/enrol/enrollee-id-issued/",
    nextLabel: "Complete KYC & Issue Enrollee ID",
    prevHref: "/enrol/consent/",
  },
  "enrollee-id-issued": {
    stepNum: 8,
    title: "Enrollee ID Issued",
    subtitle: "Unique Patient ID · HOPE-2026-00142",
    nextHref: "/clinics/",
    nextLabel: "Choose a Pre-Qualified AFRH Hospital",
    prevHref: "/enrol/review/",
  },
};

export function AppEnrolStepClient({ step }: { step: string }) {
  const meta = ENROL_META[step] ?? ENROL_META["create-account"];
  const baseScreen = getScreenByRoute(
    step === "enrollee-id-issued" ? "/enrollee-id-issued/" : "/signup/"
  );
  const [copied, setCopied] = useState(false);
  const [applyMode, setApplyMode] = useState<"Couple" | "Individual">("Couple");

  const copyId = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("HOPE-2026-00142");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <MobileFrameShell
      screen={
        baseScreen
          ? {
              ...baseScreen,
              title: meta.title,
              subtitle: meta.subtitle,
              route: `/enrol/${step}/`,
              prevRoute: meta.prevHref,
            }
          : undefined
      }
      hideBottomTabs
    >
      <div className="space-y-4">
        {/* Progress Header */}
        <div className="rounded-2xl bg-navy-900 text-neutral-0 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <Badge tone="hope" size="sm">
              Step {meta.stepNum} of 8
            </Badge>
            <code className="text-[10px] font-mono text-teal-300">
              /enrol/{step}/
            </code>
          </div>
          <div className="grid grid-cols-8 gap-1">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className={`h-1.5 rounded-full ${
                  n < meta.stepNum
                    ? "bg-teal-400"
                    : n === meta.stepNum
                    ? "bg-gold-300"
                    : "bg-navy-700"
                }`}
              />
            ))}
          </div>
        </div>

        {step === "create-account" && (
          <Card variant="base" padding="sm" className="space-y-3">
            <Input label="Full legal name" defaultValue="Adaeze Okafor" />
            <Input
              label="Email address"
              type="email"
              defaultValue="adaeze.okafor@example.com"
            />
            <Input
              label="Mobile phone number"
              prefixText="+234"
              defaultValue="803 412 8890"
            />
            <Input
              label="Create security password"
              type="password"
              defaultValue="ProjectHope2026!"
            />
          </Card>
        )}

        {step === "verify-otp" && (
          <Card variant="base" padding="md" className="space-y-4 text-center">
            <p className="text-xs text-neutral-700">
              Enter the 6-digit verification code sent to{" "}
              <strong className="text-navy-900">+234 803 412 8890</strong>
            </p>
            <div className="grid grid-cols-6 gap-1.5">
              {["4", "8", "2", "9", "1", "6"].map((d, idx) => (
                <div
                  key={idx}
                  className="h-12 rounded-xl border-2 border-navy-900 bg-navy-50 flex items-center justify-center text-lg font-extrabold text-navy-900 tabular-nums"
                >
                  {d}
                </div>
              ))}
            </div>
            <p className="text-[11px] text-teal-700 font-semibold">
              Mobile number verified · Resend code in 0:45
            </p>
          </Card>
        )}

        {step === "personal-details" && (
          <Card variant="base" padding="sm" className="space-y-3">
            <Input label="Date of birth" type="date" defaultValue="1992-06-14" />
            <Input
              label="Residential address"
              defaultValue="18 Admiralty Way, Lekki Phase 1, Lagos"
            />
            <Input
              label="11-Digit BVN or NIN"
              defaultValue="22481904412"
              helperText="Verified by Vestitude Operations (Whimsical Step 3)."
            />
          </Card>
        )}

        {step === "partner-details" && (
          <Card variant="base" padding="sm" className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy-900">
                Link Spouse / Partner?
              </span>
              <Link
                href="/enrol/employment-income/"
                className="text-[11px] font-bold text-teal-700 underline"
              >
                Applying solo? Skip →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(["Couple", "Individual"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setApplyMode(m)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border-2 flex items-center justify-center gap-1.5 ${
                    applyMode === m
                      ? "bg-teal-50 border-teal-600 text-navy-900"
                      : "bg-neutral-0 border-neutral-200 text-neutral-600"
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  {m}
                </button>
              ))}
            </div>
            {applyMode === "Couple" && (
              <>
                <Input
                  label="Partner full name"
                  defaultValue="Tunde Okafor"
                />
                <Input
                  label="Partner mobile number"
                  prefixText="+234"
                  defaultValue="803 519 2201"
                />
              </>
            )}
          </Card>
        )}

        {step === "employment-income" && (
          <Card variant="base" padding="sm" className="space-y-3">
            <Input
              label="Employer or business name"
              defaultValue="Atlantic Energy & Infrastructure Ltd"
            />
            <Input
              label="Monthly net income"
              prefixText="₦"
              defaultValue="780,000"
            />
            <Input
              label="Salary bank account"
              defaultValue="Salary Bank •••• 4242"
            />
          </Card>
        )}

        {step === "consent" && (
          <Card variant="base" padding="sm" className="space-y-2.5 text-xs text-neutral-700">
            {[
              "I authorise my chosen pre-qualified AFRH hospital to verify my Enrollee ID and upload my itemised treatment quotation.",
              "I understand that clinical decisions stay with the hospital, credit decisions stay with the partner bank, and funds are locked in a Controlled Escrow Account.",
              "I agree to the Vestitude Partners Limited data protection & programme terms.",
            ].map((txt) => (
              <label
                key={txt}
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-neutral-50 border border-neutral-200"
              >
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-0.5 w-4 h-4 accent-navy-900 rounded"
                />
                <span>{txt}</span>
              </label>
            ))}
          </Card>
        )}

        {step === "review" && (
          <Card variant="base" padding="sm" className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
              <span className="font-bold text-navy-900">
                Enrolment Dossier Summary
              </span>
              <Badge tone="success" size="sm">
                KYC Ready
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Primary Applicant</span>
              <strong className="text-navy-900">Adaeze Okafor</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Linked Co-Borrower</span>
              <strong className="text-navy-900">Tunde Okafor</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">BVN / NIN KYC</span>
              <strong className="text-teal-700 font-mono">Verified</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Monthly Net Inflow</span>
              <strong className="text-navy-900 tabular-nums">₦780,000</strong>
            </div>
          </Card>
        )}

        {step === "enrollee-id-issued" && (
          <Card variant="celebration" padding="sm" className="space-y-3 text-center">
            <Badge tone="hope" size="sm" icon={<Sparkles className="w-3 h-3" />}>
              Whimsical Step 4 · Unique Enrollee ID Issued
            </Badge>
            <h2 className="font-display text-xl font-semibold text-navy-900">
              Welcome to ProjectHope
            </h2>
            <div className="rounded-2xl bg-navy-900 text-neutral-0 p-4 text-left space-y-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase text-teal-300 font-bold">
                    Unique Patient ID
                  </p>
                  <p className="text-lg font-mono font-extrabold text-gold-300">
                    HOPE-2026-00142
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-neutral-0 text-navy-900 flex items-center justify-center">
                  <QrCode className="w-6 h-6" />
                </span>
              </div>
              <button
                type="button"
                onClick={copyId}
                className="w-full py-2 rounded-xl bg-navy-800 text-xs font-bold text-teal-300 flex items-center justify-center gap-1.5"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Copied HOPE-2026-00142
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy Enrollee ID
                  </>
                )}
              </button>
            </div>
          </Card>
        )}

        <Button
          variant="accent"
          size="lg"
          fullWidth
          href={meta.nextHref}
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          {meta.nextLabel}
        </Button>

        <p className="text-[11px] text-neutral-600 flex items-center gap-1.5 px-1">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
          Protected by Vestitude KYC governance &amp; clinical discretion.
        </p>
      </div>
    </MobileFrameShell>
  );
}
