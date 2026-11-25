"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { ArrowRight, Fingerprint, KeyRound, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const screen = getScreenByRoute("/login/");
  const [pin, setPin] = useState("2026");

  return (
    <MobileFrameShell
      screen={screen}
      hideBottomTabs
      customTitle="Sign In"
      stickyFooter={
        <div className="space-y-2">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            href="/home/"
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            Sign In to Dashboard
          </Button>
          <p className="text-center text-xs text-neutral-600">
            New to ProjectHope?{" "}
            <Link href="/signup/" className="font-bold text-teal-700">
              Create account
            </Link>
          </p>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        <div className="flex items-center gap-3">
          <img
            src="/brand/projecthope-mark-reversed.svg"
            alt="ProjectHope"
            className="w-12 h-12 rounded-2xl shadow-sm"
          />
          <div>
            <h2 className="font-display text-xl font-semibold text-navy-900">
              Welcome back, Adaeze
            </h2>
            <p className="text-xs text-neutral-600">
              Enter your 4-digit PIN or use Face ID
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 shadow-2xs space-y-3.5">
          <Input
            label="Enrollee ID or Mobile Number"
            defaultValue="HOPE-2026-00142"
          />

          <div className="space-y-1.5">
            <label
              htmlFor="pin-input"
              className="text-xs font-semibold text-navy-900 flex items-center justify-between"
            >
              <span>4-Digit Security PIN</span>
              <span className="text-[11px] text-teal-700 font-semibold">
                Forgot PIN?
              </span>
            </label>
            <div className="flex items-center w-full h-12 rounded-xl bg-neutral-0 border-[1.5px] border-neutral-400 focus-within:border-teal-600 px-3.5 gap-2.5">
              <KeyRound className="w-4 h-4 text-neutral-500 shrink-0" />
              <input
                id="pin-input"
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full h-full bg-transparent text-base tracking-[0.5em] font-mono text-navy-900 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Native Biometric Quick Trigger */}
        <Link
          href="/home/"
          className="rounded-2xl bg-navy-900 text-neutral-0 p-4 flex items-center justify-between shadow-sm hover:bg-navy-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-teal-400/20 text-teal-300 flex items-center justify-center">
              <Fingerprint className="w-6 h-6" />
            </span>
            <div>
              <p className="text-xs font-bold text-neutral-0">
                Sign in with Face ID / Touch ID
              </p>
              <p className="text-[11px] text-navy-200">
                Tap for instant biometric unlock
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-teal-300" />
        </Link>

        <p className="text-[11px] text-neutral-500 flex items-center justify-center gap-1.5 pt-2">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
          <span>End-to-end encrypted · Clinical privacy protected</span>
        </p>
      </div>
    </MobileFrameShell>
  );
}
