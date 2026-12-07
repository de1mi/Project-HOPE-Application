"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import {
  ONBOARDING_SLIDES,
  OnboardingSlideView,
} from "../../components/onboarding/OnboardingSlideView";

export default function OnboardingPage() {
  const router = useRouter();
  const screen = getScreenByRoute("/onboarding/");
  const [activeSlide, setActiveSlide] = useState(0);
  const current = ONBOARDING_SLIDES[activeSlide];

  return (
    <MobileFrameShell screen={screen} hideBottomTabs hideTopBar cleanWhite>
      {/* Desktop Stage Quick Switcher for All 3 Pages */}
      <div className="hidden sm:flex items-center gap-1 fixed bottom-5 left-6 z-30 p-1 rounded-full bg-navy-900/90 border border-navy-700/80 shadow-xl backdrop-blur-md">
        {ONBOARDING_SLIDES.map((s, idx) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => setActiveSlide(idx)}
            className={[
              "px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer",
              activeSlide === idx
                ? "bg-teal-400 text-navy-900 shadow-xs"
                : "text-navy-200 hover:text-neutral-0",
            ].join(" ")}
          >
            {s.number}. {s.number === 1 ? "Care & Repay" : s.number === 2 ? "Accredited AFRH" : "Controlled Escrow"}
          </button>
        ))}
      </div>

      <OnboardingSlideView
        slide={current}
        onSelectSlide={setActiveSlide}
        onBack={() => {
          if (activeSlide > 0) {
            setActiveSlide((v) => v - 1);
          } else {
            router.push("/splash/");
          }
        }}
        onPrimaryAction={() => {
          if (activeSlide < ONBOARDING_SLIDES.length - 1) {
            setActiveSlide((v) => v + 1);
          } else {
            router.push("/eligibility-check/");
          }
        }}
      />
    </MobileFrameShell>
  );
}
