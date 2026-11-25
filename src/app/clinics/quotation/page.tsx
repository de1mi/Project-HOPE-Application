import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { SAMPLE_IVF_QUOTATION } from "../../../content/siteData";
import { formatNaira } from "../../../lib/format";
import { Button } from "../../../components/ui/Button";
import { ArrowRight, CheckCircle2, Lock, ShieldCheck } from "lucide-react";

export default function ClinicQuotationPage() {
  const screen = getScreenByRoute("/clinics/quotation/");

  return (
    <MobileFrameShell
      screen={screen}
      customTitle="Hospital Quotation"
      stickyFooter={
        <Button
          variant="accent"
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
        {/* Native Invoice Header Card */}
        <div className="rounded-3xl bg-navy-900 text-neutral-0 p-4 shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full bg-teal-400/20 text-teal-300 text-[10px] font-bold">
              Vestitude Audited
            </span>
            <span className="text-[11px] font-mono text-gold-300 font-semibold">
              {SAMPLE_IVF_QUOTATION.quoteId}
            </span>
          </div>

          <div>
            <p className="text-[11px] text-navy-200">Total Verified Bill</p>
            <p className="text-2xl font-extrabold tabular-nums text-neutral-0">
              {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
              <span className="text-xs font-normal text-navy-300">.00</span>
            </p>
            <p className="text-xs text-teal-300 font-medium mt-0.5">
              {SAMPLE_IVF_QUOTATION.clinicName}
            </p>
          </div>

          <div className="pt-2.5 border-t border-navy-800 flex items-center justify-between text-[11px] text-navy-200">
            <span>Signed: {SAMPLE_IVF_QUOTATION.signedBy}</span>
            <span className="text-gold-300 font-semibold">Valid 60 Days</span>
          </div>
        </div>

        {/* Clean iOS Receipt Line Items */}
        <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
          <div className="px-3.5 py-2.5 bg-neutral-50/70 flex items-center justify-between text-[11px] font-bold text-neutral-600 uppercase tracking-wider">
            <span>Itemised Clinical Scope</span>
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

        {/* Purpose-Bound Lock Footnote */}
        <div className="rounded-2xl bg-teal-50/80 border border-teal-200 p-3 flex items-start gap-2.5 text-[11px] text-navy-900">
          <Lock className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
          <span className="leading-snug">
            Approved financing is locked in your{" "}
            <strong>Controlled Escrow Account</strong> and paid directly to this
            hospital — never as cash.
          </span>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500">
          <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
          <span>Clinical decisions stay 100% with your hospital doctor.</span>
        </div>
      </div>
    </MobileFrameShell>
  );
}
