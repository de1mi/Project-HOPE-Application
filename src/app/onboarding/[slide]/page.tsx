import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { ArrowRight, Building2, HeartHandshake, Lock, ShieldCheck } from "lucide-react";

const SLIDE_MAP: Record<
  string,
  {
    number: number;
    badge: string;
    title: string;
    body: string;
    highlight: string;
    nextHref: string;
    nextLabel: string;
  }
> = {
  welcome: {
    number: 1,
    badge: "Slide 1 of 3 · Empathy & Access",
    title: "You don't have to pay the entire fertility bill upfront.",
    body: "1 in 3 eligible couples in Nigeria experience infertility. ProjectHope bridges the upfront affordability gap so you can begin care at a pre-qualified fertility hospital now and repay over 6 to 24 months.",
    highlight: "Welcomes both individuals and couples across Nigeria.",
    nextHref: "/onboarding/how-it-works/",
    nextLabel: "Next: How ProjectHope Works (2/3)",
  },
  "how-it-works": {
    number: 2,
    badge: "Slide 2 of 3 · 5-Stage Programme Flow",
    title: "Enrol → Assess → Underwrite → Disburse → Repay.",
    body: "Receive your unique Enrollee ID (HOPE-2026-XXXXX), attend clinical assessment at an AFRH-accredited hospital, receive an official itemised quotation, and apply for independent partner bank underwriting.",
    highlight: "Clinical decisions stay with the hospital. Credit decisions stay with the bank.",
    nextHref: "/onboarding/controlled-care/",
    nextLabel: "Next: Controlled Escrow Protection (3/3)",
  },
  "controlled-care": {
    number: 3,
    badge: "Slide 3 of 3 · Controlled Escrow Protection",
    title: "Purpose-bound funds paid directly to your hospital.",
    body: "Approved treatment financing is placed in a designated Controlled Escrow Account and released directly to your pre-qualified hospital via Dual-Authorization — never handed out as unrestricted cash.",
    highlight: "Repay predictably via NIBSS Direct Debit or Salary Deduction.",
    nextHref: "/eligibility-check/",
    nextLabel: "Start Eligibility Pre-Check",
  },
};

export function generateStaticParams() {
  return [
    { slide: "welcome" },
    { slide: "how-it-works" },
    { slide: "controlled-care" },
  ];
}

export default async function OnboardingSlideSubPage({
  params,
}: {
  params: Promise<{ slide: string }>;
}) {
  const { slide } = await params;
  const data = SLIDE_MAP[slide] ?? SLIDE_MAP.welcome;
  const screen = getScreenByRoute("/onboarding/");

  return (
    <MobileFrameShell screen={screen} hideBottomTabs>
      <div className="space-y-4">
        <Card variant="warm" padding="md" className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge tone="hope" size="sm">
              {data.badge}
            </Badge>
            <span className="w-10 h-10 rounded-2xl bg-neutral-0 border border-gold-200 flex items-center justify-center">
              {data.number === 1 ? (
                <HeartHandshake className="w-5 h-5 text-gold-600" />
              ) : data.number === 2 ? (
                <Building2 className="w-5 h-5 text-teal-700" />
              ) : (
                <ShieldCheck className="w-5 h-5 text-navy-900" />
              )}
            </span>
          </div>

          <h1 className="font-display text-2xl font-semibold text-navy-900 leading-snug">
            {data.title}
          </h1>

          <p className="text-xs text-neutral-700 leading-relaxed">{data.body}</p>

          <div className="rounded-xl bg-neutral-0 p-3 border border-gold-200 text-xs font-semibold text-navy-900 flex items-center gap-2">
            <Lock className="w-4 h-4 text-teal-700 shrink-0" />
            <span>{data.highlight}</span>
          </div>
        </Card>

        <div className="space-y-2.5">
          <Button
            variant="accent"
            size="lg"
            fullWidth
            href={data.nextHref}
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            {data.nextLabel}
          </Button>
          <Button variant="secondary" size="md" fullWidth href="/login/">
            I already have an Enrollee ID — Log In
          </Button>
        </div>
      </div>
    </MobileFrameShell>
  );
}
