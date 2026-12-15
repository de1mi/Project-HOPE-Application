"use client";

import React, { useId } from "react";
import { Lock, ShieldCheck } from "lucide-react";

const SCALLOPED_ROSETTE_PATH =
  "M 56.54 35.75 Q 60 32.8 63.46 35.75 Q 66.92 38.7 71.45 38.34 Q 75.99 37.99 77.06 42.41 Q 78.12 46.83 82 49.21 Q 85.87 51.59 84.14 55.8 Q 82.4 60 84.14 64.2 Q 85.87 68.41 82 70.79 Q 78.12 73.17 77.06 77.59 Q 75.99 82.01 71.45 81.66 Q 66.92 81.3 63.46 84.25 Q 60 87.2 56.54 84.25 Q 53.08 81.3 48.55 81.66 Q 44.01 82.01 42.95 77.59 Q 41.88 73.17 38.01 70.79 Q 34.13 68.41 35.87 64.2 Q 37.6 60 35.87 55.8 Q 34.13 51.59 38.01 49.21 Q 41.88 46.83 42.95 42.41 Q 44.01 37.99 48.55 38.34 Q 53.08 38.7 56.54 35.75 Z";

interface ProjectBySealIconProps {
  className?: string;
}

/**
 * Standalone circular double-ring "PROJECT BY" seal with scalloped rosette & knockout checkmark.
 * Inherits color from `currentColor` (e.g., `text-neutral-0` or `text-navy-900`).
 */
export function ProjectBySealIcon({
  className = "w-[46px] h-[46px]",
}: ProjectBySealIconProps) {
  const uid = useId().replace(/:/g, "");
  const topArcId = `project-by-top-${uid}`;
  const bottomArcId = `project-by-bottom-${uid}`;
  const checkMaskId = `project-by-check-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      className={["shrink-0", className].join(" ")}
      aria-hidden="true"
    >
      <defs>
        <path
          id={topArcId}
          d="M 18.5,60 A 41.5,41.5 0 1,1 101.5,60"
          fill="none"
        />
        <path
          id={bottomArcId}
          d="M 10.5,60 A 49.5,49.5 0 1,0 109.5,60"
          fill="none"
        />
        <mask id={checkMaskId}>
          <rect width="120" height="120" fill="white" />
          <path
            d="M 48.5 60.5 L 56.5 68.5 L 72.5 52"
            fill="none"
            stroke="black"
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      </defs>

      {/* Outer & Inner Concentric Rings */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <circle
        cx="60"
        cy="60"
        r="34.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
      />

      {/* Curved Top & Bottom "PROJECT BY" Text */}
      <text
        fill="currentColor"
        fontSize="11.4"
        fontWeight="800"
        letterSpacing="1.8"
        className="font-sans"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          PROJECT BY
        </textPath>
      </text>
      <text
        fill="currentColor"
        fontSize="11.4"
        fontWeight="800"
        letterSpacing="2.2"
        className="font-sans"
      >
        <textPath
          href={`#${bottomArcId}`}
          startOffset="50%"
          textAnchor="middle"
        >
          PROJECT BY
        </textPath>
      </text>

      {/* 9 o'clock and 3 o'clock Accent Dots */}
      <circle cx="14.75" cy="60" r="3.2" fill="currentColor" />
      <circle cx="105.25" cy="60" r="3.2" fill="currentColor" />

      {/* Central Scalloped Seal with Cutout Checkmark */}
      <path
        d={SCALLOPED_ROSETTE_PATH}
        fill="currentColor"
        mask={`url(#${checkMaskId})`}
      />
    </svg>
  );
}

