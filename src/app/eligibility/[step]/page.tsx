import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";

const STEP_MAP: Record<
  string,
  {
    badge: string;
    tone: "info" | "accent" | "success" | "neutral";
    title: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  }
> = {
  start: {
    badge: "Eligibility Pre-Check · Intro",
    tone: "info",
    title: "Check your preliminary eligibility in 60 seconds.",
    body: "This soft pre-check confirms basic programme criteria (residency, age bracket, and income band) without impacting your credit score.",
    ctaLabel: "Step 1: Applicant Profile",
    ctaHref: "/eligibility/profile/",
  },
  profile: {
    badge: "Step 1 of 2 · Applicant Profile",
    tone: "accent",
    title: "Applying as an Individual or Couple",
    body: "ProjectHope welcomes both individuals and couples across all 36 states and FCT Abuja. Couples can link a spouse or co-borrower to strengthen affordability.",
    ctaLabel: "Step 2: Employment & Finances",
    ctaHref: "/eligibility/finances/",
  },
  finances: {
    badge: "Step 2 of 2 · Work & Income",
    tone: "accent",
    title: "Monthly Income & Repayment Comfort",
    body: "Your partner bank uses your net monthly inflows and existing loan obligations to structure a comfortable 6 to 24 month repayment schedule.",
    ctaLabel: "See Result: Likely Eligible",
    ctaHref: "/eligibility/eligible/",
    secondaryLabel: "Preview Compassionate Not-Eligible Screen",
    secondaryHref: "/eligibility/not-eligible/",
  },
  eligible: {
    badge: "Outcome · Likely Eligible",
    tone: "success",
    title: "You meet ProjectHope's preliminary criteria.",
    body: "You can now proceed to create your account, complete BVN/NIN KYC verification with Vestitude Operations, and receive your Unique Enrollee ID (HOPE-2026-XXXXX).",
    ctaLabel: "Continue to Sign Up (KYC)",
    ctaHref: "/signup/",
    secondaryLabel: "Returning Enrollee — Log In",
    secondaryHref: "/login/",
  },
  "not-eligible": {
    badge: "Outcome · Not Eligible Alone Yet",
    tone: "neutral",
    title: "Let's explore supportive options together.",
    body: "Based on the preliminary income threshold, a single-applicant loan may exceed recommended affordability limits. You can add a spouse/guarantor co-borrower, increase your equity contribution, or speak confidentially with our Care Concierge.",
    ctaLabel: "Speak with Vestitude Care Concierge",
    ctaHref: "/home/concierge/",
    secondaryLabel: "Re-try Eligibility Check",
    secondaryHref: "/eligibility-check/",
  },
};

export function generateStaticParams() {
  return [
    { step: "start" },
    { step: "profile" },
    { step: "finances" },
    { step: "eligible" },
    { step: "not-eligible" },
  ];
}

export default async function EligibilitySubStepPage({
  params,
}: {
  params: Promise<{ step: string }>;
}) {
  const { step } = await params;
  const data = STEP_MAP[step] ?? STEP_MAP.start;
  const screen = getScreenByRoute("/eligibility-check/");

  return (
    <MobileFrameShell screen={screen} hideBottomTabs>
      <div className="space-y-4">
        <Card
          variant={step === "not-eligible" ? "warm" : step === "eligible" ? "accent" : "base"}
          padding="md"
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <Badge
              tone={data.tone}
              size="sm"
              icon={
                step === "eligible" ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <HeartHandshake className="w-3.5 h-3.5" />
                )
              }
            >
              {data.badge}
            </Badge>
            <code className="text-[10px] font-mono text-teal-800">
              /eligibility/{step}/
            </code>
          </div>

          <h1 className="font-display text-2xl font-semibold text-navy-900 leading-snug">
            {data.title}
          </h1>

          <p className="text-xs text-neutral-700 leading-relaxed">{data.body}</p>

          <div className="rounded-xl bg-neutral-0 p-3 border border-neutral-200 text-[11px] text-neutral-700 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
            <span>
              Final credit eligibility is determined independently by the
              partner bank.
            </span>
          </div>
        </Card>

        <div className="space-y-2.5">
          <Button
            variant="accent"
            size="lg"
            fullWidth
            href={data.ctaHref}
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            {data.ctaLabel}
          </Button>
          {data.secondaryHref && data.secondaryLabel && (
            <Button
              variant="secondary"
              size="md"
              fullWidth
              href={data.secondaryHref}
            >
              {data.secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </MobileFrameShell>
  );
}
