"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { SAMPLE_AFRH_CLINICS, SAMPLE_IVF_QUOTATION } from "../../content/siteData";
import { formatNaira } from "../../lib/format";
import {
  ArrowRight,
  Bell,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  CreditCard,
  Eye,
  EyeOff,
  FileText,
  FolderLock,
  HeartHandshake,
  Landmark,
  MapPin,
  QrCode,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  UserCheck,
} from "lucide-react";

const CITIES = [
  "Lagos, Nigeria",
  "FCT Abuja, Nigeria",
  "Rivers, Nigeria",
  "Oyo, Nigeria",
] as const;

const SPECIALTY_PAGES = [
  [
    {
      label: "Clinics",
      href: "/clinics/",
      icon: <Building2 className="w-5 h-5 text-navy-800" />,
      bg: "bg-navy-50",
    },
    {
      label: "Calculator",
      href: "/home/calculator/",
      icon: <Calculator className="w-5 h-5 text-gold-600" />,
      bg: "bg-gold-50",
    },
    {
      label: "Escrow",
      href: "/financing/controlled-account/",
      icon: <ShieldCheck className="w-5 h-5 text-teal-600" />,
      bg: "bg-teal-50",
    },
    {
      label: "Concierge",
      href: "/home/concierge/",
      icon: <HeartHandshake className="w-5 h-5 text-success-600" />,
      bg: "bg-success-50",
    },
  ],
  [
    {
      label: "Quote",
      href: "/clinics/quotation/",
      icon: <FileText className="w-5 h-5 text-navy-800" />,
      bg: "bg-navy-50",
    },
    {
      label: "Financing",
      href: "/financing/",
      icon: <Landmark className="w-5 h-5 text-teal-600" />,
      bg: "bg-teal-50",
    },
    {
      label: "Repay",
      href: "/repayments/",
      icon: <CreditCard className="w-5 h-5 text-gold-600" />,
      bg: "bg-gold-50",
    },
    {
      label: "Vault",
      href: "/profile/vault/",
      icon: <FolderLock className="w-5 h-5 text-success-600" />,
      bg: "bg-success-50",
    },
  ],
  [
    {
      label: "Journey",
      href: "/home/stepper/",
      icon: <Check className="w-5 h-5 text-teal-600" />,
      bg: "bg-teal-50",
    },
    {
      label: "Care Plan",
      href: "/care/",
      icon: <Sparkles className="w-5 h-5 text-gold-600" />,
      bg: "bg-gold-50",
    },
    {
      label: "Partner",
      href: "/profile/partner/",
      icon: <UserCheck className="w-5 h-5 text-navy-800" />,
      bg: "bg-navy-50",
    },
    {
      label: "ID Pass",
      href: "/home/id-badge/",
      icon: <QrCode className="w-5 h-5 text-success-600" />,
      bg: "bg-success-50",
    },
  ],
] as const;

const CLINIC_RATINGS = ["4.9", "4.8", "4.9", "4.7"] as const;

