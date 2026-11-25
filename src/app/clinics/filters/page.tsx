"use client";

import React, { useState } from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { ArrowRight } from "lucide-react";

export default function ClinicFiltersPage() {
  const screen = getScreenByRoute("/clinics/filters/");
  const [stateFilter, setStateFilter] = useState("Lagos");
  const [scopeFilter, setScopeFilter] = useState("IVF / ICSI");

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <Card variant="base" padding="sm" className="space-y-3">
          <Badge tone="accent" size="sm">
            Clinic Filters
          </Badge>
          <h1 className="font-display text-xl font-semibold text-navy-900">
            Filter by State &amp; Clinical Scope
          </h1>

          <div className="space-y-1.5">
            <span className="text-xs font-bold text-navy-900">
              1. State / Region
            </span>
            <div className="grid grid-cols-2 gap-2">
              {["Lagos", "FCT Abuja", "Rivers", "Oyo"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStateFilter(st)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                    stateFilter === st
                      ? "bg-navy-900 text-neutral-0 border-navy-900"
                      : "bg-neutral-50 text-navy-900 border-neutral-200"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-neutral-200">
            <span className="text-xs font-bold text-navy-900">
              2. Assisted Reproduction Scope
            </span>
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
                  className={`py-2 px-2.5 rounded-xl text-[11px] font-bold border ${
                    scopeFilter === sc
                      ? "bg-teal-50 text-navy-900 border-teal-600"
                      : "bg-neutral-50 text-neutral-700 border-neutral-200"
                  }`}
                >
                  {sc}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          href="/clinics/profile/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          Apply Filters ({stateFilter} · {scopeFilter})
        </Button>
      </div>
    </MobileFrameShell>
  );
}
