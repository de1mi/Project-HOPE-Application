"use client";

import React, { useState } from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export default function ClinicBookPage() {
  const screen = getScreenByRoute("/clinics/book/");
  const [selectedDay, setSelectedDay] = useState("Thu, 28 Nov");
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <Card variant="base" padding="sm" className="space-y-3">
          <Badge tone="accent" size="sm">
            Book Consultation
          </Badge>
          <h1 className="font-display text-xl font-semibold text-navy-900">
            Select Date &amp; Time Window
          </h1>
          <p className="text-xs text-neutral-700">
            Lagos Fertility &amp; Reproductive Centre · Enrollee ID:{" "}
            <strong className="font-mono text-navy-900">HOPE-2026-00142</strong>
          </p>

          <div className="space-y-1.5 pt-2 border-t border-neutral-200">
            <span className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-teal-700" /> Preferred Date
            </span>
            <div className="grid grid-cols-3 gap-2">
              {["Thu, 28 Nov", "Fri, 29 Nov", "Mon, 2 Dec"].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDay(d)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border ${
                    selectedDay === d
                      ? "bg-navy-900 text-neutral-0 border-navy-900"
                      : "bg-neutral-50 text-navy-900 border-neutral-200"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-neutral-200">
            <span className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-700" /> Time Slot
            </span>
            <div className="grid grid-cols-3 gap-2">
              {["09:00 AM", "10:00 AM", "01:30 PM"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedSlot(t)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border ${
                    selectedSlot === t
                      ? "bg-teal-50 text-navy-900 border-teal-600"
                      : "bg-neutral-50 text-neutral-700 border-neutral-200"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <Button
          variant="accent"
          size="lg"
          fullWidth
          href="/clinics/appointment-pass/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          Confirm ({selectedDay} · {selectedSlot})
        </Button>
      </div>
    </MobileFrameShell>
  );
}
