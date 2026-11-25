import React from "react";
import Link from "next/link";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import {
  ArrowUpRight,
  Building2,
  Calculator,
  Calendar,
  CheckCircle2,
  ChevronRight,
  FileText,
  Lock,
  MessageCircleHeart,
  QrCode,
  ShieldCheck,
} from "lucide-react";

export default function HomeDashboardPage() {
  const screen = getScreenByRoute("/home/");

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4 pb-2">
        {/* 1. Tactile Purpose-Bound Escrow Wallet Card (Native Fintech Hero Widget) */}
        <div className="rounded-[26px] bg-[image:var(--gradient-hope)] text-neutral-0 p-5 shadow-lg relative overflow-hidden space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-200">
              <Lock className="w-3.5 h-3.5 text-teal-300" />
              Controlled Treatment Facility
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-success-500/20 border border-teal-300/40 text-[10px] font-bold text-teal-200">
              Stage 2 · Quote Ready
            </span>
          </div>

          <div>
            <p className="text-3xl font-extrabold tracking-tight tabular-nums">
              ₦3,450,000
              <span className="text-sm font-normal text-navy-200">.00</span>
            </p>
            <p className="text-[11px] text-navy-100 mt-0.5">
              Payable directly to{" "}
              <strong className="text-neutral-0">
                Lagos Fertility &amp; Reproductive Centre
              </strong>
            </p>
          </div>

          {/* 5-Stage Progress Bar inside Wallet Card */}
          <div className="space-y-1.5 pt-1">
            <div className="grid grid-cols-5 gap-1.5">
              {["Enrol", "Assess", "Bank", "Escrow", "Repay"].map(
                (step, idx) => (
                  <div key={step} className="space-y-1">
                    <div
                      className={`h-1.5 rounded-full ${
                        idx <= 1
                          ? "bg-teal-300"
                          : idx === 2
                          ? "bg-gold-300"
                          : "bg-navy-700/80"
                      }`}
                    />
                    <span className="block text-[9px] text-navy-200 font-semibold text-center">
                      {step}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Wallet Action Buttons Row */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <Link
              href="/clinics/quotation/"
              className="py-2.5 px-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-navy-900 font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Review Quote</span>
            </Link>
            <Link
              href="/home/id-badge/"
              className="py-2.5 px-3 rounded-xl bg-navy-950/65 hover:bg-navy-950 text-gold-300 border border-gold-300/35 font-mono font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>HOPE-00142</span>
            </Link>
          </div>
        </div>

        {/* 2. Native 4-Icon Quick Actions Row */}
        <div className="grid grid-cols-4 gap-2">
          {[
            {
              label: "Clinics",
              href: "/clinics/",
              icon: <Building2 className="w-5 h-5 text-navy-900" />,
              bg: "bg-navy-50",
            },
            {
              label: "Calculator",
              href: "/home/calculator/",
              icon: <Calculator className="w-5 h-5 text-teal-700" />,
              bg: "bg-teal-50",
            },
            {
              label: "Journey",
              href: "/home/stepper/",
              icon: <CheckCircle2 className="w-5 h-5 text-gold-700" />,
              bg: "bg-gold-50",
            },
            {
              label: "Concierge",
              href: "/home/concierge/",
              icon: <MessageCircleHeart className="w-5 h-5 text-success-700" />,
              bg: "bg-success-50",
            },
          ].map((act) => (
            <Link
              key={act.label}
              href={act.href}
              className="bg-neutral-0 rounded-2xl p-2.5 border border-neutral-200/80 flex flex-col items-center justify-center gap-1.5 shadow-2xs hover:border-teal-500 active:scale-95 transition-all"
            >
              <span
                className={`w-10 h-10 rounded-2xl ${act.bg} flex items-center justify-center`}
              >
                {act.icon}
              </span>
              <span className="text-[11px] font-bold text-navy-900">
                {act.label}
              </span>
            </Link>
          ))}
        </div>

        {/* 3. Next Action Notification Banner */}
        <Link
          href="/clinics/accept-apply/"
          className="block rounded-2xl bg-gold-50 border border-gold-300 p-3.5 shadow-2xs hover:bg-gold-100/60 transition-colors"
        >
          <div className="flex items-start justify-between gap-2.5">
            <div className="space-y-1">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-gold-800">
                Action Required · Quotation Verified
              </span>
              <p className="text-xs font-bold text-navy-900">
                Accept hospital quotation &amp; forward to partner bank
              </p>
              <p className="text-[11px] text-neutral-700 leading-snug">
                Vestitude verified quote{" "}
                <span className="font-mono font-semibold">QT-AFRH-0891</span>{" "}
                (valid 60 days).
              </p>
            </div>
            <span className="w-8 h-8 rounded-full bg-navy-900 text-neutral-0 flex items-center justify-center shrink-0 mt-1">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        {/* 4. Native Grouped Activity List (iOS / Health App Style) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-neutral-600">
              Recent Dossier Activity
            </h2>
            <Link
              href="/home/stepper/"
              className="text-[11px] font-bold text-teal-700"
            >
              Full timeline
            </Link>
          </div>

          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            <Link
              href="/clinics/quotation/"
              className="p-3.5 flex items-center justify-between gap-3 hover:bg-neutral-50"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-navy-900 truncate">
                    Itemised IVF / ICSI Quotation
                  </p>
                  <p className="text-[11px] text-neutral-600 truncate">
                    Lagos Fertility Centre · ₦3,450,000
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
            </Link>

            <Link
              href="/clinics/appointment-pass/"
              className="p-3.5 flex items-center justify-between gap-3 hover:bg-neutral-50"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-navy-900 truncate">
                    Clinical Consultation &amp; Labs
                  </p>
                  <p className="text-[11px] text-neutral-600 truncate">
                    Dr. Adebayo Bello · Completed
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
            </Link>

            <Link
              href="/enrollee-id-issued/"
              className="p-3.5 flex items-center justify-between gap-3 hover:bg-neutral-50"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-success-50 text-success-700 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-navy-900 truncate">
                    Vestitude BVN / NIN KYC Verified
                  </p>
                  <p className="text-[11px] text-neutral-600 truncate">
                    Co-Borrower Linked: Tunde Okafor
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </MobileFrameShell>
  );
}
