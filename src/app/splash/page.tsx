import React from "react";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { ArrowRight, Lock } from "lucide-react";

export default function SplashScreenPage() {
  const screen = getScreenByRoute("/splash/");

  return (
    <MobileFrameShell
      screen={screen}
      hideBottomTabs
      hideTopBar
      fullBleedDark
    >
      <div className="flex-1 flex flex-col justify-between py-4 relative overflow-hidden">
        {/* Decorative Hope Arc SVG */}
        <svg
          viewBox="0 0 360 180"
          fill="none"
          className="absolute top-6 left-1/2 -translate-x-1/2 w-[320px] opacity-35 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M20 155 A160 160 0 0 1 340 155"
            stroke="#E8BD72"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Top Brand Endorsement */}
        <div className="text-center pt-2 relative z-10">
          <Badge tone="hope" size="sm">
            A Vestitude Partners Initiative
          </Badge>
        </div>

        {/* Center Brand Identity */}
        <div className="my-auto py-6 text-center space-y-5 relative z-10">
          <div className="w-24 h-24 rounded-3xl bg-navy-950/60 border-2 border-gold-300/60 shadow-xl flex items-center justify-center mx-auto p-3">
            <img
              src="/brand/projecthope-mark-reversed.svg"
              alt="ProjectHope Symbol Mark"
              className="w-full h-full"
            />
          </div>

          <div className="space-y-1.5">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-neutral-0">
              Project<span className="text-teal-300">Hope</span>
            </h1>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-300">
              Financing New Beginnings
            </p>
          </div>

          <p className="text-xs text-navy-100 leading-relaxed max-w-[270px] mx-auto">
            Structured fertility treatment access &amp; purpose-bound healthcare
            financing through pre-qualified AFRH hospitals.
          </p>

          <div className="grid grid-cols-3 gap-2 pt-2 text-[10px]">
            <div className="rounded-xl bg-navy-950/50 border border-navy-700/80 p-2.5">
              <p className="font-bold text-teal-300">Controlled</p>
              <p className="text-navy-200 mt-0.5">Escrow Locked</p>
            </div>
            <div className="rounded-xl bg-navy-950/50 border border-navy-700/80 p-2.5">
              <p className="font-bold text-gold-300">Traceable</p>
              <p className="text-navy-200 mt-0.5">Direct Payout</p>
            </div>
            <div className="rounded-xl bg-navy-950/50 border border-navy-700/80 p-2.5">
              <p className="font-bold text-teal-300">Impactful</p>
              <p className="text-navy-200 mt-0.5">6–24m Tenor</p>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Actions */}
        <div className="space-y-2.5 relative z-10">
          <Button
            variant="accent"
            size="lg"
            fullWidth
            href="/onboarding/"
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            Begin your journey
          </Button>
          <Button variant="on-dark-outline" size="md" fullWidth href="/login/">
            I have an Enrollee ID — Log In
          </Button>
          <p className="text-[10px] text-center text-navy-200 flex items-center justify-center gap-1 pt-1">
            <Lock className="w-3 h-3 text-teal-300 shrink-0" />
            <span>Purpose-bound funds · Never paid out as cash</span>
          </p>
        </div>
      </div>
    </MobileFrameShell>
  );
}
