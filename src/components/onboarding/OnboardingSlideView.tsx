import React from "react";
import Link from "next/link";
import { Button } from "../ui/Button";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Compass,
  LogIn,
} from "lucide-react";

export interface OnboardingCardRow {
  label: string;
  value: string;
  verified?: boolean;
}

export interface OnboardingSlideData {
  number: 1 | 2 | 3;
  slug: "welcome" | "how-it-works" | "controlled-care";
  headingLine1: string;
  headingLine2: string;
  rows: [OnboardingCardRow, OnboardingCardRow, OnboardingCardRow];
  helperPrompt: string;
  helperHref: string;
  ctaLabel: string;
  ctaHref: string;
  backHref: string;
}

export const ONBOARDING_SLIDES: OnboardingSlideData[] = [
  {
    number: 1,
    slug: "welcome",
    headingLine1: "Fertility care now.",
    headingLine2: "Repay over time",
    rows: [
      {
        label: "Flexible Tenor",
        value: "6 – 24 monthly instalments",
        verified: true,
      },
      {
        label: "Who Can Enrol",
        value: "Individuals & couples across Nigeria",
        verified: true,
      },
      {
        label: "Upfront Barrier",
        value: "Start care without paying the full sum upfront",
      },
    ],
    helperPrompt: "Already have an Enrollee ID?",
    helperHref: "/login/",
    ctaLabel: "Continue",
    ctaHref: "/onboarding/how-it-works/",
    backHref: "/splash/",
  },
  {
    number: 2,
    slug: "how-it-works",
    headingLine1: "Accredited AFRH",
    headingLine2: "fertility clinics",
    rows: [
      {
        label: "Hospital Network",
        value: "Pre-qualified AFRH member centres",
        verified: true,
      },
      {
        label: "Digital Check-In",
        value: "Book consultations with Enrollee ID",
        verified: true,
      },
      {
        label: "Treatment Plan",
        value: "Official itemised IVF / ICSI quotation",
      },
    ],
    helperPrompt: "Clinical decisions stay with your doctor",
    helperHref: "/clinics/",
    ctaLabel: "Continue",
    ctaHref: "/onboarding/controlled-care/",
    backHref: "/onboarding/welcome/",
  },
  {
    number: 3,
    slug: "controlled-care",
    headingLine1: "Purpose-bound",
    headingLine2: "controlled escrow",
    rows: [
      {
        label: "Direct Settlement",
        value: "Partner bank pays the hospital directly",
        verified: true,
      },
      {
        label: "Escrow Protection",
        value: "Dual-authorized release · never cash",
        verified: true,
      },
      {
        label: "Repayment Setup",
        value: "NIBSS direct debit or salary deduction",
      },
    ],
    helperPrompt: "Credit decisions stay with the partner bank",
    helperHref: "/login/",
    ctaLabel: "Check Eligibility",
    ctaHref: "/eligibility-check/",
    backHref: "/onboarding/how-it-works/",
  },
];

export interface OnboardingSlideViewProps {
  slide: OnboardingSlideData;
  onBack?: () => void;
  onPrimaryAction?: () => void;
  onSelectSlide?: (index: number) => void;
}

export function OnboardingSlideView({
  slide,
  onBack,
  onPrimaryAction,
  onSelectSlide,
}: OnboardingSlideViewProps) {
  return (
    <div className="flex-1 flex flex-col justify-between bg-neutral-0 pt-2 pb-3">
      {/* Minimal Top Navigation Row (Clean < chevron + subtle 3-dot progress) */}
      <div>
        <div className="flex items-center justify-between -ml-2 mb-6">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="w-10 h-10 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-50 active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          ) : (
            <Link
              href={slide.backHref}
              aria-label="Go back"
              className="w-10 h-10 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-50 active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
          )}

          {/* Subtle minimal step dots */}
          <div className="flex items-center gap-1.5 pr-1" aria-label={`Step ${slide.number} of 3`}>
            {ONBOARDING_SLIDES.map((s, idx) => {
              const isCurrent = s.number === slide.number;
              const dotClass = [
                "h-1.5 rounded-full transition-all duration-200",
                isCurrent ? "w-5 bg-navy-800" : "w-1.5 bg-neutral-200",
              ].join(" ");

              if (onSelectSlide) {
                return (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => onSelectSlide(idx)}
                    aria-label={`View step ${s.number}: ${s.headingLine1}`}
                    className="py-2 px-0.5 cursor-pointer"
                  >
                    <span className={`block ${dotClass}`} />
                  </button>
                );
              }

              return (
                <Link
                  key={s.slug}
                  href={`/onboarding/${s.slug}/`}
                  aria-label={`View step ${s.number}: ${s.headingLine1}`}
                  className="py-2 px-0.5"
                >
                  <span className={`block ${dotClass}`} />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bold Left-Aligned Brand Heading */}
        <h1 className="font-display text-[26px] leading-[1.18] font-semibold tracking-tight text-navy-800 mb-7">
          {slide.headingLine1}
          <br />
          {slide.headingLine2}
        </h1>

        {/* 3 Stacked Soft Floating White Cards */}
        <div className="space-y-3">
          {slide.rows.map((row) => (
            <div
              key={row.label}
              className="rounded-2xl bg-neutral-0 px-4 py-3.5 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-neutral-500 leading-none">
                  {row.label}
                </p>
                <p className="text-[14px] font-semibold text-navy-900 leading-snug mt-1.5">
                  {row.value}
                </p>
              </div>
              {row.verified && (
                <span
                  className="w-6 h-6 rounded-full bg-success-50 text-success-600 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Right-Aligned Micro-Link Row */}
        <div className="mt-4 flex justify-end">
          <Link
            href={slide.helperHref}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-neutral-700 hover:text-navy-900 transition-colors"
          >
            <span>{slide.helperPrompt}</span>
            <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
          </Link>
        </div>

        {/* Prominent Pill Primary CTA */}
        <div className="mt-6">
          {onPrimaryAction ? (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={onPrimaryAction}
              className="bg-navy-800 hover:bg-navy-900 shadow-[0_10px_24px_-6px_rgba(8,17,97,0.38)]"
            >
              {slide.ctaLabel}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              href={slide.ctaHref}
              className="bg-navy-800 hover:bg-navy-900 shadow-[0_10px_24px_-6px_rgba(8,17,97,0.38)]"
            >
              {slide.ctaLabel}
            </Button>
          )}
        </div>
      </div>

      {/* Bottom Quick-Action Section (Matching Dual Floating White Tiles) */}
      <div className="pt-6 pb-2 flex flex-col items-center">
        <p className="text-[12px] font-medium text-neutral-700 mb-3.5">
          Or jump straight to
        </p>
        <div className="flex items-center justify-center gap-3.5">
          <Link
            href="/login/"
            className="h-12 px-5 rounded-2xl bg-neutral-0 border border-neutral-200/50 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-navy-200 active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold text-navy-900"
          >
            <LogIn className="w-4 h-4 text-navy-800" />
            <span>Sign In</span>
          </Link>
          <Link
            href="/eligibility-check/"
            className="h-12 px-5 rounded-2xl bg-neutral-0 border border-neutral-200/50 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-teal-300 active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold text-navy-900"
          >
            <Compass className="w-4 h-4 text-teal-600" />
            <span>Skip Intro</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
