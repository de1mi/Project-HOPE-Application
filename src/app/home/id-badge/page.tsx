import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { VestitudeLockup } from "../../../components/brand/VestitudeTrustMarks";
import { ArrowRight, CheckCircle2, QrCode, ShieldCheck } from "lucide-react";

export default function HomeIdBadgePage() {
  const screen = getScreenByRoute("/home/id-badge/");

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <div className="rounded-3xl bg-navy-900 text-neutral-0 p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <Badge tone="hope" size="sm">
              Quick Access Pass
            </Badge>
            <Badge tone="success" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
              Active
            </Badge>
          </div>

          <div className="flex justify-center">
            <VestitudeLockup variant="compact" tone="dark" />
          </div>

          <div className="bg-neutral-0 text-navy-900 rounded-2xl p-5 flex flex-col items-center text-center space-y-2">
            <QrCode className="w-28 h-28 text-navy-900" />
            <p className="text-[11px] font-bold uppercase tracking-widest text-teal-700">
              Scannable AFRH Clinic Pass
            </p>
            <p className="text-xl font-mono font-extrabold text-navy-900">
              HOPE-2026-00142
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs pt-1">
            <div>
              <p className="text-navy-300">Primary Enrollee</p>
              <p className="font-bold text-neutral-0">Adaeze Okafor</p>
            </div>
            <div>
              <p className="text-navy-300">Linked Spouse</p>
              <p className="font-bold text-neutral-0">Tunde Okafor</p>
            </div>
            <div>
              <p className="text-navy-300">KYC Verified By</p>
              <p className="font-semibold text-teal-300">Vestitude Operations</p>
            </div>
            <div>
              <p className="text-navy-300">Programme Status</p>
              <p className="font-semibold text-gold-300">1. Enrolled</p>
            </div>
          </div>
        </div>

        <Card variant="base" padding="sm" className="flex items-center gap-2.5 text-xs text-neutral-700">
          <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" />
          <span>
            Present this pass at your pre-qualified hospital intake desk so they
            can verify your referral and upload your itemised quotation.
          </span>
        </Card>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          href="/home/stepper/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          View 5-Stage Programme Stepper
        </Button>
      </div>
    </MobileFrameShell>
  );
}
