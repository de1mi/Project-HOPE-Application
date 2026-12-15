"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import { ProjectBySealIcon } from "../../components/brand/VestitudeTrustMarks";
import { useLinkedPartners } from "../../context/LinkedPartnersContext";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Fingerprint,
  Landmark,
  Users,
} from "lucide-react";

export default function SignUpPage() {
  const screen = getScreenByRoute("/signup/");
  const { partners, loginAsPrincipal } = useLinkedPartners();
  const [fullName, setFullName] = useState("Adaeze Okafor");
  const [phone, setPhone] = useState("+234 803 412 8890");
  const [kycMode, setKycMode] = useState<"BVN" | "NIN">("BVN");
  const [kycNumber, setKycNumber] = useState("22481904412");
  const [consentChecked, setConsentChecked] = useState(true);

  const nameValid = fullName.trim().length >= 3;
  const phoneValid = phone.replace(/\D/g, "").length >= 10;
  const kycValid = kycNumber.replace(/\D/g, "").length === 11;

  return (
    <MobileFrameShell screen={screen} hideBottomTabs hideTopBar cleanWhite>
      <div className="flex-1 flex flex-col justify-between bg-neutral-0 pt-2 pb-3">
        <div>
          {/* Minimal Top Navigation Row */}
          <div className="flex items-center justify-between -ml-2 mb-5">
            <Link
              href="/eligibility-check/"
              aria-label="Go back"
              className="w-10 h-10 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-50 active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-navy-800 bg-navy-50 pl-1.5 pr-3 py-1 rounded-full">
              <ProjectBySealIcon className="w-[20px] h-[20px] text-navy-800" />
              <span>Vestitude KYC</span>
            </span>
          </div>

          {/* Bold Left-Aligned Heading */}
          <h1 className="font-display text-[28px] leading-[1.15] font-semibold tracking-tight text-navy-800 mb-6">
            Sign up
          </h1>

          {/* 3 Stacked Soft Floating White Input Cards */}
          <div className="space-y-3">
            {/* Card 1: Full Name */}
            <label className="block rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] focus-within:border-navy-600 transition-colors">
              <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                Full legal name
              </span>
              <div className="flex items-center justify-between gap-2 mt-1.5">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter full legal name"
                  className="w-full bg-transparent text-[14px] font-medium text-navy-900 placeholder:text-neutral-400 focus:outline-none"
                />
                {nameValid && (
                  <span
                    className="text-success-600 flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                )}
              </div>
            </label>

            {/* Card 2: Mobile Number */}
            <label className="block rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] focus-within:border-navy-600 transition-colors">
              <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                Mobile number
              </span>
              <div className="flex items-center justify-between gap-2 mt-1.5">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full bg-transparent text-[14px] font-medium text-navy-900 placeholder:text-neutral-400 tabular-nums focus:outline-none"
                />
                {phoneValid && (
                  <span
                    className="text-success-600 flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                )}
              </div>
            </label>

            {/* Card 3: 11-Digit BVN or NIN */}
            <label className="block rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] focus-within:border-navy-600 transition-colors">
              <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                11-Digit {kycMode}
              </span>
              <div className="flex items-center justify-between gap-2 mt-1.5">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={11}
                  value={kycNumber}
                  onChange={(e) => setKycNumber(e.target.value)}
                  placeholder={`Enter 11-digit ${kycMode}`}
                  className="w-full bg-transparent text-[14px] font-medium text-navy-900 placeholder:text-neutral-400 tabular-nums tracking-wide focus:outline-none"
                />
                {kycValid && (
                  <span
                    className="text-success-600 flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                )}
              </div>
            </label>
          </div>

          {/* Link Partners Entry & KYC Consent */}
          <div className="mt-3.5 flex items-center justify-between gap-2 px-0.5">
            <Link
              href="/signup/link-partners/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-teal-50 text-navy-900 ring-1 ring-teal-500/80 hover:bg-teal-100/80 transition-all"
            >
              <Users className="w-3.5 h-3.5 text-teal-700" />
              <span>Link Partners</span>
              <span className="px-1.5 py-0.2 rounded-full bg-navy-900 text-neutral-0 text-[9.5px] font-bold">
                {partners.length}
              </span>
            </Link>

            <label className="inline-flex items-center gap-1.5 text-[11px] text-neutral-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="w-3.5 h-3.5 accent-navy-800 rounded"
              />
              <span>KYC consent</span>
            </label>
          </div>

          {/* Right-Aligned Micro-Link Row */}
          <div className="mt-3.5 flex justify-end">
            <Link
              href="/login/"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-neutral-700 hover:text-navy-900 transition-colors"
            >
              <span>Already have an account?</span>
              <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
            </Link>
          </div>

          {/* Prominent Pill Primary CTA */}
          <div className="mt-5">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              href="/enrollee-id-issued/"
              onClick={() => loginAsPrincipal()}
              disabled={!consentChecked}
              className="bg-navy-800 hover:bg-navy-900 shadow-[0_10px_24px_-6px_rgba(8,17,97,0.38)]"
            >
              Sign Up
            </Button>
          </div>
        </div>

        {/* Bottom Dual Floating Verification Method Tiles */}
        <div className="pt-5 pb-1 flex flex-col items-center">
          <p className="text-[12px] font-medium text-neutral-700 mb-3">
            Or verify identity with
          </p>
          <div className="flex items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setKycMode("BVN")}
              className={[
                "h-12 px-5 rounded-2xl bg-neutral-0 border shadow-[0_6px_20px_rgba(8,17,97,0.06)] active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold cursor-pointer",
                kycMode === "BVN"
                  ? "border-navy-800 text-navy-900 ring-1 ring-navy-800/20"
                  : "border-neutral-200/50 text-neutral-700 hover:border-navy-200",
              ].join(" ")}
            >
              <Landmark className="w-4 h-4 text-navy-800" />
              <span>BVN</span>
            </button>
            <button
              type="button"
              onClick={() => setKycMode("NIN")}
              className={[
                "h-12 px-5 rounded-2xl bg-neutral-0 border shadow-[0_6px_20px_rgba(8,17,97,0.06)] active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold cursor-pointer",
                kycMode === "NIN"
                  ? "border-teal-600 text-navy-900 ring-1 ring-teal-500/25"
                  : "border-neutral-200/50 text-neutral-700 hover:border-teal-300",
              ].join(" ")}
            >
              <Fingerprint className="w-4 h-4 text-teal-600" />
              <span>NIN</span>
            </button>
          </div>
        </div>
      </div>
    </MobileFrameShell>
  );
}
