"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../shell/MobileFrameShell";
import { AppScreenRoute, getScreenByRoute } from "../../data/screensRegistry";
import { SAMPLE_IVF_QUOTATION } from "../../content/siteData";
import { calculateMonthlyEMI, formatNaira } from "../../lib/format";
import { Button } from "../ui/Button";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  FileText,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Lock,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

export function RegistryScreenView({ route }: { route: string }) {
  const screen: AppScreenRoute =
    getScreenByRoute(route) ?? getScreenByRoute("/home/")!;

  const [tenor, setTenor] = useState(18);
  const [downPercent, setDownPercent] = useState(20);
  const downAmt = Math.round((SAMPLE_IVF_QUOTATION.totalAmount * downPercent) / 100);
  const principal = SAMPLE_IVF_QUOTATION.totalAmount - downAmt;
  const emi = calculateMonthlyEMI(principal, tenor, 18);

  const isDecline =
    screen.visualStyle === "red-decline" ||
    screen.route.includes("/decline/") ||
    screen.route.includes("/reapply/");
  const isApproved =
    screen.visualStyle === "green-approved" ||
    screen.route.includes("/offer/") ||
    screen.route.includes("/controlled-account/") ||
    screen.route.includes("/remittance-advice/");

  return (
    <MobileFrameShell
      screen={screen}
      stickyFooter={
        <div className="space-y-2">
          <Button
            variant={
              screen.visualStyle === "amber-milestone" || isApproved
                ? "accent"
                : "primary"
            }
            size="lg"
            fullWidth
            href={screen.primaryCtaRoute}
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            {screen.primaryCtaLabel}
          </Button>
          {screen.secondaryCtaRoute && screen.secondaryCtaLabel && (
            <Button
              variant="secondary"
              size="sm"
              fullWidth
              href={screen.secondaryCtaRoute}
            >
              {screen.secondaryCtaLabel}
            </Button>
          )}
        </div>
      }
    >
      <div className="space-y-3.5 pb-2">
        {/* 1. Native Hero Banner Card */}
        <div
          className={[
            "rounded-[26px] p-5 shadow-md space-y-3",
            isDecline
              ? "bg-gold-50 border-2 border-gold-300 text-navy-900"
              : isApproved
              ? "bg-[image:var(--gradient-hope)] text-neutral-0"
              : "bg-navy-900 text-neutral-0",
          ].join(" ")}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={[
                "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                isDecline
                  ? "bg-gold-200 text-gold-900"
                  : "bg-teal-400/20 text-teal-300",
              ].join(" ")}
            >
              Stage {screen.programmeStage} of 5 · {screen.hub}
            </span>
            <span
              className={`text-[11px] font-mono font-bold ${
                isDecline ? "text-navy-900" : "text-gold-300"
              }`}
            >
              {SAMPLE_IVF_QUOTATION.enrolleeId}
            </span>
          </div>

          <div>
            <h2
              className={`font-display text-xl font-semibold leading-snug ${
                isDecline ? "text-navy-900" : "text-neutral-0"
              }`}
            >
              {screen.title}
            </h2>
            <p
              className={`text-xs mt-1 leading-relaxed ${
                isDecline ? "text-neutral-700" : "text-navy-100"
              }`}
            >
              {screen.description}
            </p>
          </div>

          <div
            className={[
              "pt-2.5 border-t flex items-center justify-between text-xs",
              isDecline
                ? "border-gold-200 text-navy-900"
                : "border-navy-800 text-navy-200",
            ].join(" ")}
          >
            <span>Verified IVF/ICSI Facility</span>
            <span className="font-extrabold tabular-nums">
              {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
            </span>
          </div>
        </div>

        {/* 2. Context-Specific Interactive Native Modules */}
        {screen.route === "/financing/customiser/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 shadow-2xs space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy-900">
                Estimated Monthly EMI
              </span>
              <span className="text-lg font-extrabold text-teal-700 tabular-nums">
                {formatNaira(emi)} / mo
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-neutral-600">
                  Equity Contribution ({downPercent}%)
                </span>
                <span className="font-bold text-navy-900 tabular-nums">
                  {formatNaira(downAmt)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={5}
                value={downPercent}
                onChange={(e) => setDownPercent(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </div>

            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {[6, 12, 18, 24].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTenor(m)}
                  className={`py-2 rounded-xl text-xs font-bold border ${
                    tenor === m
                      ? "bg-navy-900 text-neutral-0 border-navy-900"
                      : "bg-neutral-50 text-navy-900 border-neutral-200"
                  }`}
                >
                  {m} Mos
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Hub 3 Financing Decision / Escrow / Remediation Highlights */}
        {screen.hub === "financing" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            <div className="p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center">
                  <Landmark className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-navy-900">
                    Beneficiary Hospital
                  </p>
                  <p className="text-[11px] text-neutral-600">
                    {SAMPLE_IVF_QUOTATION.clinicName}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono font-bold text-teal-700">
                Locked
              </span>
            </div>

            <div className="p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-navy-900">
                    Controlled Escrow Protection
                  </p>
                  <p className="text-[11px] text-neutral-600">
                    Dual-Authorized · Never paid out as cash
                  </p>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-success-600" />
            </div>

            {isDecline && (
              <div className="p-3.5 space-y-2 bg-gold-50/50">
                <p className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-gold-700" />
                  3 Structured Remediation Options
                </p>
                <div className="space-y-1.5 text-xs">
                  <Link
                    href="/financing/reapply/co-borrower/"
                    className="p-2.5 rounded-xl bg-neutral-0 border border-gold-200 flex items-center justify-between font-semibold text-navy-900"
                  >
                    <span>Option A: Add Spouse / Guarantor Co-Borrower</span>
                    <ChevronRight className="w-4 h-4 text-teal-700" />
                  </Link>
                  <Link
                    href="/financing/reapply/adjust-tenor/"
                    className="p-2.5 rounded-xl bg-neutral-0 border border-gold-200 flex items-center justify-between font-semibold text-navy-900"
                  >
                    <span>Option B: Adjust Tenor (24m) / Down-Payment</span>
                    <ChevronRight className="w-4 h-4 text-teal-700" />
                  </Link>
                  <Link
                    href="/financing/reapply/alt-bank/"
                    className="p-2.5 rounded-xl bg-neutral-0 border border-gold-200 flex items-center justify-between font-semibold text-navy-900"
                  >
                    <span>Option C: Route to Second Partner Bank</span>
                    <ChevronRight className="w-4 h-4 text-teal-700" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Hub 4 Care & Treatment 4-Phase Clinical Roadmap */}
        {screen.hub === "care" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            {[
              {
                phase: "Phase 1: Ovarian Stimulation",
                sub: "Follicular monitoring scans & daily dosing alerts",
                status: "Completed",
              },
              {
                phase: "Phase 2: Oocyte Retrieval & ICSI",
                sub: "Laboratory fertilisation & extended blastocyst culture",
                status: "Active",
              },
              {
                phase: "Phase 3: Embryo Transfer",
                sub: "Ultrasound-guided transfer & cryopreservation",
                status: "Scheduled",
              },
              {
                phase: "Phase 4: Follow-Up & Confirmation",
                sub: "Luteal support & beta-hCG pregnancy test",
                status: "Upcoming",
              },
            ].map((p) => (
              <div
                key={p.phase}
                className="p-3.5 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <HeartPulse className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-navy-900 truncate">
                      {p.phase}
                    </p>
                    <p className="text-[11px] text-neutral-600 truncate">
                      {p.sub}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-navy-50 text-navy-900 shrink-0">
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Hub 5 Repayments Hub */}
        {screen.hub === "repayments" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            <div className="p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center">
                  <CreditCard className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-navy-900">
                    Next Automated Instalment
                  </p>
                  <p className="text-[11px] text-neutral-600">
                    NIBSS Direct Debit · 28 Dec 2026
                  </p>
                </div>
              </div>
              <span className="text-xs font-extrabold text-navy-900 tabular-nums">
                {formatNaira(emi)}
              </span>
            </div>

            <Link
              href="/repayments/schedule/"
              className="p-3.5 flex items-center justify-between hover:bg-neutral-50"
            >
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-teal-700" />
                <span className="text-xs font-bold text-navy-900">
                  18-Month Amortisation Schedule
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>

            <Link
              href="/repayments/statement/"
              className="p-3.5 flex items-center justify-between hover:bg-neutral-50"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-teal-700" />
                <span className="text-xs font-bold text-navy-900">
                  Download Certified Statement PDF
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
          </div>
        )}

        {/* Hub 6 Profile & Settings */}
        {screen.hub === "profile" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            {[
              { label: "Digital Enrollee ID QR Card", href: "/profile/enrollee-card/" },
              { label: "Linked Spouse / Co-Borrower (Tunde Okafor)", href: "/profile/partner/" },
              { label: "Document Vault (Quotes & Loan Contracts)", href: "/profile/vault/" },
              { label: "Security, Face ID & 4-Digit PIN", href: "/profile/security/" },
              { label: "Support, FAQs & Vestitude Concierge", href: "/profile/concierge/" },
            ].map((row) => (
              <Link
                key={row.href}
                href={row.href}
                className="p-3.5 flex items-center justify-between hover:bg-neutral-50"
              >
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-teal-700" />
                  <span className="text-xs font-bold text-navy-900">
                    {row.label}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </Link>
            ))}
          </div>
        )}

        {/* Governance Footnote */}
        <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 p-3 flex items-center gap-2 text-[11px] text-neutral-600">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
          <span>
            Clinical decisions stay with the hospital · Credit decisions stay
            with the partner bank.
          </span>
        </div>
      </div>
    </MobileFrameShell>
  );
}
