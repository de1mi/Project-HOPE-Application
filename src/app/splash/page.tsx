"use client";

import React, { useEffect, useState } from "react";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import { VestitudeProjectByBadge } from "../../components/brand/VestitudeTrustMarks";

type SplashPhase = "intro" | "welcome";

export default function SplashScreenPage() {
  const screen = getScreenByRoute("/splash/");
  const [phase, setPhase] = useState<SplashPhase>("intro");
  const [lockedByReviewer, setLockedByReviewer] = useState(false);

  useEffect(() => {
    if (lockedByReviewer) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("welcome");
      return;
    }

    if (phase === "intro") {
      const timer = window.setTimeout(() => {
        setPhase("welcome");
      }, 1500);
      return () => window.clearTimeout(timer);
    }
  }, [phase, lockedByReviewer]);

  const selectPhase = (next: SplashPhase) => {
    setLockedByReviewer(true);
    setPhase(next);
  };

  const stageSwitcher = (
    <div className="flex items-center gap-1.5 p-1 rounded-full bg-navy-900/90 border border-navy-700/80 shadow-xl backdrop-blur-md">
      <button
        type="button"
        onClick={() => selectPhase("intro")}
        className={[
          "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap",
          phase === "intro"
            ? "bg-teal-400 text-navy-900 shadow-xs"
            : "text-navy-200 hover:text-neutral-0",
        ].join(" ")}
      >
        1. Splash Intro
      </button>
      <button
        type="button"
        onClick={() => selectPhase("welcome")}
        className={[
          "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap",
          phase === "welcome"
            ? "bg-teal-400 text-navy-900 shadow-xs"
            : "text-navy-200 hover:text-neutral-0",
        ].join(" ")}
      >
        2. Welcome Screen
      </button>
    </div>
  );

  return (
    <MobileFrameShell
      screen={screen}
      hideBottomTabs
      hideTopBar
      splashFade
      stageBottomLeft={stageSwitcher}
    >
      {/* Screen Container */}
      <div className="relative flex-1 flex flex-col w-full h-full overflow-hidden bg-neutral-0">
        {/* PHASE 1: Pure Brand Splash Intro (Left Inspiration Screen) */}
        <div
          role="button"
          tabIndex={phase === "intro" ? 0 : -1}
          aria-label="Project HOPE splash screen, tap to continue"
          onClick={() => selectPhase("welcome")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              selectPhase("welcome");
            }
          }}
          className={[
            "absolute inset-0 z-10 flex flex-col items-center justify-center px-6 cursor-pointer transition-all duration-500 ease-out",
            phase === "intro"
              ? "opacity-100 scale-100 pointer-events-auto"
              : "opacity-0 scale-[1.02] pointer-events-none",
          ].join(" ")}
          style={{
            background:
              "linear-gradient(180deg, var(--navy-900) 0%, var(--navy-800) 38%, var(--teal-600) 76%, var(--teal-400) 100%)",
          }}
        >
          {/* Centered Official Project HOPE Lockup */}
          <div className="-translate-y-4 flex flex-col items-center text-center gap-3">
            <img
              src="/brand/projecthope-logo-official-reversed.png"
              alt="Project HOPE"
              className="w-[216px] h-auto select-none"
            />
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-navy-100/90">
              Financing New Beginnings
            </p>
            <VestitudeProjectByBadge className="mt-4" />
          </div>

          {/* Subtle Bottom Tap Cue */}
          <p className="absolute bottom-8 text-[11px] font-medium text-neutral-0/85">
            Tap anywhere to continue
          </p>
        </div>

        {/* PHASE 2: Welcome / Get Started Entry */}
        <div
          className={[
            "relative flex-1 flex flex-col justify-between transition-all duration-500 ease-out bg-neutral-0",
            phase === "welcome"
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3 pointer-events-none",
          ].join(" ")}
        >
          {/* Full-Bleed Upper Hero Visual with Top Navy Scrim & Seamless White Bottom Melt */}
          <div className="relative h-[54%] w-full overflow-hidden shrink-0">
            <img
              src="/images/welcome-ivf-sphere.jpg"
              alt="Fertility care and new beginnings"
              className="w-full h-full object-cover object-[70%_45%] select-none pointer-events-none"
            />
            {/* Top Navy Scrim for Status Bar & Reversed Logo Contrast */}
            <div
              className="absolute inset-x-0 top-0 h-32 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(8, 17, 97, 0.78) 0%, rgba(8, 17, 97, 0.36) 55%, rgba(8, 17, 97, 0) 100%)",
              }}
              aria-hidden="true"
            />
            {/* Seamless Bottom Fade into White Canvas */}
            <div
              className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.82) 72%, var(--neutral-0) 100%)",
              }}
              aria-hidden="true"
            />

            {/* Compact Centered Top Project HOPE Logo */}
            <div className="absolute inset-x-0 top-0 z-10 pt-14 flex flex-col items-center justify-center">
              <img
                src="/brand/projecthope-logo-official-reversed.png"
                alt="Project HOPE"
                className="w-[138px] h-auto select-none drop-shadow-sm"
              />
            </div>
          </div>

          {/* Clean White Lower Section: Vestitude Seal + Headline + Stacked Pill CTAs + Endorsement */}
          <div className="relative z-10 px-6 pb-8 pt-2 flex-1 flex flex-col justify-end items-center bg-neutral-0">
            <VestitudeProjectByBadge tone="light" className="mb-3.5" />
            <h1 className="font-display text-[23px] leading-[1.22] font-semibold tracking-tight text-navy-900 text-center">
              Financing New Beginnings.
              <br />
              Care now, repay over time
            </h1>

            <div className="w-full space-y-2.5 mt-6">
              <Button variant="primary" size="lg" fullWidth href="/onboarding/">
                Get Started
              </Button>
              <Button variant="soft" size="lg" fullWidth href="/login/">
                I already have an account
              </Button>
            </div>

            <p className="mt-4 text-center text-[11px] leading-relaxed text-neutral-600 max-w-[260px]">
              A <strong className="font-semibold text-navy-900">Vestitude Partners</strong> initiative · Purpose-bound funds paid directly to clinics
            </p>
          </div>
        </div>
      </div>
    </MobileFrameShell>
  );
}