interface VestitudeProjectByBadgeProps {
  /** "dark" = white seal + reversed logo on dark/gradient surfaces; "light" = navy blue seal + light-surface logo on white backgrounds */
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Circular "PROJECT BY" endorsement seal paired horizontally with the Vestitude wordmark,
 * designed for Splash Intro (white on blue-teal gradient) and Welcome Screen (brand blue on white).
 */
export function VestitudeProjectByBadge({
  tone = "dark",
  className = "",
}: VestitudeProjectByBadgeProps) {
  const isDark = tone === "dark";
  const vestSrc = isDark
    ? "/brand/vestitude-logo-reversed.png"
    : "/brand/vestitude-logo-light.png";

  return (
    <div
      className={[
        "inline-flex items-center justify-center gap-2.5 select-none",
        isDark ? "text-neutral-0" : "text-navy-900",
        className,
      ].join(" ")}
      aria-label="Project by Vestitude"
    >
      <ProjectBySealIcon
        className={[
          "w-[46px] h-[46px]",
          isDark ? "drop-shadow-[0_2px_6px_rgba(4,10,61,0.18)]" : "",
        ].join(" ")}
      />

      {/* Vestitude Wordmark beside the Seal */}
      <img
        src={vestSrc}
        alt="Vestitude"
        className={[
          "h-[23px] w-auto shrink-0 select-none",
          isDark ? "drop-shadow-[0_2px_6px_rgba(4,10,61,0.18)]" : "",
        ].join(" ")}
      />
    </div>
  );
}

interface VestitudeLockupProps {
  /** "compact" = "by Vestitude" (Splash, ID Cards); "certificate" = "Powered by Vestitude Partners" (Offer Letters, Escrow) */
  variant?: "compact" | "certificate";
  /** "light" = white/light surface; "dark" = navy/hero gradient surface */
  tone?: "light" | "dark";
  /** Whether to show the Project HOPE official mark paired alongside the Vestitude badge */
  showHopeMark?: boolean;
  className?: string;
}

export function VestitudeLockup({
  variant = "compact",
  tone = "light",
  showHopeMark = true,
  className = "",
}: VestitudeLockupProps) {
  const isDark = tone === "dark";
  const hopeSrc = isDark
    ? "/brand/projecthope-logo-official-reversed.png"
    : "/brand/projecthope-logo-official.png";
  const vestSrc = isDark
    ? "/brand/vestitude-logo-reversed.png"
    : "/brand/vestitude-logo-light.png";

  return (
    <div
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full border transition-colors",
        variant === "certificate" ? "px-3.5 py-1.5" : "px-3 py-1",
        isDark
          ? "bg-navy-950/35 backdrop-blur-md border-neutral-0/20 text-neutral-0"
          : "bg-neutral-0/90 backdrop-blur-sm border-neutral-200/90 text-navy-900 shadow-2xs",
        className,
      ].join(" ")}
    >
      {showHopeMark && (
        <>
          <img
            src={hopeSrc}
            alt="Project HOPE"
            className={variant === "certificate" ? "h-4 w-auto shrink-0" : "h-3.5 w-auto shrink-0"}
          />
          <span
            className={[
              "w-px shrink-0",
              variant === "certificate" ? "h-3.5" : "h-3",
              isDark ? "bg-neutral-0/25" : "bg-neutral-300",
            ].join(" ")}
            aria-hidden="true"
          />
        </>
      )}

      <span className="inline-flex items-center gap-1.5 min-w-0">
        <span
          className={[
            "font-semibold tracking-tight whitespace-nowrap",
            variant === "certificate" ? "text-[10px]" : "text-[9.5px]",
            isDark ? "text-teal-200" : "text-neutral-600",
          ].join(" ")}
        >
          {variant === "certificate" ? "Powered by" : "by"}
        </span>
        <img
          src={vestSrc}
          alt="Vestitude Partners"
          className={variant === "certificate" ? "h-3.5 w-auto shrink-0" : "h-3 w-auto shrink-0"}
        />
        {variant === "certificate" && (
          <span
            className={[
              "text-[10px] font-extrabold tracking-tight whitespace-nowrap",
              isDark ? "text-neutral-0" : "text-navy-900",
            ].join(" ")}
          >
            Partners
          </span>
        )}
      </span>
    </div>
  );
}

interface VestitudeGovernanceSealProps {
  context: "bank" | "escrow" | "disbursement";
  compact?: boolean;
  className?: string;
}

const SEAL_COPY: Record<
  VestitudeGovernanceSealProps["context"],
  { title: string; badge: string; body: string }
> = {
  bank: {
    title: "Vestitude Program Governance",
    badge: "Trust Layer",
    body: "Vestitude manages clinical quote verification & direct-to-hospital fund protection. Partner banks underwrite independently.",
  },
  escrow: {
    title: "Vestitude Governance Seal",
    badge: "Fund Protection",
    body: "Vestitude verifies clinical milestones and locks escrow funds strictly for direct hospital payment — never cash withdrawal.",
  },
  disbursement: {
    title: "Vestitude Governance Verified",
    badge: "Direct Settlement",
    body: "Vestitude confirmed clinical verification & direct-to-hospital settlement protection for this remittance certificate.",
  },
};

export function VestitudeGovernanceSeal({
  context,
  compact = false,
  className = "",
}: VestitudeGovernanceSealProps) {
  const copy = SEAL_COPY[context];

  return (
    <div
      className={[
        "rounded-2xl bg-neutral-0/92 backdrop-blur-sm border border-teal-200/90 shadow-2xs flex items-start gap-2.5 text-left",
        compact ? "px-3 py-2" : "p-3",
        className,
      ].join(" ")}
    >
      <div className="relative w-8 h-8 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 mt-0.5">
        <img
          src="/brand/vestitude-mark.png"
          alt="Vestitude Seal"
          className="w-5 h-5 object-contain"
        />
        <span
          className="w-3.5 h-3.5 rounded-full bg-navy-900 text-teal-300 flex items-center justify-center absolute -bottom-1 -right-1 ring-2 ring-neutral-0"
          aria-hidden="true"
        >
          {context === "escrow" ? (
            <Lock className="w-2 h-2" />
          ) : (
            <ShieldCheck className="w-2.5 h-2.5" />
          )}
        </span>
      </div>

      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-extrabold text-navy-900 leading-tight">
            {copy.title}
          </p>
          <span className="px-1.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[9px] font-bold text-teal-800 whitespace-nowrap shrink-0">
            {copy.badge}
          </span>
        </div>
        <p className="text-[10px] leading-snug text-neutral-700">
          {copy.body}
        </p>
      </div>
    </div>
  );
}
