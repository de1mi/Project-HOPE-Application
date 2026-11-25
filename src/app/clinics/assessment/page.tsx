import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { ArrowRight, CheckCircle2, ShieldCheck, Stethoscope } from "lucide-react";

export default function ClinicAssessmentPage() {
  const screen = getScreenByRoute("/clinics/assessment/");

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <div className="rounded-2xl bg-navy-900 text-neutral-0 p-4 space-y-1.5">
          <div className="flex items-center justify-between">
            <Badge tone="accent" size="sm">
              Whimsical Step 6
            </Badge>
            <span className="text-[11px] font-mono text-teal-300">
              Stage 2: Assessed
            </span>
          </div>
          <h1 className="font-display text-xl font-semibold">
            Clinical Assessment &amp; Diagnostic Tests
          </h1>
          <p className="text-xs text-navy-200">
            Lagos Fertility &amp; Reproductive Centre · Medical Director Intake
          </p>
        </div>

        <Card variant="base" padding="sm" className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-success-50 text-success-700 flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold text-navy-900">
                Clinical Investigations Completed
              </p>
              <p className="text-[11px] text-neutral-600">
                Dr. Adebayo Bello, FRCOG
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-neutral-200 text-xs">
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
                label: "Baseline Pelvic Ultrasound & Andrology Analysis",
                status: "Completed",
              },
              {
                label: "Formulated Protocol: Antagonist IVF / ICSI Cycle",
                status: "Eligible for Quote",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-neutral-50 border border-neutral-200"
              >
                <span className="text-neutral-800 font-medium">
                  {item.label}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-success-700 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {item.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="warm" padding="sm" className="flex items-start gap-2.5 text-xs text-neutral-800">
          <ShieldCheck className="w-4 h-4 text-navy-900 shrink-0 mt-0.5" />
          <span>
            <strong>Clinical Independence:</strong> Your medical diagnosis and
            IVF/ICSI protocol are determined solely by your hospital specialist.
          </span>
        </Card>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          href="/clinics/quotation/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          View Official Itemised Quotation
        </Button>
      </div>
    </MobileFrameShell>
  );
}
