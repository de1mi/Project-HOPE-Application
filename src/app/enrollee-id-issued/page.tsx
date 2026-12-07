"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import {
  Building2,
  Check,
  ChevronRight,
  Copy,
  HelpCircle,
  QrCode,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

const MENU_ROWS = [
  {
    label: "Full QR Clinic Pass",
    href: "/home/id-badge/",
    icon: <QrCode className="w-[18px] h-[18px] text-navy-900" />,
  },
  {
    label: "Accredited AFRH Clinics",
    href: "/clinics/",
    icon: <Building2 className="w-[18px] h-[18px] text-navy-900" />,
  },
  {
    label: "Linked Spouse · Tunde Okafor",
    href: "/profile/partner/",
    icon: <Users className="w-[18px] h-[18px] text-navy-900" />,
  },
  {
    label: "Security & PIN",
    href: "/profile/security/",
    icon: <ShieldCheck className="w-[18px] h-[18px] text-navy-900" />,
  },
] as const;

export default function EnrolleeIdIssuedPage() {
  const screen = getScreenByRoute("/enrollee-id-issued/");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("HOPE-2026-00142");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <MobileFrameShell
      screen={screen}
      hideBottomTabs
      hideTopBar
      cleanWhite
      stickyFooter={
        <Button
          variant="primary"
          size="lg"
          fullWidth
          href="/home/"
          className="bg-navy-800 hover:bg-navy-900 shadow-[0_10px_24px_-6px_rgba(8,17,97,0.35)]"
        >
          Continue to Home
        </Button>
      }
    >
      <div className="flex-1 flex flex-col bg-neutral-0 pt-2 pb-2">
        {/* Minimal Top Action Bar (Close X & Help ?) */}
        <div className="flex items-center justify-between -mx-1.5 mb-3">
          <Link
            href="/home/"
            aria-label="Go to dashboard"
            className="w-9 h-9 rounded-full flex items-center justify-center text-neutral-600 hover:text-navy-900 hover:bg-neutral-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </Link>
          <Link
            href="/home/concierge/"
            aria-label="Care Concierge Help"
            className="w-9 h-9 rounded-full flex items-center justify-center text-neutral-600 hover:text-navy-900 hover:bg-neutral-50 transition-colors"
          >
            <HelpCircle className="w-5 h-5" />
          </Link>
        </div>

        {/* Bold Left-Aligned Title */}
        <h1 className="font-display text-[26px] leading-tight font-semibold tracking-tight text-navy-900 mb-4">
          Enrollee ID Pass
        </h1>

        {/* Clean Profile Summary Row */}
        <Link
          href="/profile/"
          className="flex items-center justify-between gap-3 py-2 mb-4 group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-navy-900 text-gold-300 font-bold text-sm flex items-center justify-center shrink-0 ring-2 ring-teal-400/40">
              AO
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-navy-900 leading-snug">
                Hi, Adaeze
              </p>
              <p className="text-[12px] text-neutral-600 truncate">
                Vestitude KYC verified · Active enrollee
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-navy-900 transition-colors shrink-0" />
        </Link>

        {/* Hero Gradient Enrollee Pass Card */}
        <div className="rounded-[22px] bg-[image:var(--gradient-hope)] text-neutral-0 p-5 shadow-lg relative overflow-hidden mb-4">
          {/* Concentric Arc Backdrop Motif */}
          <svg
            viewBox="0 0 240 160"
            fill="none"
            className="absolute right-0 top-0 h-full w-44 pointer-events-none opacity-25"
            aria-hidden="true"
          >
            <circle cx="175" cy="80" r="76" stroke="var(--neutral-0)" strokeWidth="18" />
            <circle cx="175" cy="80" r="42" stroke="var(--teal-300)" strokeWidth="10" />
          </svg>

          {/* Tilted Floating QR Badge on Right */}
          <div
            className="absolute right-5 top-1/2 -translate-y-1/2 w-[78px] h-[90px] rounded-2xl bg-neutral-0/92 shadow-md rotate-[10deg] flex flex-col items-center justify-center p-2 pointer-events-none"
            aria-hidden="true"
          >
            <QrCode className="w-11 h-11 text-navy-900" />
            <span className="text-[8px] font-bold tracking-wider text-teal-700 uppercase mt-1">
              AFRH PASS
            </span>
          </div>

          {/* Left Pass Details & White Pill Action */}
          <div className="relative z-10 max-w-[190px] space-y-1.5">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-teal-300">
              Unique Enrollee ID
            </span>
            <p className="text-[19px] font-mono font-extrabold tracking-tight text-neutral-0 tabular-nums">
              HOPE-2026-00142
            </p>
            <p className="text-[11px] text-navy-100 leading-snug">
              Ready for AFRH clinic check-in &amp; quotation upload.
            </p>
            <div className="pt-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-0 text-navy-900 hover:bg-navy-50 active:scale-95 text-xs font-bold shadow-xs transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-success-600" />
                    <span>Copied ID</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Pass ID</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Clean Hairline-Divided Menu List */}
        <div className="divide-y divide-neutral-200/70">
          {MENU_ROWS.map((row) => (
            <Link
              key={row.label}
              href={row.href}
              className="py-3.5 px-1 flex items-center justify-between gap-3 hover:bg-neutral-50/70 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-6 h-6 flex items-center justify-center shrink-0">
                  {row.icon}
                </span>
                <span className="text-[13.5px] font-semibold text-navy-900 truncate">
                  {row.label}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </MobileFrameShell>
  );
}
