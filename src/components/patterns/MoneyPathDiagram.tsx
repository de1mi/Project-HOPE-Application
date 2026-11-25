import React from "react";
import { Landmark, ShieldCheck, Building2, ArrowRight, Lock } from "lucide-react";
import { Badge } from "../ui/Badge";

export interface MoneyPathDiagramProps {
  amountText?: string;
  clinicName?: string;
  compact?: boolean;
}

export function MoneyPathDiagram({
  amountText = "₦3,450,000",
  clinicName = "Pre-Qualified AFRH Hospital",
  compact = false,
}: MoneyPathDiagramProps) {
  return (
    <div
      className={[
        "rounded-3xl border border-teal-200 bg-teal-50/70",
        compact ? "p-4" : "p-6 md:p-8",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <Badge tone="accent" icon={<Lock className="w-3.5 h-3.5" />}>
          Purpose-Bound Funds · Never Paid Out as Cash
        </Badge>
        <span className="text-xs font-semibold text-navy-900 tabular-nums">
          Dual-Control Escrow · {amountText} (Sample)
        </span>
      </div>

      <div
        className={`grid grid-cols-1 ${
          compact ? "gap-3" : "md:grid-cols-3 gap-4"
        } items-stretch`}
      >
        <div className="bg-neutral-0 rounded-2xl p-4 border border-neutral-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-navy-50 text-navy-900 flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                1. Financier
              </p>
              <p className="text-sm font-bold text-navy-900">Partner Bank</p>
            </div>
          </div>
          <p className="text-xs text-neutral-700 mt-3">
            Independently underwrites credit &amp; approves facility offer.
          </p>
        </div>

        <div className="bg-navy-900 text-neutral-0 rounded-2xl p-4 shadow-sm flex flex-col justify-between relative">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-teal-400 text-navy-900 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
                2. Virtual Escrow
              </p>
              <p className="text-sm font-bold text-neutral-0">
                Controlled Account
              </p>
            </div>
          </div>
          <p className="text-xs text-navy-200 mt-3">
            Capital locked for care. Released only via Enrollee + Vestitude
            Dual-Authorization.
          </p>
        </div>

        <div className="bg-neutral-0 rounded-2xl p-4 border border-success-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-success-50 text-success-700 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-success-700">
                3. Direct Payout
              </p>
              <p className="text-sm font-bold text-navy-900">{clinicName}</p>
            </div>
          </div>
          <p className="text-xs text-neutral-700 mt-3">
            Paid directly against verified itemised IVF quotation with
            Remittance Advice.
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-teal-200 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-700">
        <span className="inline-flex items-center gap-1.5 font-medium text-navy-900">
          <ArrowRight className="w-3.5 h-3.5 text-teal-700" />
          Patient receives treatment immediately &amp; repays over 6–24 months via
          NIBSS Direct Debit or Salary Deduction.
        </span>
        <span className="text-neutral-600">
          Clinical decisions stay with the hospital · Credit decisions stay with
          the bank.
        </span>
      </div>
    </div>
  );
}
