import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { SAMPLE_IVF_QUOTATION } from "../../../content/siteData";
import { formatNaira } from "../../../lib/format";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { ArrowRight, Lock, Sparkles } from "lucide-react";

export default function ClinicAcceptApplyPage() {
  const screen = getScreenByRoute("/clinics/accept-apply/");

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <Card variant="celebration" padding="md" className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge tone="hope" size="sm" icon={<Sparkles className="w-3 h-3" />}>
              Gold CTA Milestone
            </Badge>
            <span className="text-xs font-mono font-bold text-navy-900">
              {SAMPLE_IVF_QUOTATION.quoteId}
            </span>
          </div>

          <h1 className="font-display text-2xl font-semibold text-navy-900">
            Accept Quotation &amp; Forward to Financing Hub
          </h1>

          <p className="text-xs text-neutral-700 leading-relaxed">
            By accepting this official quotation, ProjectHope attaches{" "}
            <strong>{SAMPLE_IVF_QUOTATION.clinicName}</strong> as the sole
            purpose-bound beneficiary for your controlled escrow facility.
          </p>

          <div className="rounded-2xl bg-navy-900 text-neutral-0 p-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-navy-300">Enrollee ID</span>
              <span className="font-mono font-bold text-gold-300">
                {SAMPLE_IVF_QUOTATION.enrolleeId}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-navy-300">Beneficiary Hospital</span>
              <span className="font-semibold text-neutral-0">
                Lagos Fertility Centre
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-navy-800">
              <span className="text-teal-300 font-bold">
                Purpose-Bound Quotation Sum
              </span>
              <span className="text-base font-extrabold text-neutral-0 tabular-nums">
                {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-teal-800 font-semibold">
            <Lock className="w-4 h-4 shrink-0" />
            <span>
              Funds can only be disbursed to this pre-qualified hospital — never
              as cash.
            </span>
          </div>
        </Card>

        <Button
          variant="accent"
          size="lg"
          fullWidth
          href="/financing/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          Forward to Hub 3: Financing Hub
        </Button>
      </div>
    </MobileFrameShell>
  );
}
