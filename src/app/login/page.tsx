"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Eye,
  EyeOff,
  Fingerprint,
  HelpCircle,
} from "lucide-react";

export default function LoginPage() {
  const screen = getScreenByRoute("/login/");
  const [enrolleeId, setEnrolleeId] = useState("HOPE-2026-00142");
  const [phone, setPhone] = useState("+234 803 412 8890");
  const [pin, setPin] = useState("2026");
  const [showPin, setShowPin] = useState(false);

  const idValid = enrolleeId.trim().length >= 8;
  const phoneValid = phone.replace(/\D/g, "").length >= 10;

  return (
    <MobileFrameShell screen={screen} hideBottomTabs hideTopBar cleanWhite>
      <div className="flex-1 flex flex-col justify-between bg-neutral-0 pt-2 pb-3">
        <div>
          {/* Minimal Top Bar: Back < + Official Project HOPE Logo */}
          <div className="flex items-center justify-between -ml-2 mb-5">
            <Link
              href="/splash/"
              aria-label="Go back"
              className="w-10 h-10 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-50 active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <img
              src="/brand/projecthope-logo-official.png"
              alt="Project HOPE"
              className="w-[116px] h-auto select-none"
            />
          </div>

          {/* Bold Left-Aligned Heading */}
          <h1 className="font-display text-[28px] leading-[1.15] font-semibold tracking-tight text-navy-800 mb-6">
            Sign in
          </h1>

          {/* 3 Stacked Soft Floating White Input Cards */}
          <div className="space-y-3">
            {/* Card 1: Enrollee ID */}
            <label className="block rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] focus-within:border-navy-600 transition-colors">
              <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                Enrollee ID
              </span>
              <div className="flex items-center justify-between gap-2 mt-1.5">
                <input
                  type="text"
                  value={enrolleeId}
                  onChange={(e) => setEnrolleeId(e.target.value)}
                  placeholder="HOPE-2026-00142"
                  className="w-full bg-transparent text-[14px] font-medium font-mono text-navy-900 placeholder:text-neutral-400 focus:outline-none"
                />
                {idValid && (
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

            {/* Card 3: 4-Digit Security PIN */}
            <label className="block rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] focus-within:border-navy-600 transition-colors">
              <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                4-Digit PIN
              </span>
              <div className="flex items-center justify-between gap-2 mt-1.5">
                <input
                  type={showPin ? "text" : "password"}
                  inputMode="numeric"
                  maxLength={4}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  className="w-full bg-transparent text-[14px] font-medium font-mono tracking-[0.35em] text-navy-900 placeholder:tracking-normal placeholder:font-sans placeholder:text-neutral-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((v) => !v)}
                  aria-label={showPin ? "Hide PIN" : "Show PIN"}
                  className="text-neutral-500 hover:text-navy-900 cursor-pointer shrink-0"
                >
                  {showPin ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </label>
          </div>

          {/* Right-Aligned Micro-Link Row */}
          <div className="mt-4 flex justify-end">
            <Link
              href="/signup/"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-neutral-700 hover:text-navy-900 transition-colors"
            >
              <span>New to ProjectHope? Create account</span>
              <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
            </Link>
          </div>

          {/* Prominent Pill Primary CTA */}
          <div className="mt-5">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              href="/home/"
              className="bg-navy-800 hover:bg-navy-900 shadow-[0_10px_24px_-6px_rgba(8,17,97,0.38)]"
            >
              Sign In
            </Button>
          </div>
        </div>

        {/* Bottom Dual Floating Biometric & Help Tiles */}
        <div className="pt-5 pb-1 flex flex-col items-center">
          <p className="text-[12px] font-medium text-neutral-700 mb-3">
            Or unlock instantly with
          </p>
          <div className="flex items-center justify-center gap-3.5">
            <Link
              href="/home/"
              className="h-12 px-5 rounded-2xl bg-neutral-0 border border-neutral-200/50 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-navy-200 active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold text-navy-900"
            >
              <Fingerprint className="w-4 h-4 text-navy-800" />
              <span>Face ID</span>
            </Link>
            <Link
              href="/home/concierge/"
              className="h-12 px-5 rounded-2xl bg-neutral-0 border border-neutral-200/50 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-teal-300 active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold text-navy-900"
            >
              <HelpCircle className="w-4 h-4 text-teal-600" />
              <span>Forgot PIN</span>
            </Link>
          </div>
        </div>
      </div>
    </MobileFrameShell>
  );
}
