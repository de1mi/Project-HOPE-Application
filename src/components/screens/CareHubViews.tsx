"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../shell/MobileFrameShell";
import { AppScreenRoute } from "../../data/screensRegistry";
import { SAMPLE_IVF_QUOTATION } from "../../content/siteData";
import { formatNaira } from "../../lib/format";
import { Button } from "../ui/Button";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileCheck2,
  HeartPulse,
  Pill,
  Plus,
  QrCode,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";

function CircularRing({
  percent,
  tone = "teal",
}: {
  percent: number;
  tone?: "success" | "teal" | "gold" | "navy";
}) {
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circumference - (clamped / 100) * circumference;

  const strokeColor: Record<NonNullable<typeof tone>, string> = {
    success: "var(--success-600)",
    teal: "var(--teal-500)",
    gold: "var(--gold-400)",
    navy: "var(--navy-700)",
  };

  return (
    <div className="relative w-11 h-11 flex items-center justify-center">
      <svg className="w-11 h-11 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="var(--neutral-200)"
          strokeWidth="4"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke={strokeColor[tone]}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-300"
        />
      </svg>
      <span className="absolute text-[10px] font-extrabold text-navy-900 tabular-nums">
        {clamped}%
      </span>
    </div>
  );
}

function SmoothCareAreaChart({
  labels,
  tooltipText,
  pointsY = [54, 34, 48, 28, 60, 24],
}: {
  labels: string[];
  tooltipText: string;
  pointsY?: number[];
}) {
  const width = 280;
  const stepX = width / (pointsY.length - 1);
  const coords = pointsY.map((y, idx) => ({ x: idx * stepX, y }));

  // Build smooth cubic path
  let linePath = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const cx = (curr.x + next.x) / 2;
    linePath += ` C ${cx} ${curr.y}, ${cx} ${next.y}, ${next.x} ${next.y}`;
  }
  const areaPath = `${linePath} L ${width} 90 L 0 90 Z`;
  const focus = coords[coords.length - 2] ?? coords[coords.length - 1];

  return (
    <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.05)] p-3.5 space-y-2">
      <div className="relative h-[94px] w-full">
        {/* Floating Tooltip Pill */}
        <div
          className="absolute top-1 right-6 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-0 border border-neutral-200/80 shadow-sm text-[10px] font-bold text-navy-900"
          aria-hidden="true"
        >
          <TrendingUp className="w-3 h-3 text-teal-600" />
          <span>{tooltipText}</span>
        </div>

        <svg viewBox="0 0 280 90" className="w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="careWaveGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--navy-500)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--teal-50)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#careWaveGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="var(--navy-700)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1={focus.x}
            y1={focus.y}
            x2={focus.x}
            y2="90"
            stroke="var(--navy-300)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle
            cx={focus.x}
            cy={focus.y}
            r="4.5"
            fill="var(--navy-800)"
            stroke="var(--neutral-0)"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="flex items-center justify-between px-1 text-[10px] font-medium text-neutral-500">
        {labels.map((lbl) => (
          <span key={lbl}>{lbl}</span>
        ))}
      </div>
    </div>
  );
}

