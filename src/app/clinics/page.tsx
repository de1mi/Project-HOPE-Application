"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { SAMPLE_AFRH_CLINICS } from "../../content/siteData";
import {
  Building2,
  ChevronRight,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
} from "lucide-react";

const STATE_CHIPS = ["All", "Lagos", "FCT Abuja", "Rivers", "Oyo"];

export default function ClinicsHubPage() {
  const screen = getScreenByRoute("/clinics/");
  const [query, setQuery] = useState("");
  const [activeState, setActiveState] = useState("All");

  const clinics = SAMPLE_AFRH_CLINICS.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.city.toLowerCase().includes(query.toLowerCase());
    const matchesState = activeState === "All" || c.state === activeState;
    return matchesSearch && matchesState;
  });

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-3.5 pb-2">
        {/* Native Search Input + Filter Button */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search AFRH fertility clinics..."
              aria-label="Search AFRH fertility clinics"
              className="w-full h-10 pl-9 pr-3 rounded-2xl bg-neutral-0 border border-neutral-200 text-xs text-navy-900 focus:outline-none focus:border-teal-600 shadow-2xs"
            />
          </div>
          <Link
            href="/clinics/filters/"
            className="w-10 h-10 rounded-2xl bg-navy-900 text-teal-300 flex items-center justify-center shrink-0 shadow-2xs"
            aria-label="Filter clinics"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </Link>
        </div>

        {/* Horizontal State Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {STATE_CHIPS.map((st) => {
            const active = activeState === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setActiveState(st)}
                className={[
                  "px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all",
                  active
                    ? "bg-navy-900 text-neutral-0 shadow-2xs"
                    : "bg-neutral-0 text-neutral-600 border border-neutral-200/80",
                ].join(" ")}
              >
                {st}
              </button>
            );
          })}
        </div>

        {/* Native Mobile Clinic Cards */}
        <div className="space-y-2.5">
          {clinics.map((c) => (
            <Link
              key={c.slug}
              href="/clinics/profile/"
              className="block rounded-2xl bg-neutral-0 p-3.5 border border-neutral-200/85 shadow-2xs hover:border-teal-500 transition-all space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xs font-extrabold text-navy-900 leading-snug">
                      {c.name}
                    </h2>
                    <p className="text-[11px] text-neutral-600 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-teal-700 shrink-0" />
                      <span className="truncate">
                        {c.city}, {c.state}
                      </span>
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0 mt-1" />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-neutral-100 text-[11px]">
                <span className="inline-flex items-center gap-1 font-semibold text-gold-700">
                  <Star className="w-3 h-3 fill-gold-400 text-gold-500" />
                  AFRH Verified
                </span>
                <span className="font-extrabold text-navy-900 tabular-nums">
                  {c.samplePackageRange}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </MobileFrameShell>
  );
}