export default function HomeDashboardPage() {
  const screen = getScreenByRoute("/home/");
  const [cityIndex, setCityIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [activeDot, setActiveDot] = useState(0);
  const [hideBalance, setHideBalance] = useState(false);

  const selectedCity = CITIES[cityIndex];

  const filteredClinics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_AFRH_CLINICS;
    return SAMPLE_AFRH_CLINICS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.medicalDirector.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.specialties.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <MobileFrameShell screen={screen} hideTopBar>
      <div className="space-y-4 pt-1 pb-3">
        {/* 1. Top Header Row: Avatar · Location Pill · Notification Bell */}
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/profile/"
            aria-label="Open profile"
            className="w-9 h-9 rounded-full bg-navy-900 text-gold-300 font-bold text-xs flex items-center justify-center shrink-0 ring-2 ring-teal-400/35"
          >
            AO
          </Link>

          <button
            type="button"
            onClick={() => setCityIndex((i) => (i + 1) % CITIES.length)}
            className="h-9 px-3.5 rounded-full bg-neutral-0 border border-neutral-200/70 shadow-2xs flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:border-teal-400 transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>{selectedCity}</span>
            <ChevronDown className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
          </button>

          <Link
            href="/home/concierge/"
            aria-label="Notifications and Care Concierge"
            className="w-9 h-9 rounded-full bg-neutral-0 border border-neutral-200/70 shadow-2xs flex items-center justify-center text-navy-900 relative hover:border-teal-400 transition-colors shrink-0"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-teal-400 absolute top-1.5 right-2 ring-2 ring-neutral-0" />
          </Link>
        </div>

        {/* 2. Personal Enrollee Greeting */}
        <div className="pt-0.5">
          <h1 className="font-display text-[28px] leading-[1.15] font-semibold tracking-tight text-navy-900 flex items-center gap-2">
            <span>Hi, Adaeze</span>
            <Sparkles
              className="w-5 h-5 text-gold-400 shrink-0"
              aria-hidden="true"
            />
          </h1>
        </div>

        {/* 3. Search Bar + Filter Button */}
        <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_20px_rgba(8,17,97,0.05)] p-1.5 pl-3.5 flex items-center gap-2">
          <Search className="w-4 h-4 text-neutral-500 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="AFRH clinics, IVF quotes, EMI..."
            aria-label="Search AFRH clinics or packages"
            className="w-full bg-transparent text-xs font-medium text-navy-900 placeholder:text-neutral-500 focus:outline-none"
          />
          <Link
            href="/clinics/filters/"
            aria-label="Open clinic filters"
            className="w-9 h-9 rounded-xl bg-neutral-50 hover:bg-navy-50 text-navy-900 flex items-center justify-center shrink-0 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </Link>
        </div>

        {/* 4. Upcoming Milestone Section (Account Balance + Progress Track Pattern) */}
        <div className="space-y-2.5">
          {/* Top White Facility Summary Card */}
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.06)] p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium text-neutral-500">
                  Treatment Facility
                </p>
                <p className="text-[24px] font-extrabold tracking-tight text-navy-900 tabular-nums leading-tight mt-0.5">
                  {hideBalance
                    ? "₦•,•••,•••.••"
                    : `${formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}.00`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHideBalance((v) => !v)}
                aria-label={hideBalance ? "Show facility amount" : "Hide facility amount"}
                className="w-9 h-9 rounded-full border border-neutral-200 bg-neutral-50 hover:bg-navy-50 text-neutral-600 hover:text-navy-900 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                {hideBalance ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-neutral-50/90 border border-neutral-200/50 p-2.5 text-center">
                <p className="text-[10px] font-medium text-neutral-500">
                  Next Monthly EMI
                </p>
                <p className="text-[13px] font-extrabold text-navy-900 tabular-nums mt-0.5">
                  {hideBalance ? "₦•••,•••" : "₦175,969.00"}
                </p>
              </div>
              <div className="rounded-xl bg-neutral-50/90 border border-neutral-200/50 p-2.5 text-center">
                <p className="text-[10px] font-medium text-neutral-500">
                  Repaid Completed
                </p>
                <p className="text-[13px] font-extrabold text-navy-900 tabular-nums mt-0.5">
                  {hideBalance ? "₦•••,•••" : "₦346,800.00"}
                </p>
              </div>
            </div>
          </div>

          {/* Upcoming Milestone Progress Card */}
          <div className="space-y-1.5">
            <h2 className="text-[13px] font-bold text-navy-900">
              Upcoming Milestone
            </h2>

            <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.05)] overflow-hidden">
              <div className="p-3.5 space-y-2.5">
                {/* Striped Progress Track with Active Circular Thumb */}
                <div className="relative h-3.5 flex items-center">
                  <div
                    className="w-full h-2.5 rounded-full overflow-hidden"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(-45deg, var(--teal-100), var(--teal-100) 4px, var(--neutral-50) 4px, var(--neutral-50) 8px)",
                    }}
                  >
                    <div className="h-full w-[42%] rounded-full bg-navy-800" />
                  </div>
                  <span
                    className="absolute left-[42%] -translate-x-1/2 w-4 h-4 rounded-full bg-navy-800 border-[3px] border-neutral-0 shadow-sm"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-medium text-neutral-500 truncate">
                    Stage 2 · Quote {SAMPLE_IVF_QUOTATION.quoteId}
                  </span>
                  <span className="font-bold text-navy-900 tabular-nums shrink-0">
                    ₦2.76M / ₦3.45M
                  </span>
                </div>
              </div>

              <Link
                href="/clinics/accept-apply/"
                className="px-3.5 py-2.5 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-navy-900 hover:bg-neutral-50 transition-colors"
              >
                <span>Review Quote &amp; Apply · Dr. Adebayo Bello</span>
                <ArrowRight className="w-4 h-4 text-navy-900 shrink-0" />
              </Link>
            </div>
          </div>
        </div>

        {/* 5. Care & Financing Quick Categories */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-bold text-navy-900">
              Care &amp; Financing
            </h2>
            <Link
              href="/home/stepper/"
              className="px-3 py-1 rounded-full bg-neutral-0 border border-neutral-200/70 text-[11px] font-semibold text-neutral-700 hover:text-navy-900 shadow-2xs transition-colors"
            >
              See all
            </Link>
          </div>

          <div className="rounded-[22px] bg-neutral-0 border border-neutral-200/60 shadow-[0_6px_20px_rgba(8,17,97,0.05)] p-3.5 grid grid-cols-4 gap-2">
            {SPECIALTY_PAGES[activeDot].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex flex-col items-center text-center gap-1.5 group"
              >
                <span
                  className={`w-12 h-12 rounded-full ${item.bg} flex items-center justify-center group-hover:scale-105 transition-transform`}
                >
                  {item.icon}
                </span>
                <span className="text-[11px] font-semibold text-navy-900 leading-tight">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Subtle Carousel Pagination Dots */}
          <div className="flex items-center justify-center gap-1.5 pt-0.5">
            {[0, 1, 2].map((dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => setActiveDot(dot)}
                aria-label={`Shortcut page ${dot + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeDot === dot
                    ? "w-4 bg-navy-800"
                    : "w-1.5 bg-neutral-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* 6. Accredited AFRH Specialists Directory Preview */}
        <div className="space-y-2">
          {filteredClinics.map((clinic, idx) => {
            const initials = clinic.medicalDirector
              .replace(/^Dr\.\s*|^Prof\.\s*/i, "")
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase();

            return (
              <Link
                key={clinic.slug}
                href="/clinics/profile/"
                className="rounded-2xl bg-neutral-0 border border-neutral-200/60 shadow-[0_4px_16px_rgba(8,17,97,0.04)] px-3.5 py-3 flex items-center justify-between gap-3 hover:border-teal-400 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-navy-50 text-navy-900 font-bold text-xs flex items-center justify-center">
                      {initials}
                    </div>
                    <span
                      className="w-3.5 h-3.5 rounded-full bg-success-500 text-neutral-0 flex items-center justify-center absolute -bottom-0.5 -right-0.5 ring-2 ring-neutral-0"
                      aria-hidden="true"
                    >
                      <Check className="w-2 h-2 stroke-[3]" />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-navy-900 truncate">
                      {clinic.medicalDirector.replace(/\s*\(Sample\)/, "")}
                    </p>
                    <div className="flex items-center gap-1.5 text-[11px] text-neutral-600 mt-0.5">
                      <Star className="w-3 h-3 fill-gold-400 text-gold-400 shrink-0" />
                      <span className="font-semibold text-navy-900 tabular-nums">
                        {CLINIC_RATINGS[idx] ?? "4.8"}
                      </span>
                      <span className="truncate">· {clinic.name}</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </MobileFrameShell>
  );
}
