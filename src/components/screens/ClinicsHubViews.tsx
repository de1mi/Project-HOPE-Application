"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../shell/MobileFrameShell";
import { AppScreenRoute, getScreenByRoute } from "../../data/screensRegistry";
import {
  SAMPLE_AFRH_CLINICS,
  SAMPLE_IVF_QUOTATION,
  ClinicItem,
} from "../../content/siteData";
import { formatNaira } from "../../lib/format";
import { Button } from "../ui/Button";
import {
  ArrowRight,
  Award,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FlaskConical,
  Heart,
  Lock,
  MapPin,
  Microscope,
  QrCode,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";

interface ClinicVisualMeta {
  image: string;
  rating: string;
  reviews: number;
  monthlyFrom: string;
  packageFrom: string;
  category: "IVF / ICSI" | "Diagnostics" | "Cryo & Lab";
  suitesCount: string;
}

const CLINIC_MEDIA_MAP: Record<string, ClinicVisualMeta> = {
  "lagos-fertility-reproductive-centre": {
    image: "/images/clinics/lagos-centre.jpg",
    rating: "4.9",
    reviews: 142,
    monthlyFrom: "₦176k/mo",
    packageFrom: "₦3.45M",
    category: "IVF / ICSI",
    suitesCount: "4 Clinical Wings",
  },
  "abuja-assisted-conception-hospital": {
    image: "/images/clinics/abuja-centre.jpg",
    rating: "4.8",
    reviews: 118,
    monthlyFrom: "₦158k/mo",
    packageFrom: "₦2.65M",
    category: "IVF / ICSI",
    suitesCount: "3 Clinical Wings",
  },
  "port-harcourt-specialist-fertility": {
    image: "/images/clinics/rivers-centre.jpg",
    rating: "4.8",
    reviews: 94,
    monthlyFrom: "₦149k/mo",
    packageFrom: "₦2.50M",
    category: "Cryo & Lab",
    suitesCount: "3 Clinical Wings",
  },
  "ibadan-reproductive-health-institute": {
    image: "/images/clinics/oyo-centre.jpg",
    rating: "4.7",
    reviews: 86,
    monthlyFrom: "₦132k/mo",
    packageFrom: "₦2.20M",
    category: "Diagnostics",
    suitesCount: "3 Clinical Wings",
  },
};

const SUITE_THUMBS = [
  {
    src: "/images/clinics/suite-consult.jpg",
    label: "Private Consultation Lounge",
  },
  {
    src: "/images/clinics/suite-lab.jpg",
    label: "Specialist Review & Diagnostics",
  },
  {
    src: "/images/clinics/suite-recovery.jpg",
    label: "Serene Post-Care Suite",
  },
];

function getClinicVisual(slug: string): ClinicVisualMeta {
  return (
    CLINIC_MEDIA_MAP[slug] ??
    CLINIC_MEDIA_MAP["lagos-fertility-reproductive-centre"]
  );
}

const DISCOVERY_CATEGORIES = [
  { id: "All", label: "All Centres", icon: Building2 },
  { id: "IVF / ICSI", label: "IVF / ICSI", icon: Stethoscope },
  { id: "Diagnostics", label: "Diagnostics", icon: Microscope },
  { id: "Cryo & Lab", label: "Cryo & Lab", icon: Snowflake },
] as const;

export function ClinicsHubView({
  screen: propScreen,
}: {
  screen?: AppScreenRoute;
}) {
  const screen = propScreen ?? getScreenByRoute("/clinics/")!;
  const route = screen.route;

  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("All");
  const [selectedSlug, setSelectedSlug] = useState<string>(
    SAMPLE_AFRH_CLINICS[0].slug
  );

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem("projecthope_selected_clinic");
      if (saved && SAMPLE_AFRH_CLINICS.some((c) => c.slug === saved)) {
        setSelectedSlug(saved);
      }
    } catch {}
  }, []);

  const selectClinic = (slug: string) => {
    setSelectedSlug(slug);
    try {
      window.sessionStorage.setItem("projecthope_selected_clinic", slug);
    } catch {}
  };
  const [savedSlugs, setSavedSlugs] = useState<Record<string, boolean>>({
    "lagos-fertility-reproductive-centre": true,
  });

  // Filters screen state
  const [stateFilter, setStateFilter] = useState<string>("Lagos");
  const [scopeFilter, setScopeFilter] = useState<string>("IVF / ICSI");
  const [budgetFilter, setBudgetFilter] = useState<string>("Any Verified Quote");

  // Profile screen tabs & active suite caption
  const [profileTab, setProfileTab] = useState<
    "Facilities" | "Packages" | "Doctors" | "Reviews"
  >("Facilities");
  const [activeSuiteIdx, setActiveSuiteIdx] = useState(0);

  // Booking screen state
  const [visitMode, setVisitMode] = useState<"Couple Consultation" | "Individual">(
    "Couple Consultation"
  );
  const [selectedDay, setSelectedDay] = useState("Thu, 28 Nov");
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");

  const toggleSave = (slug: string) => {
    setSavedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const filteredClinics: ClinicItem[] = SAMPLE_AFRH_CLINICS.filter((c) => {
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.state.toLowerCase().includes(q);
    const meta = getClinicVisual(c.slug);
    const matchesCat =
      activeCat === "All" ||
      meta.category === activeCat ||
      c.specialties.some((s) =>
        s.toLowerCase().includes(activeCat.split(" ")[0].toLowerCase())
      );
    return matchesSearch && matchesCat;
  });

  const featuredClinic =
    filteredClinics.find((c) => c.slug === selectedSlug) ??
    filteredClinics[0] ??
    SAMPLE_AFRH_CLINICS[0];
  const featuredMeta = getClinicVisual(featuredClinic.slug);

  const filterPreviewClinic =
    SAMPLE_AFRH_CLINICS.find((c) => c.state === stateFilter) ??
    SAMPLE_AFRH_CLINICS[0];
  const filterPreviewMeta = getClinicVisual(filterPreviewClinic.slug);

  // ---------------------------------------------------------------------------
  // C01: /clinics/ — Real-Estate Inspired Accredited Clinic Discovery Directory
  // ---------------------------------------------------------------------------
  if (route === "/clinics/") {
    return (
      <MobileFrameShell screen={screen} hideTopBar cleanWhite>
        <div className="space-y-4 pb-2">
          {/* Greeting & Location Header (Inspiration Middle Screen Top) */}
          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="text-[11px] font-semibold text-neutral-500">
                Hello, Adaeze
              </p>
              <button
                type="button"
                onClick={() => {
                  const idx = SAMPLE_AFRH_CLINICS.findIndex(
                    (c) => c.slug === selectedSlug
                  );
                  selectClinic(
                    SAMPLE_AFRH_CLINICS[(idx + 1) % SAMPLE_AFRH_CLINICS.length].slug
                  );
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 cursor-pointer mt-0.5"
              >
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                <span>
                  {featuredClinic.city}, {featuredClinic.state}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>
            </div>

            <Link
              href="/clinics/appointment-pass/"
              aria-label="Appointment pass and alerts"
              className="relative w-10 h-10 rounded-full bg-neutral-50 border border-neutral-200/80 flex items-center justify-center text-navy-900 shadow-2xs hover:bg-teal-50 transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-teal-400 absolute top-2.5 right-2.5 ring-2 ring-neutral-0" />
            </Link>
          </div>

          {/* Expressive Two-Weight Editorial Headline */}
          <h1 className="text-[22px] leading-[1.18] tracking-tight text-navy-900">
            <span className="font-normal">Explore Accredited </span>
            <span className="font-display font-bold block">
              Clinics Near You
            </span>
          </h1>

          {/* Pill Search Bar + Circular Filter Trigger */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AFRH clinics, city..."
                aria-label="Search AFRH clinics"
                className="w-full h-11 pl-10 pr-4 rounded-full bg-neutral-50 border border-neutral-200/80 text-xs text-navy-900 placeholder:text-neutral-400 focus:outline-none focus:border-teal-600 focus:bg-neutral-0 transition-colors"
              />
            </div>
            <Link
              href="/clinics/filters/"
              aria-label="Filter clinics by state and clinical scope"
              className="w-11 h-11 rounded-full bg-neutral-0 border border-neutral-200 flex items-center justify-center text-navy-900 shadow-2xs hover:border-navy-900 transition-colors shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </Link>
          </div>

          {/* Circular-Icon Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {DISCOVERY_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className={[
                    "inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer shrink-0",
                    active
                      ? "bg-navy-900 text-neutral-0 shadow-sm"
                      : "bg-neutral-50 text-navy-900 border border-neutral-200/80 hover:bg-neutral-100",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "w-6 h-6 rounded-full flex items-center justify-center",
                      active
                        ? "bg-neutral-0 text-navy-900"
                        : "bg-neutral-0 text-navy-700 border border-neutral-200/70",
                    ].join(" ")}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Section Heading */}
          <div className="flex items-center justify-between pt-0.5">
            <h2 className="text-sm font-extrabold text-navy-900">
              Top Accredited Clinics
            </h2>
            <Link
              href="/clinics/filters/"
              className="text-xs font-bold text-teal-700 hover:underline"
            >
              View All ({filteredClinics.length})
            </Link>
          </div>

          {/* Signature Full-Photo Architectural Hero Card (Inspiration Center Card) */}
          <div className="relative rounded-[28px] overflow-hidden shadow-md aspect-[4/4.35] bg-navy-950">
            <img
              src={featuredMeta.image}
              alt={`${featuredClinic.name} architectural exterior`}
              className="w-full h-full object-cover"
            />
            {/* Top-left AFRH pill + Top-right Heart Save */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-full bg-navy-950/55 backdrop-blur-md text-[10px] font-bold text-neutral-0 border border-neutral-0/20 inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-teal-300" /> AFRH Verified
              </span>
              <button
                type="button"
                onClick={() => toggleSave(featuredClinic.slug)}
                aria-label="Save clinic to favourites"
                className="w-9 h-9 rounded-full bg-navy-950/35 backdrop-blur-md border border-neutral-0/25 flex items-center justify-center text-neutral-0 cursor-pointer hover:scale-105 transition-transform"
              >
                <Heart
                  className={`w-4 h-4 ${
                    savedSlugs[featuredClinic.slug]
                      ? "fill-gold-400 text-gold-400"
                      : "text-neutral-0"
                  }`}
                />
              </button>
            </div>

            {/* Bottom Frosted Dark Scrim + Frosted Action Pill */}
            <div className="absolute inset-x-0 bottom-0 p-3.5 pt-14 bg-gradient-to-t from-navy-950/90 via-navy-950/55 to-transparent space-y-2.5">
              <div>
                <p className="text-[11px] font-medium text-teal-200 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {featuredClinic.city},{" "}
                  {featuredClinic.state}
                </p>
                <h3 className="font-display text-lg font-bold text-neutral-0 leading-snug">
                  {featuredClinic.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-navy-950/55 backdrop-blur-md border border-neutral-0/15 text-[11px] font-bold text-neutral-0 tabular-nums">
                  {featuredMeta.monthlyFrom}{" "}
                  <span className="font-normal text-navy-200">
                    · from {featuredMeta.packageFrom}
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-navy-950/55 backdrop-blur-md border border-neutral-0/15 text-[11px] font-bold text-neutral-0 inline-flex items-center gap-1">
                  <Star className="w-3 h-3 fill-gold-400 text-gold-400" />
                  {featuredMeta.rating} ({featuredMeta.reviews})
                </span>
              </div>

              <Link
                href="/clinics/profile/"
                className="flex items-center justify-between w-full h-11 pl-4 pr-1.5 rounded-full bg-neutral-0/20 backdrop-blur-md border border-neutral-0/30 text-neutral-0 hover:bg-neutral-0/30 transition-colors"
              >
                <span className="text-xs font-bold tracking-tight">
                  See Clinic Details
                </span>
                <span className="w-8 h-8 rounded-full bg-neutral-0 text-navy-900 flex items-center justify-center shadow-xs">
                  <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>

          {/* Horizontal Partner Clinic Strip + Quick Clinical Actions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold text-navy-900">
                Pre-Qualified Partner Sanctuaries
              </p>
              <span className="text-[10px] font-semibold text-neutral-500">
                Tap to preview
              </span>
            </div>

            <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {filteredClinics.map((c) => {
                const m = getClinicVisual(c.slug);
                const selected = c.slug === featuredClinic.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => selectClinic(c.slug)}
                    className={[
                      "w-[164px] shrink-0 rounded-2xl overflow-hidden border text-left transition-all cursor-pointer bg-neutral-0",
                      selected
                        ? "border-navy-900 ring-1 ring-navy-900 shadow-sm"
                        : "border-neutral-200/80 shadow-2xs",
                    ].join(" ")}
                  >
                    <div className="h-20 relative overflow-hidden bg-navy-950">
                      <img
                        src={m.image}
                        alt={c.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-navy-950/70 text-[9px] font-bold text-neutral-0 inline-flex items-center gap-0.5">
                        <Star className="w-2.5 h-2.5 fill-gold-400 text-gold-400" />
                        {m.rating}
                      </span>
                    </div>
                    <div className="p-2.5 space-y-0.5">
                      <p className="text-[11px] font-bold text-navy-900 line-clamp-1">
                        {c.name}
                      </p>
                      <p className="text-[10px] text-neutral-500 truncate">
                        {c.city}, {c.state}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Shortcuts to Clinical Assessment & Quotation */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/clinics/assessment/"
              className="rounded-2xl bg-neutral-50 border border-neutral-200/80 p-3 flex items-center justify-between hover:border-teal-500 transition-colors"
            >
              <div>
                <p className="text-[10px] font-bold text-teal-700 uppercase">
                  Stage 2
                </p>
                <p className="text-xs font-extrabold text-navy-900">
                  Assessment
                </p>
              </div>
              <Stethoscope className="w-4 h-4 text-navy-900 shrink-0" />
            </Link>
            <Link
              href="/clinics/quotation/"
              className="rounded-2xl bg-neutral-50 border border-neutral-200/80 p-3 flex items-center justify-between hover:border-teal-500 transition-colors"
            >
              <div>
                <p className="text-[10px] font-bold text-gold-700 uppercase">
                  ₦3.45M Quote
                </p>
                <p className="text-xs font-extrabold text-navy-900">
                  Itemised Bill
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-navy-900 shrink-0" />
            </Link>
          </div>
        </div>
      </MobileFrameShell>
    );
  }

  // ---------------------------------------------------------------------------
  // C03: /clinics/profile/ — Architectural Sanctuary Hero + Interior Suite Strip
  // ---------------------------------------------------------------------------
  if (route === "/clinics/profile/") {
    return (
      <MobileFrameShell
        screen={screen}
        hideTopBar
        splashFade
        cleanWhite
        stickyFooter={
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wide">
                Verified IVF Package
              </p>
              <p className="text-base font-extrabold text-navy-900 tabular-nums">
                {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}{" "}
                <span className="text-[11px] font-medium text-neutral-500">
                  /cycle
                </span>
              </p>
            </div>
            <Link
              href="/clinics/book/"
              className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full bg-navy-900 text-neutral-0 text-xs font-bold shadow-sm hover:bg-navy-800 transition-colors shrink-0"
            >
              Book Consultation <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        }
      >
        <div className="flex flex-col pb-3">
          {/* Full-Bleed Top Architectural Pavilion Hero */}
          <div className="relative h-[265px] overflow-hidden rounded-b-[32px] bg-navy-950 shrink-0">
            <img
              src={featuredMeta.image}
              alt={`${featuredClinic.name} architectural exterior`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-transparent to-navy-950/85" />

            {/* Floating Back + Favorite Buttons (Below Dynamic Island) */}
            <div className="absolute top-12 left-4 right-4 flex items-center justify-between">
              <Link
                href="/clinics/"
                aria-label="Back to clinics directory"
                className="w-9 h-9 rounded-full bg-neutral-0/85 backdrop-blur-md text-navy-900 flex items-center justify-center shadow-sm hover:bg-neutral-0 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => toggleSave(featuredClinic.slug)}
                aria-label="Save clinic"
                className="w-9 h-9 rounded-full bg-neutral-0/85 backdrop-blur-md flex items-center justify-center shadow-sm cursor-pointer hover:bg-neutral-0 transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${
                    savedSlugs[featuredClinic.slug]
                      ? "fill-navy-900 text-navy-900"
                      : "text-navy-900"
                  }`}
                />
              </button>
            </div>

            {/* Bottom Hero Overlay Info */}
            <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
              <p className="text-[11px] font-medium text-teal-200 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {featuredClinic.city},{" "}
                {featuredClinic.state}
              </p>
              <h1 className="font-display text-xl font-bold text-neutral-0 leading-tight">
                {featuredClinic.name}
              </h1>
              <div className="flex items-center gap-2 pt-0.5">
                <span className="px-2.5 py-0.5 rounded-full bg-navy-950/60 backdrop-blur-md border border-neutral-0/15 text-[11px] font-bold text-neutral-0">
                  {featuredMeta.monthlyFrom} financed
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-navy-950/60 backdrop-blur-md border border-neutral-0/15 text-[11px] font-bold text-neutral-0 inline-flex items-center gap-1">
                  <Star className="w-3 h-3 fill-gold-400 text-gold-400" />
                  {featuredMeta.rating} ({featuredMeta.reviews} reviews)
                </span>
              </div>
            </div>
          </div>

          {/* Sanctuary Summary + 3-Suite Interior Strip (Inspiration Right Card) */}
          <div className="px-5 pt-4 space-y-4">
            <div className="rounded-3xl bg-neutral-50 border border-neutral-200/80 p-3.5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold text-navy-900">
                  AFRH Accredited Fertility Sanctuary
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[10px] font-bold text-teal-700 shrink-0">
                  Pre-Qualified
                </span>
              </div>

              <div className="flex gap-2.5 items-stretch">
                {/* Left Vertical Quick Spec Icons */}
                <div className="flex flex-col justify-between gap-2 py-0.5">
                  {[
                    { icon: Building2, title: "Embryology Wing" },
                    { icon: Microscope, title: "Diagnostics Suite" },
                    { icon: ShieldCheck, title: "Escrow Partner" },
                  ].map((spec) => {
                    const SpecIcon = spec.icon;
                    return (
                      <div
                        key={spec.title}
                        title={spec.title}
                        className="w-9 h-9 rounded-full bg-neutral-0 border border-neutral-200/80 flex items-center justify-center text-navy-900 shadow-2xs"
                      >
                        <SpecIcon className="w-4 h-4" />
                      </div>
                    );
                  })}
                </div>

                {/* Right Nested Suite Gallery Card */}
                <div className="flex-1 rounded-2xl bg-neutral-0 border border-neutral-200/80 p-2.5 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-extrabold text-navy-900">
                      {featuredMeta.suitesCount}
                    </p>
                    <span className="text-[10px] font-semibold text-teal-700">
                      {SUITE_THUMBS[activeSuiteIdx].label}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {SUITE_THUMBS.map((thumb, idx) => (
                      <button
                        key={thumb.label}
                        type="button"
                        onClick={() => setActiveSuiteIdx(idx)}
                        className={[
                          "h-16 rounded-xl overflow-hidden border transition-all cursor-pointer",
                          activeSuiteIdx === idx
                            ? "border-navy-900 ring-1 ring-navy-900"
                            : "border-neutral-200 opacity-85 hover:opacity-100",
                        ].join(" ")}
                      >
                        <img
                          src={thumb.src}
                          alt={thumb.label}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Dark-Active Category Tabs (Facilities / Packages / Doctors / Reviews) */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(["Facilities", "Packages", "Doctors", "Reviews"] as const).map(
                (t) => {
                  const active = profileTab === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setProfileTab(t)}
                      className={[
                        "px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer",
                        active
                          ? "bg-navy-900 text-neutral-0 shadow-2xs"
                          : "bg-neutral-50 text-neutral-700 border border-neutral-200/80 hover:bg-neutral-100",
                      ].join(" ")}
                    >
                      {t}
                    </button>
                  );
                }
              )}
            </div>

            {/* Dynamic Tab Content */}
            <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 p-3.5 space-y-2.5 text-xs shadow-2xs">
              {profileTab === "Facilities" && (
                <>
                  <p className="font-bold text-navy-900 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-gold-600" />
                    Accredited Clinical Capabilities
                  </p>
                  {featuredClinic.specialties.map((sp) => (
                    <div key={sp} className="flex items-center gap-2 text-neutral-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>{sp}</span>
                    </div>
                  ))}
                </>
              )}

              {profileTab === "Packages" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-navy-900">
                      Antagonist IVF / ICSI Cycle
                    </span>
                    <span className="font-extrabold text-navy-900 tabular-nums">
                      {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    Includes Diagnostics, Ovarian Stimulation Medications, ICSI Lab
                    Culture, Embryo Transfer &amp; 1-Year Cryopreservation. Valid 60
                    days.
                  </p>
                  <Link
                    href="/clinics/quotation/"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 hover:underline"
                  >
                    Inspect verified breakdown <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}

              {profileTab === "Doctors" && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <Stethoscope className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-bold text-navy-900">
                        {featuredClinic.medicalDirector}
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        Lead Fertility Specialist &amp; Medical Director
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] text-neutral-600 pt-1 border-t border-neutral-100">
                    All clinical diagnoses and IVF protocols stay solely with the
                    hospital team.
                  </p>
                </div>
              )}

              {profileTab === "Reviews" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-navy-900">
                      ★ {featuredMeta.rating} · Verified Patient Feedback
                    </span>
                    <span className="text-[11px] text-teal-700 font-semibold">
                      {featuredMeta.reviews} visits
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    “Calm architectural sanctuary with transparent itemised fees and
                    attentive embryology updates at every stage.”
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </MobileFrameShell>
    );
  }

  // ---------------------------------------------------------------------------
  // C02: /clinics/filters/ — Clean Filter Experience with Architectural Preview
  // ---------------------------------------------------------------------------
  if (route === "/clinics/filters/") {
    return (
      <MobileFrameShell
        screen={screen}
        hideTopBar
        cleanWhite
        stickyFooter={
          <Button
            variant="primary"
            size="lg"
            fullWidth
            href="/clinics/profile/"
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            View {filterPreviewClinic.city} Sanctuary ({scopeFilter})
          </Button>
        }
      >
        <div className="space-y-4 pb-2">
          <div className="flex items-center justify-between pt-1">
            <Link
              href="/clinics/"
              aria-label="Back to Clinics"
              className="w-9 h-9 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-navy-900"
            >
              <ChevronLeft className="w-4 h-4" />
            </Link>
            <h1 className="font-display text-base font-bold text-navy-900">
              Filter Accredited Clinics
            </h1>
            <button
              type="button"
              onClick={() => {
                setStateFilter("Lagos");
                setScopeFilter("IVF / ICSI");
                setBudgetFilter("Any Verified Quote");
              }}
              className="text-xs font-bold text-teal-700 cursor-pointer"
            >
              Reset
            </button>
          </div>

          {/* Live Architectural Match Preview Card */}
          <div className="relative h-36 rounded-3xl overflow-hidden bg-navy-950 shadow-sm">
            <img
              src={filterPreviewMeta.image}
              alt={filterPreviewClinic.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent p-3.5 flex flex-col justify-end">
              <span className="text-[10px] font-bold text-teal-300 uppercase tracking-wider">
                Top Match in {stateFilter}
              </span>
              <p className="font-display text-sm font-bold text-neutral-0">
                {filterPreviewClinic.name}
              </p>
              <p className="text-[11px] text-navy-200">
                {filterPreviewClinic.city} · From {filterPreviewMeta.packageFrom}
              </p>
            </div>
          </div>

          {/* 1. State Pills */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-navy-900">
              1. State / Region
            </p>
            <div className="grid grid-cols-2 gap-2">
              {["Lagos", "FCT Abuja", "Rivers", "Oyo"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStateFilter(st)}
                  className={[
                    "py-2.5 px-3 rounded-2xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-between",
                    stateFilter === st
                      ? "bg-navy-900 text-neutral-0 border-navy-900 shadow-xs"
                      : "bg-neutral-50 text-navy-900 border-neutral-200",
                  ].join(" ")}
                >
                  <span>{st}</span>
                  <MapPin className="w-3.5 h-3.5 opacity-75" />
                </button>
              ))}
            </div>
          </div>

          {/* 2. Clinical Scope */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-navy-900">
              2. Assisted Reproduction Scope
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                "IVF / ICSI",
                "Hormonal Diagnostics",
                "Cryopreservation",
                "Male Factor Andrology",
              ].map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setScopeFilter(sc)}
                  className={[
                    "py-2.5 px-3 rounded-2xl text-[11px] font-bold border transition-all cursor-pointer text-left",
                    scopeFilter === sc
                      ? "bg-navy-900 text-neutral-0 border-navy-900 shadow-xs"
                      : "bg-neutral-50 text-neutral-700 border-neutral-200",
                  ].join(" ")}
                >
                  {sc}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Indicative Package Budget */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-navy-900">
              3. Treatment Package Band
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["Any Verified Quote", "₦2.0M – ₦3.0M", "₦3.0M – ₦4.2M"].map(
                (band) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => setBudgetFilter(band)}
                    className={[
                      "px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors cursor-pointer",
                      budgetFilter === band
                        ? "bg-teal-50 text-navy-900 border-teal-600"
                        : "bg-neutral-0 text-neutral-600 border-neutral-200",
                    ].join(" ")}
                  >
                    {band}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </MobileFrameShell>
    );
  }

  // ---------------------------------------------------------------------------
  // C04: /clinics/book/ — Book Consultation with Selected Sanctuary Preview
  // ---------------------------------------------------------------------------
  if (route === "/clinics/book/") {
    return (
      <MobileFrameShell
        screen={screen}
        hideTopBar
        cleanWhite
        stickyFooter={
          <Button
            variant="primary"
            size="lg"
            fullWidth
            href="/clinics/appointment-pass/"
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            Confirm ({selectedDay} · {selectedSlot})
          </Button>
        }
      >
        <div className="space-y-4 pb-2">
          <div className="flex items-center justify-between pt-1">
            <Link
              href="/clinics/profile/"
              aria-label="Back to clinic profile"
              className="w-9 h-9 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-navy-900"
            >
              <ChevronLeft className="w-4 h-4" />
            </Link>
            <h1 className="font-display text-base font-bold text-navy-900">
              Book Consultation
            </h1>
            <span className="w-9" />
          </div>

          {/* Sanctuary Summary Mini Card */}
          <div className="rounded-3xl bg-neutral-50 border border-neutral-200/80 p-2.5 flex items-center gap-3">
            <img
              src={featuredMeta.image}
              alt={featuredClinic.name}
              className="w-20 h-20 rounded-2xl object-cover shrink-0"
            />
            <div className="min-w-0 space-y-1">
              <span className="text-[10px] font-bold text-teal-700 uppercase">
                AFRH Intake Pass
              </span>
              <p className="text-xs font-extrabold text-navy-900 leading-snug line-clamp-2">
                {featuredClinic.name}
              </p>
              <p className="text-[11px] text-neutral-500 font-mono">
                ID: HOPE-2026-00142
              </p>
            </div>
          </div>

          {/* Visit Mode */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-navy-900">
              Consultation Mode
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(["Couple Consultation", "Individual"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setVisitMode(mode)}
                  className={[
                    "py-2.5 px-3 rounded-2xl text-xs font-bold border transition-colors cursor-pointer",
                    visitMode === mode
                      ? "bg-navy-900 text-neutral-0 border-navy-900"
                      : "bg-neutral-50 text-navy-900 border-neutral-200",
                  ].join(" ")}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Preferred Date */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-navy-900 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-teal-700" /> Preferred Date
            </p>
            <div className="grid grid-cols-3 gap-2">
              {["Thu, 28 Nov", "Fri, 29 Nov", "Mon, 2 Dec"].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDay(d)}
                  className={[
                    "py-2.5 px-2 rounded-2xl text-xs font-bold border transition-colors cursor-pointer",
                    selectedDay === d
                      ? "bg-navy-900 text-neutral-0 border-navy-900"
                      : "bg-neutral-50 text-navy-900 border-neutral-200",
                  ].join(" ")}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Time Slot */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-navy-900 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-700" /> Arrival Window
            </p>
            <div className="grid grid-cols-3 gap-2">
              {["09:00 AM", "10:00 AM", "01:30 PM"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedSlot(t)}
                  className={[
                    "py-2.5 px-2 rounded-2xl text-xs font-bold border transition-colors cursor-pointer",
                    selectedSlot === t
                      ? "bg-teal-50 text-navy-900 border-teal-600"
                      : "bg-neutral-50 text-neutral-700 border-neutral-200",
                  ].join(" ")}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </MobileFrameShell>
    );
  }

  // ---------------------------------------------------------------------------
  // C05: /clinics/appointment-pass/ — Architectural Arrival Header + QR Pass
  // ---------------------------------------------------------------------------
  if (route === "/clinics/appointment-pass/") {
    return (
      <MobileFrameShell
        screen={screen}
        hideTopBar
        splashFade
        cleanWhite
        stickyFooter={
          <Button
            variant="primary"
            size="lg"
            fullWidth
            href="/clinics/assessment/"
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            Proceed to Clinical Assessment
          </Button>
        }
      >
        <div className="flex flex-col pb-3">
          <div className="relative h-44 overflow-hidden rounded-b-[28px] bg-navy-950 shrink-0">
            <img
              src={featuredMeta.image}
              alt={featuredClinic.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-navy-950/40 p-4 flex flex-col justify-between pt-11">
              <div className="flex items-center justify-between">
                <Link
                  href="/clinics/book/"
                  aria-label="Back to booking"
                  className="w-8 h-8 rounded-full bg-neutral-0/85 text-navy-900 flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Link>
                <span className="px-2.5 py-1 rounded-full bg-success-50 text-success-700 text-[10px] font-bold inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Pass Confirmed
                </span>
              </div>
              <div>
                <p className="text-[11px] text-teal-200 font-semibold">
                  Digital Referral Check-In
                </p>
                <h1 className="font-display text-lg font-bold text-neutral-0">
                  {featuredClinic.name}
                </h1>
              </div>
            </div>
          </div>

          <div className="px-5 pt-4 space-y-3">
            <div className="rounded-3xl bg-neutral-50 border border-neutral-200/80 p-4 flex flex-col items-center text-center space-y-2.5">
              <div className="p-3.5 rounded-2xl bg-neutral-0 border border-neutral-200 shadow-2xs">
                <QrCode className="w-24 h-24 text-navy-900" />
              </div>
              <div>
                <p className="text-xs font-mono font-extrabold text-navy-900">
                  REF-AFRH-2026-00142
                </p>
                <p className="text-[11px] text-neutral-500">
                  Show at hospital front desk upon arrival
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 p-3">
                <p className="text-[10px] text-neutral-500">Date &amp; Time</p>
                <p className="font-bold text-navy-900 mt-0.5">
                  {selectedDay} · {selectedSlot}
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 p-3">
                <p className="text-[10px] text-neutral-500">Enrollee ID</p>
                <p className="font-mono font-bold text-navy-900 mt-0.5">
                  HOPE-2026-00142
                </p>
              </div>
            </div>
          </div>
        </div>
      </MobileFrameShell>
    );
  }

  // ---------------------------------------------------------------------------
  // C06: /clinics/assessment/ — Clinical Assessment & Diagnostic Tests
  // ---------------------------------------------------------------------------
  if (route === "/clinics/assessment/") {
    return (
      <MobileFrameShell
        screen={screen}
        hideTopBar
        splashFade
        cleanWhite
        stickyFooter={
          <Button
            variant="primary"
            size="lg"
            fullWidth
            href="/clinics/quotation/"
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            View Official Itemised Quotation
          </Button>
        }
      >
        <div className="flex flex-col pb-3">
          {/* Architectural Banner Header */}
          <div className="relative h-44 overflow-hidden rounded-b-[28px] bg-navy-950 shrink-0">
            <img
              src="/images/clinics/rivers-centre.jpg"
              alt={featuredClinic.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-navy-950/40 p-4 flex flex-col justify-between pt-11">
              <div className="flex items-center justify-between">
                <Link
                  href="/clinics/appointment-pass/"
                  aria-label="Back to appointment pass"
                  className="w-8 h-8 rounded-full bg-neutral-0/85 text-navy-900 flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Link>
                <span className="px-2.5 py-1 rounded-full bg-navy-950/60 backdrop-blur-md border border-neutral-0/20 text-[10px] font-bold text-teal-300">
                  Stage 2 · Assessed
                </span>
              </div>
              <div>
                <p className="text-[11px] text-teal-200 font-medium">
                  {featuredClinic.name}
                </p>
                <h1 className="font-display text-lg font-bold text-neutral-0 leading-snug">
                  Clinical Assessment &amp; Diagnostics
                </h1>
              </div>
            </div>
          </div>

          <div className="px-5 pt-4 space-y-3">
            {/* Specialist Lead Card + Suite Mini Strip */}
            <div className="rounded-3xl bg-neutral-50 border border-neutral-200/80 p-3 flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/images/clinics/suite-lab.jpg"
                  alt="Clinical team review"
                  className="w-11 h-11 rounded-2xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-navy-900 truncate">
                    {featuredClinic.medicalDirector}
                  </p>
                  <p className="text-[11px] text-neutral-500 truncate">
                    Investigations &amp; Protocol Lead
                  </p>
                </div>
              </div>
              <FlaskConical className="w-4 h-4 text-teal-700 shrink-0" />
            </div>

            {/* Diagnostic Status Checklist */}
            <div className="space-y-2 text-xs">
              {[
                {
                  label: "Enrollee Referral Intake (HOPE-2026-00142)",
                  status: "Verified",
                },
                {
                  label: "Hormonal Profile (AMH, FSH, LH, Prolactin)",
                  status: "Completed",
                },
                {
                  label: "Baseline Pelvic Ultrasound & Andrology",
                  status: "Completed",
                },
                {
                  label: "Formulated Protocol: Antagonist IVF / ICSI",
                  status: "Quote Ready",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-neutral-0 border border-neutral-200/80 shadow-2xs"
                >
                  <span className="text-navy-900 font-semibold leading-snug">
                    {item.label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-success-700 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {item.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-gold-50/70 border border-gold-200 p-3 flex items-start gap-2.5 text-[11px] text-navy-900">
              <ShieldCheck className="w-4 h-4 text-navy-900 shrink-0 mt-0.5" />
              <span>
                <strong>Clinical Independence:</strong> Your medical diagnosis
                and protocol are determined solely by your hospital specialist.
              </span>
            </div>
          </div>
        </div>
      </MobileFrameShell>
    );
  }

  // ---------------------------------------------------------------------------
  // C07: /clinics/quotation/ — Itemised Hospital Quotation
  // ---------------------------------------------------------------------------
  if (route === "/clinics/quotation/") {
    return (
      <MobileFrameShell
        screen={screen}
        hideTopBar
        cleanWhite
        stickyFooter={
          <Button
            variant="primary"
            size="lg"
            fullWidth
            href="/clinics/accept-apply/"
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            Accept Quotation &amp; Apply
          </Button>
        }
      >
        <div className="space-y-3.5 pb-2">
          <div className="flex items-center justify-between pt-1">
            <Link
              href="/clinics/assessment/"
              aria-label="Back to assessment"
              className="w-9 h-9 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-navy-900"
            >
              <ChevronLeft className="w-4 h-4" />
            </Link>
            <h1 className="font-display text-base font-bold text-navy-900">
              Itemised Quotation
            </h1>
            <span className="px-2.5 py-1 rounded-full bg-teal-50 text-[10px] font-bold text-teal-700">
              60d Valid
            </span>
          </div>

          {/* Architectural Clinic Bill Hero */}
          <div className="relative rounded-3xl overflow-hidden bg-navy-900 text-neutral-0 p-4 shadow-md">
            <img
              src={featuredMeta.image}
              alt={SAMPLE_IVF_QUOTATION.clinicName}
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div className="relative space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-teal-400/20 text-teal-300 text-[10px] font-bold">
                  Vestitude Audited
                </span>
                <span className="text-[11px] font-mono text-gold-300 font-semibold">
                  {SAMPLE_IVF_QUOTATION.quoteId}
                </span>
              </div>
              <div>
                <p className="text-[11px] text-navy-200">
                  Total Verified Hospital Bill
                </p>
                <p className="text-2xl font-extrabold tabular-nums">
                  {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
                  <span className="text-xs font-normal text-navy-300">.00</span>
                </p>
                <p className="text-xs text-teal-200 font-medium mt-0.5">
                  {SAMPLE_IVF_QUOTATION.clinicName}
                </p>
              </div>
              <p className="text-[11px] text-navy-200 pt-2 border-t border-neutral-0/15">
                Signed: {SAMPLE_IVF_QUOTATION.signedBy}
              </p>
            </div>
          </div>

          {/* Clean Itemised Scope Card */}
          <div className="rounded-3xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            <div className="px-4 py-2.5 bg-neutral-50/80 flex items-center justify-between text-[10px] font-bold text-neutral-500 uppercase tracking-wider">
              <span>Clinical Scope</span>
              <span>Amount (₦)</span>
            </div>
            {SAMPLE_IVF_QUOTATION.items.map((item) => (
              <div key={item.code} className="p-3.5 space-y-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-bold text-navy-900 leading-snug">
                    {item.title}
                  </p>
                  <span className="text-xs font-extrabold text-navy-900 tabular-nums shrink-0">
                    {formatNaira(item.amount)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-neutral-500">
                  <span>{item.category}</span>
                  <span className="font-mono text-[10px]">{item.code}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-teal-50/80 border border-teal-200 p-3 flex items-start gap-2.5 text-[11px] text-navy-900">
            <Lock className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <span>
              Approved financing stays in your{" "}
              <strong>Controlled Account</strong> and pays this hospital
              directly — never cash.
            </span>
          </div>
        </div>
      </MobileFrameShell>
    );
  }

  // ---------------------------------------------------------------------------
  // C08: /clinics/accept-apply/ — Full-Bleed Twilight Hero (Left Inspiration Screen)
  // ---------------------------------------------------------------------------
  return (
    <MobileFrameShell screen={screen} hideTopBar splashFade cleanWhite>
      <div className="relative flex-1 min-h-full flex flex-col justify-between overflow-hidden bg-navy-950">
        <img
          src="/images/clinics/oyo-centre.jpg"
          alt="Twilight architectural sanctuary exterior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/35" />

        {/* Top Navigation Row */}
        <div className="relative z-10 pt-12 px-4 flex items-center justify-between">
          <Link
            href="/clinics/quotation/"
            aria-label="Back to quotation"
            className="w-9 h-9 rounded-full bg-neutral-0/85 backdrop-blur-md text-navy-900 flex items-center justify-center shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>
          <span className="px-3 py-1 rounded-full bg-navy-950/55 backdrop-blur-md border border-neutral-0/20 text-[11px] font-bold text-gold-300 inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> {SAMPLE_IVF_QUOTATION.quoteId}
          </span>
        </div>

        {/* Bottom Centered Editorial Acceptance Overlay (Inspiration Left Card) */}
        <div className="relative z-10 px-5 pb-6 pt-16 space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="font-display text-[26px] leading-[1.15] font-bold text-neutral-0">
              Lock Your Treatment Plan &amp; Apply
            </h1>
            <p className="text-xs text-navy-200 leading-relaxed max-w-[300px] mx-auto">
              Verified for{" "}
              <strong className="text-neutral-0">
                {SAMPLE_IVF_QUOTATION.clinicName}
              </strong>
              . Approved funds are paid directly to the clinic — never cash.
            </p>
          </div>

          <div className="rounded-2xl bg-neutral-0/10 backdrop-blur-md border border-neutral-0/20 p-3 flex items-center justify-between text-xs text-neutral-0">
            <div className="text-left">
              <p className="text-[10px] text-teal-200 uppercase font-bold">
                Verified Bill
              </p>
              <p className="font-extrabold text-base tabular-nums">
                {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-teal-200 uppercase font-bold">
                Enrollee ID
              </p>
              <p className="font-mono font-bold text-gold-300">
                {SAMPLE_IVF_QUOTATION.enrolleeId}
              </p>
            </div>
          </div>

          {/* Crisp White Full-Width Pill CTA matching Left Inspiration Card */}
          <Link
            href="/financing/"
            className="flex items-center justify-center gap-2 w-full h-12 rounded-full bg-neutral-0 text-navy-900 font-extrabold text-sm shadow-lg hover:bg-teal-50 transition-colors"
          >
            Forward to Financing Hub <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </MobileFrameShell>
  );
}