export function CareHubView({ screen }: { screen: AppScreenRoute }) {
  const route = screen.route;
  const [hideAmount, setHideAmount] = useState(false);
  const [activeTab, setActiveTab] = useState(1);
  const [qrVerified, setQrVerified] = useState(false);
  const [dosingDone, setDosingDone] = useState<Record<string, boolean>>({
    d1: true,
    d2: true,
    d3: false,
    d4: true,
  });
  const [clinicStars, setClinicStars] = useState(5);
  const [vestitudeStars, setVestitudeStars] = useState(5);
  const [feedbackNote, setFeedbackNote] = useState(
    "Compassionate team at Lagos Fertility Centre and clear escrow updates."
  );
  const [submittedReview, setSubmittedReview] = useState(false);

  const takenCount = Object.values(dosingDone).filter(Boolean).length;
  const adherencePercent = Math.round((takenCount / 4) * 100);

  return (
    <MobileFrameShell
      screen={screen}
      hideTopBar
      stickyFooter={
        route !== "/care/" ? (
          <Button
            variant="primary"
            size="lg"
            fullWidth
            href={screen.primaryCtaRoute}
            className="bg-navy-900 hover:bg-navy-800"
          >
            {screen.primaryCtaLabel}
          </Button>
        ) : undefined
      }
    >
      {/* ================================================================= */}
      {/* T01: CARE & TREATMENT HUB (/care/)                                */}
      {/* ================================================================= */}
      {route === "/care/" && (
        <div className="space-y-4 pt-1 pb-2">
          {/* Top Greeting Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <Link
                href="/profile/"
                className="w-10 h-10 rounded-full bg-navy-900 text-gold-300 font-bold text-xs flex items-center justify-center shrink-0 ring-2 ring-teal-400/35"
              >
                AO
              </Link>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-navy-900 leading-tight">
                  Hello, Adaeze!
                </p>
                <p className="text-[11px] text-neutral-600 truncate">
                  Cycle Phase 2 · Lagos Fertility Centre
                </p>
              </div>
            </div>

            <Link
              href="/home/concierge/"
              aria-label="Care notifications and concierge"
              className="w-9 h-9 rounded-full bg-neutral-0 border border-neutral-200/70 shadow-2xs flex items-center justify-center text-navy-900 shrink-0"
            >
              <Bell className="w-4 h-4" />
            </Link>
          </div>

          {/* Centered Escrow-Backed Care Value + Eye Toggle */}
          <div className="text-center space-y-1 py-1">
            <p className="text-[11px] font-medium text-neutral-600">
              Settled Clinical Treatment Plan
            </p>
            <div className="inline-flex items-center gap-2">
              <p className="text-[28px] font-extrabold tracking-tight text-navy-900 tabular-nums leading-none">
                {hideAmount
                  ? "₦•,•••,•••"
                  : formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
              </p>
              <button
                type="button"
                onClick={() => setHideAmount((v) => !v)}
                aria-label={hideAmount ? "Show amount" : "Hide amount"}
                className="p-1 text-neutral-500 hover:text-navy-900 cursor-pointer"
              >
                {hideAmount ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Dual Pill CTA Row (Scan QR ↗ | Medications ↙) */}
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href="/care/check-in/"
              className="h-11 rounded-full bg-navy-800 hover:bg-navy-900 text-neutral-0 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <span>Clinic Check-In</span>
              <ArrowUpRight className="w-4 h-4 text-teal-300" />
            </Link>
            <Link
              href="/care/medication/"
              className="h-11 rounded-full bg-navy-950 hover:bg-navy-900 text-neutral-0 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <span>Medications</span>
              <ArrowDownLeft className="w-4 h-4 text-gold-300" />
            </Link>
          </div>

          {/* 4-Phase Clinical Milestones (2x2 Circular Ring Grid) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-[13px] font-bold text-navy-900">
                4 Clinical Phases
              </h2>
              <Link
                href="/care/check-in/"
                className="text-[11px] font-semibold text-teal-700 hover:underline"
              >
                Show all
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  title: "Stimulation",
                  sub: "Phase 1 · Scans",
                  pct: 100,
                  tone: "success" as const,
                  tag: "Completed ▲",
                  href: "/care/medication/",
                },
                {
                  title: "Retrieval & ICSI",
                  sub: "Phase 2 · Active",
                  pct: 68,
                  tone: "teal" as const,
                  tag: "In Progress ▲",
                  href: "/care/check-in/",
                },
                {
                  title: "Embryo Transfer",
                  sub: "Phase 3 · Scheduled",
                  pct: 25,
                  tone: "gold" as const,
                  tag: "Next Up",
                  href: "/care/check-in/",
                },
                {
                  title: "Follow-Up Test",
                  sub: "Phase 4 · Beta-hCG",
                  pct: 0,
                  tone: "navy" as const,
                  tag: "Upcoming",
                  href: "/care/review/",
                },
              ].map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_20px_rgba(8,17,97,0.05)] p-3.5 space-y-2.5 hover:border-teal-400 transition-colors"
                >
                  <CircularRing percent={card.pct} tone={card.tone} />
                  <div>
                    <p className="text-[13px] font-bold text-navy-900 leading-tight">
                      {card.title}
                    </p>
                    <div className="flex items-center justify-between gap-1 mt-1">
                      <span className="text-[11px] text-neutral-600 truncate">
                        {card.sub}
                      </span>
                      <span className="text-[10px] font-bold text-success-600 shrink-0">
                        {card.tag}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom White Care Activity Sheet */}
          <div className="-mx-4 -mb-3.5 mt-2 rounded-t-[26px] bg-neutral-0 border-t border-neutral-200/70 px-4 pt-3 pb-4 shadow-[0_-6px_24px_rgba(8,17,97,0.04)] space-y-2.5">
            <div className="w-8 h-1 rounded-full bg-neutral-200 mx-auto" aria-hidden="true" />
            <div className="flex items-center justify-between">
              <h2 className="text-[13px] font-bold text-navy-900">
                Care Activity
              </h2>
              <Link
                href="/care/review/"
                className="text-[11px] font-semibold text-teal-700 hover:underline"
              >
                Rate care
              </Link>
            </div>

            <div className="divide-y divide-neutral-100">
              <Link
                href="/care/medication/"
                className="py-2.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <Pill className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-navy-900 truncate">
                      Daily Stimulation Protocol
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      Today · {takenCount} of 4 doses logged
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-success-600 tabular-nums shrink-0">
                  {adherencePercent}%
                </span>
              </Link>

              <Link
                href="/care/check-in/"
                className="py-2.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-navy-50 text-navy-800 flex items-center justify-center shrink-0">
                    <QrCode className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-navy-900 truncate">
                      Follicular Ultrasound Check-In
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      Lagos Fertility Centre · Verified
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-teal-700 shrink-0">
                  Phase 2
                </span>
              </Link>

              <Link
                href="/financing/remittance-advice/"
                className="py-2.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-gold-50 text-gold-700 flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-navy-900 truncate">
                      Hospital Escrow Settlement
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      Direct payout · Ref TXN-88412
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-success-600 tabular-nums shrink-0">
                  Settled
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* T02: MILESTONE CHECK-IN & QR SCAN (/care/check-in/)               */}
      {/* ================================================================= */}
      {route === "/care/check-in/" && (
        <div className="space-y-3.5 pt-1 pb-2">
          {/* Circular < + Centered Title */}
          <div className="flex items-center justify-between">
            <Link
              href="/care/"
              aria-label="Back to Care Hub"
              className="w-9 h-9 rounded-full bg-neutral-0 border border-neutral-200/70 shadow-2xs flex items-center justify-center text-navy-900"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-[15px] font-bold text-navy-900">
              Clinic Check-In
            </h1>
            <span className="w-9" />
          </div>

          {/* 4-Pill Phase Filter */}
          <div className="grid grid-cols-4 gap-1 p-1 rounded-full bg-neutral-100">
            {["Phase 1", "Phase 2", "Phase 3", "Phase 4"].map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={[
                  "py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer",
                  activeTab === idx
                    ? "bg-navy-900 text-neutral-0 shadow-xs"
                    : "text-neutral-600 hover:text-navy-900",
                ].join(" ")}
              >
                {lbl}
              </button>
            ))}
          </div>

          {/* Smooth Milestone Progress Chart */}
          <SmoothCareAreaChart
            labels={["Intake", "Scan 1", "Scan 2", "Trigger", "Retrieval"]}
            tooltipText={qrVerified ? "Phase 2 · Verified ✓" : "Phase 2 · 68%"}
            pointsY={[62, 46, 52, 34, 24]}
          />

          {/* Interactive QR Scan Card */}
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.05)] p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-14 h-14 rounded-2xl bg-navy-900 text-teal-300 flex items-center justify-center shrink-0">
                <QrCode className="w-8 h-8" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-navy-900">
                  {qrVerified
                    ? "Milestone QR Verified"
                    : "Scan Hospital Milestone QR"}
                </p>
                <p className="text-[11px] text-neutral-600 leading-snug mt-0.5">
                  Lagos Fertility Centre · Oocyte Retrieval &amp; ICSI
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setQrVerified((v) => !v)}
              className={[
                "px-3 py-2 rounded-full text-[11px] font-bold shrink-0 transition-colors cursor-pointer",
                qrVerified
                  ? "bg-success-50 text-success-700"
                  : "bg-navy-800 text-neutral-0 hover:bg-navy-900",
              ].join(" ")}
            >
              {qrVerified ? "Verified ✓" : "Verify Visit"}
            </button>
          </div>

          {/* 2x2 Circular Ring Grid */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-[13px] font-bold text-navy-900">
                Visit Checkpoints
              </h2>
              <span className="text-[11px] font-semibold text-navy-900 inline-flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-teal-600" /> AFRH Desk
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  title: "Intake & ID",
                  val: "HOPE-00142",
                  pct: 100,
                  tone: "success" as const,
                },
                {
                  title: "Baseline Scans",
                  val: "3 / 3 Scans",
                  pct: 100,
                  tone: "success" as const,
                },
                {
                  title: "Retrieval Prep",
                  val: qrVerified ? "Logged" : "In Clinic",
                  pct: qrVerified ? 100 : 68,
                  tone: "teal" as const,
                },
                {
                  title: "Transfer Slot",
                  val: "Scheduled",
                  pct: 25,
                  tone: "gold" as const,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_4px_16px_rgba(8,17,97,0.04)] p-3 space-y-2"
                >
                  <CircularRing percent={item.pct} tone={item.tone} />
                  <div>
                    <p className="text-xs font-bold text-navy-900">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-neutral-600">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* T03: MEDICATION PROTOCOL & DOSING (/care/medication/)             */}
      {/* ================================================================= */}
      {route === "/care/medication/" && (
        <div className="space-y-3.5 pt-1 pb-2">
          <div className="flex items-center justify-between">
            <Link
              href="/care/check-in/"
              aria-label="Back to Check-In"
              className="w-9 h-9 rounded-full bg-neutral-0 border border-neutral-200/70 shadow-2xs flex items-center justify-center text-navy-900"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-[15px] font-bold text-navy-900">
              Medications
            </h1>
            <span className="w-9" />
          </div>

          {/* 4-Pill Schedule Filter */}
          <div className="grid grid-cols-4 gap-1 p-1 rounded-full bg-neutral-100">
            {["Morning", "Midday", "Evening", "All Day"].map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={[
                  "py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer",
                  activeTab === idx
                    ? "bg-navy-900 text-neutral-0 shadow-xs"
                    : "text-neutral-600 hover:text-navy-900",
                ].join(" ")}
              >
                {lbl}
              </button>
            ))}
          </div>

          {/* Adherence Wave Chart */}
          <SmoothCareAreaChart
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Today"]}
            tooltipText={`${adherencePercent}% Today`}
            pointsY={[36, 28, 32, 24, 30, 100 - adherencePercent * 0.7]}
          />

          {/* 2x2 Interactive Dosing Ring Cards */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-[13px] font-bold text-navy-900">
                Daily Protocol
              </h2>
              <span className="text-[11px] font-semibold text-neutral-600 inline-flex items-center gap-0.5">
                Tap card to log <Plus className="w-3 h-3" />
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  id: "d1",
                  name: "Gonal-F 225 IU",
                  time: "08:00 AM",
                  tone: "success" as const,
                },
                {
                  id: "d2",
                  name: "Cetrotide 0.25 mg",
                  time: "02:00 PM",
                  tone: "teal" as const,
                },
                {
                  id: "d3",
                  name: "Progesterone 400 mg",
                  time: "09:00 PM",
                  tone: "gold" as const,
                },
                {
                  id: "d4",
                  name: "Prenatal Folate",
                  time: "Daily",
                  tone: "navy" as const,
                },
              ].map((med) => {
                const done = Boolean(dosingDone[med.id]);
                return (
                  <button
                    key={med.id}
                    type="button"
                    onClick={() =>
                      setDosingDone((prev) => ({ ...prev, [med.id]: !done }))
                    }
                    className={[
                      "rounded-2xl bg-neutral-0 border text-left p-3 space-y-2 transition-all cursor-pointer shadow-[0_4px_16px_rgba(8,17,97,0.04)]",
                      done
                        ? "border-teal-400"
                        : "border-neutral-200/80 hover:border-navy-300",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between">
                      <CircularRing
                        percent={done ? 100 : 25}
                        tone={done ? "success" : med.tone}
                      />
                      <span
                        className={[
                          "w-6 h-6 rounded-full flex items-center justify-center",
                          done
                            ? "bg-success-50 text-success-600"
                            : "bg-neutral-100 text-neutral-400",
                        ].join(" ")}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-navy-900 truncate">
                        {med.name}
                      </p>
                      <p className="text-[11px] text-neutral-600">
                        {med.time} · {done ? "Taken ▲" : "Due"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* T04: CLINIC REVIEW & CARE FEEDBACK (/care/review/)                */}
      {/* ================================================================= */}
      {route === "/care/review/" && (
        <div className="space-y-3.5 pt-1 pb-2">
          <div className="flex items-center justify-between">
            <Link
              href="/care/medication/"
              aria-label="Back to Medications"
              className="w-9 h-9 rounded-full bg-neutral-0 border border-neutral-200/70 shadow-2xs flex items-center justify-center text-navy-900"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-[15px] font-bold text-navy-900">
              Care Review
            </h1>
            <span className="w-9" />
          </div>

          {/* Centered Overall Rating Hero */}
          <div className="text-center space-y-1.5 py-1">
            <p className="text-[11px] font-medium text-neutral-600">
              Your Overall Care Score
            </p>
            <p className="text-[28px] font-extrabold tracking-tight text-navy-900 tabular-nums leading-none">
              {((clinicStars + vestitudeStars) / 2).toFixed(1)}{" "}
              <span className="text-sm font-semibold text-neutral-500">/ 5.0</span>
            </p>
            <div className="flex items-center justify-center gap-1 pt-1">
              {[1, 2, 3, 4, 5].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setClinicStars(st)}
                  aria-label={`Rate clinic ${st} stars`}
                  className="p-0.5 cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      st <= clinicStars
                        ? "fill-gold-400 text-gold-500"
                        : "text-neutral-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* 2x2 Experience Ring Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            {[
              {
                title: "Hospital Care",
                val: `${clinicStars}.0 / 5.0`,
                pct: clinicStars * 20,
                tone: "success" as const,
              },
              {
                title: "Vestitude Desk",
                val: `${vestitudeStars}.0 / 5.0`,
                pct: vestitudeStars * 20,
                tone: "teal" as const,
              },
              {
                title: "Quote Clarity",
                val: "100% Clear",
                pct: 100,
                tone: "gold" as const,
              },
              {
                title: "Clinical Privacy",
                val: "Protected",
                pct: 100,
                tone: "navy" as const,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_4px_16px_rgba(8,17,97,0.04)] p-3 space-y-2"
              >
                <CircularRing percent={item.pct} tone={item.tone} />
                <div>
                  <p className="text-xs font-bold text-navy-900">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-neutral-600">{item.val}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom White Feedback Sheet */}
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.05)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy-900 inline-flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-teal-600" />
                Concierge Rating
              </span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setVestitudeStars(st)}
                    aria-label={`Rate concierge ${st} stars`}
                    className="p-0.5 cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        st <= vestitudeStars
                          ? "fill-teal-400 text-teal-600"
                          : "text-neutral-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={2}
              value={feedbackNote}
              onChange={(e) => setFeedbackNote(e.target.value)}
              aria-label="Share care feedback"
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 p-2.5 text-xs text-navy-900 focus:outline-none focus:border-teal-600"
            />

            <div className="flex items-center justify-between">
              <span className="text-[11px] text-neutral-500 inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                Shared anonymously for QA
              </span>
              <button
                type="button"
                onClick={() => setSubmittedReview(true)}
                className="px-3 py-1.5 rounded-full bg-teal-50 text-teal-800 hover:bg-teal-100 text-[11px] font-bold transition-colors cursor-pointer"
              >
                {submittedReview ? "Saved ✓" : "Save Note"}
              </button>
            </div>
          </div>
        </div>
      )}
    </MobileFrameShell>
  );
}
