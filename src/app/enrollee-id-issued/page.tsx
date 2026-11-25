"use client";

import React, { useState } from "react";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import { ArrowRight, Check, Copy, QrCode, ShieldCheck, Sparkles } from "lucide-react";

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
      customTitle="Enrollee ID Pass"
      stickyFooter={
        <div className="space-y-2">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            href="/home/"
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            Continue to Home Dashboard
          </Button>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        {/* Celebration Header */}
        <div className="text-center space-y-1 px-2">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold-100 text-gold-800 text-[11px] font-bold">
            <Sparkles className="w-3 h-3" /> Vestitude KYC Verified
          </span>
          <h2 className="font-display text-2xl font-semibold text-navy-900 pt-1">
            Welcome, Adaeze
          </h2>
          <p className="text-xs text-neutral-600">
            Present your digital Enrollee Pass at any accredited AFRH fertility
            hospital.
          </p>
        </div>

        {/* Apple Wallet Style Digital Enrollee Pass */}
        <div className="rounded-[28px] bg-[image:var(--gradient-hope)] text-neutral-0 p-5 shadow-xl space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="/brand/projecthope-mark-reversed.svg"
                alt="ProjectHope"
                className="w-7 h-7 rounded-lg"
              />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-teal-300">
                  ProjectHope Digital Pass
                </p>
                <p className="text-xs font-semibold text-neutral-0">
                  AFRH Clinical Referral &amp; Escrow ID
                </p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-teal-400 text-navy-900 text-[10px] font-extrabold">
              ACTIVE
            </span>
          </div>

          {/* Center QR Code Box */}
          <div className="rounded-2xl bg-neutral-0 text-navy-900 p-4 flex items-center justify-between gap-3 shadow-inner">
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                Unique Enrollee ID
              </p>
              <p className="text-lg font-mono font-extrabold text-navy-900">
                HOPE-2026-00142
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 hover:underline"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3" /> Copied ID
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> Copy ID
                  </>
                )}
              </button>
            </div>
            <div className="w-16 h-16 rounded-xl bg-navy-50 flex items-center justify-center shrink-0">
              <QrCode className="w-12 h-12 text-navy-900" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
            <div>
              <p className="text-[10px] uppercase text-navy-200">
                Primary Enrollee
              </p>
              <p className="font-bold text-neutral-0">Adaeze Okafor</p>
            </div>
            <div>
              <p className="text-[10px] uppercase text-navy-200">
                Linked Co-Borrower
              </p>
              <p className="font-bold text-gold-300">Tunde Okafor</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 p-3 flex items-center gap-2.5 text-xs text-neutral-700">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
          <span>
            Unlocks priority consultation booking and verified quotation upload
            at all partner AFRH clinics.
          </span>
        </div>
      </div>
    </MobileFrameShell>
  );
}
