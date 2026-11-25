import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { ArrowRight, CheckCircle2, QrCode, Sparkles } from "lucide-react";

export default function AppointmentPassPage() {
  const screen = getScreenByRoute("/clinics/appointment-pass/");

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <Card variant="celebration" padding="md" className="space-y-4 text-center">
          <div className="flex items-center justify-between">
            <Badge tone="hope" size="sm" icon={<Sparkles className="w-3 h-3" />}>
              Appointment Pass
            </Badge>
            <Badge tone="success" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
              Confirmed
            </Badge>
          </div>

          <h1 className="font-display text-xl font-semibold text-navy-900">
            Digital QR Check-In Pass
          </h1>

          <div className="rounded-2xl bg-neutral-0 p-4 border border-gold-200 flex flex-col items-center space-y-2 shadow-2xs">
            <QrCode className="w-24 h-24 text-navy-900" />
            <p className="text-xs font-mono font-extrabold text-navy-900">
              REF-AFRH-2026-00142
            </p>
            <p className="text-[11px] text-teal-700 font-semibold">
              Lagos Fertility &amp; Reproductive Centre
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-left text-xs bg-neutral-0/80 p-3 rounded-xl border border-gold-200">
            <div>
              <p className="text-neutral-600">Date &amp; Time</p>
              <p className="font-bold text-navy-900">Thu, 28 Nov · 10:00 AM</p>
            </div>
            <div>
              <p className="text-neutral-600">Enrollee ID</p>
              <p className="font-mono font-bold text-navy-900">
                HOPE-2026-00142
              </p>
            </div>
          </div>
        </Card>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          href="/clinics/assessment/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          Proceed to Clinical Assessment
        </Button>
      </div>
    </MobileFrameShell>
  );
}
