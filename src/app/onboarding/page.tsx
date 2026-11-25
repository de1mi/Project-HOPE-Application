"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import {
  ArrowRight,
  Building2,
  HeartHandshake,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const SLIDES = [
  {
    number: 1,
    tag: "Fertility Care Now · Repay Over Time",
    title: "Begin your fertility treatment without the upfront burden.",
    body: "1 in 3 couples in Nigeria face infertility. ProjectHope connects you to accredited AFRH fertility hospitals today while spreading treatment costs across 6 to 24 monthly instalments.",
    stat: "6 – 24 Months",
    statSub: "Flexible repayment tenor for individuals & couples",
    icon: <HeartHandshake className="w-7 h-7 text-gold-300" />,
  },
  {
    number: 2,
    tag: "Accredited AFRH Network",
    title: "Pre-qualified specialists & verified treatment quotes.",
    body: "Book your consultation using your digital Enrollee ID pass. Your doctor formulates your IVF/ICSI protocol and uploads an official itemised quotation directly to your app.",
    stat: "100% Clinical Privacy",
    statSub: "Medical decisions stay strictly with your doctor",
    icon: <Building2 className="w-7 h-7 text-teal-300" />,
  },
  {
    number: 3,
    tag: "Purpose-Bound Controlled Escrow",
    title: "Your partner bank pays your hospital directly.",
    body: "Approved funds are locked in a designated Controlled Escrow Account in your name and released directly to your fertility clinic via Dual-Authorization — never as spendable cash.",
    stat: "Zero Cash Diversion",
    statSub: "Automated NIBSS Direct Debit or Salary Deduction",
    icon: <ShieldCheck className="w-7 h-7 text-gold-300" />,
  },
];

export default function OnboardingPage() {
  const screen = getScreenByRoute("/onboarding/");
  const [activeSlide, setActiveSlide] = useState(0);
  const current = SLIDES[activeSlide];

  return (
    <MobileFrameShell
      screen={screen}
      hideBottomTabs
      hideTopBar
      stickyFooter={
        <div className="space-y-2">
          {activeSlide < 2 ? (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => setActiveSlide((v) => v + 1)}
              trailingIcon={<ArrowRight className="w-4 h-4" />}
            >
              Continue
            </Button>
          ) : (
            <Button
              variant="accent"
              size="lg"
              fullWidth
              href="/eligibility-check/"
              trailingIcon={<ArrowRight className="w-4 h-4" />}
            >
              Check Eligibility (60 sec)
            </Button>
          )}
          <div className="flex items-center justify-between px-1 pt-0.5 text-xs">
            <Link
              href="/login/"
              className="font-semibold text-navy-900 hover:text-teal-700"
            >
              I have an account · Log In
            </Link>
            <Link
              href="/eligibility-check/"
              className="font-semibold text-neutral-500 hover:text-navy-900"
            >
              Skip intro →
            </Link>
          </div>
        </div>
      }
    >
      <div className="flex flex-col justify-between h-full space-y-5 pt-1">
        {/* Top Story Progress Bars (Instagram/Revolut native mobile pattern) */}
        <div className="grid grid-cols-3 gap-1.5">
          {SLIDES.map((s, idx) => (
            <button
              key={s.number}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to onboarding slide ${s.number}`}
              className="py-1.5 focus:outline-none"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  idx === activeSlide
                    ? "bg-navy-900"
                    : idx < activeSlide
                    ? "bg-teal-500"
                    : "bg-neutral-300"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Native Mobile Hero Visual Card */}
        <div className="rounded-[28px] bg-[image:var(--gradient-hope)] text-neutral-0 p-6 shadow-lg relative overflow-hidden space-y-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/60 border border-gold-300/40 text-[11px] font-semibold text-gold-300">
              <Sparkles className="w-3 h-3" />
              {current.tag}
            </span>
            <span className="text-xs font-mono text-teal-300 font-bold">
              {current.number}/3
            </span>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-navy-950/60 border border-teal-300/30 flex items-center justify-center shadow-md">
            {current.icon}
          </div>

          <div className="rounded-2xl bg-navy-950/55 border border-navy-700/80 p-3.5">
            <p className="text-lg font-extrabold text-neutral-0">
              {current.stat}
            </p>
            <p className="text-[11px] text-navy-200 mt-0.5">
              {current.statSub}
            </p>
          </div>
        </div>

        {/* Clean Editorial Copy */}
        <div className="space-y-2.5 px-1">
          <h1 className="font-display text-[23px] font-semibold text-navy-900 leading-snug">
            {current.title}
          </h1>
          <p className="text-[13px] text-neutral-700 leading-relaxed">
            {current.body}
          </p>
        </div>

        {/* Bottom Trust Pill */}
        <div className="rounded-2xl bg-neutral-0 border border-neutral-200/90 p-3 flex items-center gap-2.5 text-xs text-navy-900 font-semibold shadow-2xs">
          <span className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4" />
          </span>
          <span className="text-[11px] text-neutral-700 leading-snug">
            Operated by <strong className="text-navy-900">Vestitude Partners</strong> · Purpose-bound healthcare financing
          </span>
        </div>
      </div>
    </MobileFrameShell>
  );
}
