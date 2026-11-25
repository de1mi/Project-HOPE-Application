"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../shell/MobileFrameShell";
import { AppScreenRoute, getScreenByRoute } from "../../data/screensRegistry";
import { SAMPLE_IVF_QUOTATION } from "../../content/siteData";
import { calculateMonthlyEMI, formatNaira } from "../../lib/format";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  CreditCard,
  Download,
  FileCheck2,
  FileText,
  Fingerprint,
  HeartHandshake,
  HeartPulse,
  KeyRound,
  Landmark,
  Lock,
  LogOut,
  MessageCircleHeart,
  Pill,
  QrCode,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  UploadCloud,
  User,
  Users,
} from "lucide-react";

const AMORTISATION_ROWS = [
  { month: "Month 1 · Dec 2026", principal: 132000, interest: 41400, status: "Paid" },
  { month: "Month 2 · Jan 2027", principal: 134000, interest: 39400, status: "Paid" },
  { month: "Month 3 · Feb 2027", principal: 136000, interest: 37400, status: "Next Due" },
  { month: "Month 4 · Mar 2027", principal: 138000, interest: 35400, status: "Scheduled" },
  { month: "Month 5 · Apr 2027", principal: 140100, interest: 33300, status: "Scheduled" },
  { month: "Months 6–18", principal: 2079900, interest: 218000, status: "Auto-Debit" },
];

export function RegistryScreenView({ route }: { route: string }) {
  const screen: AppScreenRoute =
    getScreenByRoute(route) ?? getScreenByRoute("/home/")!;

  // Interactive states across screens
  const [tenor, setTenor] = useState(18);
  const [downPercent, setDownPercent] = useState(20);
  const [selectedBank, setSelectedBank] = useState("Providus Bank (Primary Partner)");
  const [repayMethod, setRepayMethod] = useState<"Direct Debit" | "Salary Deduction">(
    "Direct Debit"
  );
  const [eSignName, setESignName] = useState("Adaeze Okafor");
  const [eSignAgreed, setESignAgreed] = useState(true);
  const [dualAuthTicked, setDualAuthTicked] = useState(true);
  const [earlyPayAmount, setEarlyPayAmount] = useState("250,000");
  const [dosingDone, setDosingDone] = useState<Record<string, boolean>>({
    d1: true,
    d2: true,
    d3: false,
  });
  const [clinicStars, setClinicStars] = useState(5);
  const [vestitudeStars, setVestitudeStars] = useState(5);
  const [faceIdEnabled, setFaceIdEnabled] = useState(true);
  const [spouseShareClinical, setSpouseShareClinical] = useState(true);
  const [spouseCoBorrower, setSpouseCoBorrower] = useState(true);
  const [copiedId, setCopiedId] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      sender: "Vestitude Concierge",
      text: "Hello Adaeze! Your itemised quotation (₦3,450,000) from Lagos Fertility Centre has been verified. How can I assist you today?",
      time: "9:38 AM",
    },
  ]);

  const downAmt = Math.round((SAMPLE_IVF_QUOTATION.totalAmount * downPercent) / 100);
  const principal = SAMPLE_IVF_QUOTATION.totalAmount - downAmt;
  const emi = calculateMonthlyEMI(principal, tenor, 18);

  const isDecline =
    screen.visualStyle === "red-decline" ||
    screen.route.includes("/decline/") ||
    screen.route.includes("/reapply/");
  const isApproved =
    screen.visualStyle === "green-approved" ||
    screen.route.includes("/offer/") ||
    screen.route.includes("/controlled-account/") ||
    screen.route.includes("/remittance-advice/");

  const handleCopyId = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("HOPE-2026-00142");
    }
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <MobileFrameShell
      screen={screen}
      stickyFooter={
        <div className="space-y-2">
          <Button
            variant={
              screen.visualStyle === "amber-milestone" || isApproved
                ? "accent"
                : "primary"
            }
            size="lg"
            fullWidth
            href={screen.primaryCtaRoute}
            trailingIcon={<ArrowRight className="w-4 h-4" />}
          >
            {screen.primaryCtaLabel}
          </Button>
          {screen.secondaryCtaRoute && screen.secondaryCtaLabel && (
            <Button
              variant="secondary"
              size="sm"
              fullWidth
              href={screen.secondaryCtaRoute}
            >
              {screen.secondaryCtaLabel}
            </Button>
          )}
        </div>
      }
    >
      <div className="space-y-3.5 pb-2">
        {/* 1. Native Hero Summary Card */}
        <div
          className={[
            "rounded-[26px] p-4 shadow-md space-y-2.5",
            isDecline
              ? "bg-gold-50 border-2 border-gold-300 text-navy-900"
              : isApproved
              ? "bg-[image:var(--gradient-hope)] text-neutral-0"
              : screen.visualStyle === "dark-terminal"
              ? "bg-neutral-900 text-neutral-0"
              : "bg-navy-900 text-neutral-0",
          ].join(" ")}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={[
                "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                isDecline
                  ? "bg-gold-200 text-gold-900"
                  : "bg-teal-400/20 text-teal-300",
              ].join(" ")}
            >
              Stage {screen.programmeStage} of 5 · {screen.hub}
            </span>
            <span
              className={`text-[11px] font-mono font-bold ${
                isDecline ? "text-navy-900" : "text-gold-300"
              }`}
            >
              {SAMPLE_IVF_QUOTATION.enrolleeId}
            </span>
          </div>

          <div>
            <h2
              className={`font-display text-lg font-semibold leading-snug ${
                isDecline ? "text-navy-900" : "text-neutral-0"
              }`}
            >
              {screen.title}
            </h2>
            <p
              className={`text-xs mt-1 leading-relaxed ${
                isDecline ? "text-neutral-700" : "text-navy-100"
              }`}
            >
              {screen.description}
            </p>
          </div>
        </div>

        {/* ================================================================= */}
        {/* HUB 3: BESPOKE FINANCING & UNDERWRITING SCREENS (F01 - F19)       */}
        {/* ================================================================= */}

        {screen.route === "/financing/" && (
          <div className="space-y-2.5">
            <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 shadow-2xs space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-500 font-semibold">
                  Attached Hospital Quote
                </span>
                <span className="font-mono font-bold text-teal-700">
                  {SAMPLE_IVF_QUOTATION.quoteId}
                </span>
              </div>
              <p className="text-2xl font-extrabold text-navy-900 tabular-nums">
                {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
              </p>
              <p className="text-xs text-neutral-600">
                Beneficiary: <strong>{SAMPLE_IVF_QUOTATION.clinicName}</strong>
              </p>
            </div>

            <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
              {[
                {
                  title: "1. Loan Customiser (6–24 Mos)",
                  sub: "Set tenor & equity contribution",
                  href: "/financing/customiser/",
                },
                {
                  title: "2. Credit Application & KYC Docs",
                  sub: "Income, statements & repayment mandate",
                  href: "/financing/application/",
                },
                {
                  title: "3. Bank Underwriting & Escrow",
                  sub: "Offer letter, NIBSS mandate & clinic payout",
                  href: "/financing/status/",
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-3.5 flex items-center justify-between hover:bg-neutral-50"
                >
                  <div>
                    <p className="text-xs font-bold text-navy-900">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-neutral-600">{item.sub}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {(screen.route === "/financing/customiser/" ||
          screen.route === "/financing/reapply/adjust-tenor/") && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 shadow-2xs space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy-900">
                Estimated Monthly EMI
              </span>
              <span className="text-lg font-extrabold text-teal-700 tabular-nums">
                {formatNaira(emi)} / mo
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-neutral-600">
                  Equity Down-Payment ({downPercent}%)
                </span>
                <span className="font-bold text-navy-900 tabular-nums">
                  {formatNaira(downAmt)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={5}
                value={downPercent}
                onChange={(e) => setDownPercent(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-navy-900">
                Select Tenor (6 – 24 Months)
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[6, 12, 18, 24].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTenor(m)}
                    className={`py-2 rounded-xl text-xs font-bold border ${
                      tenor === m
                        ? "bg-navy-900 text-neutral-0 border-navy-900"
                        : "bg-neutral-50 text-navy-900 border-neutral-200"
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-neutral-100 flex justify-between text-xs">
              <span className="text-neutral-600">Purpose-Bound Principal</span>
              <strong className="text-navy-900 tabular-nums">
                {formatNaira(principal)}
              </strong>
            </div>
          </div>
        )}

        {(screen.route === "/financing/select-bank/" ||
          screen.route === "/financing/reapply/alt-bank/") && (
          <div className="space-y-2.5">
            {[
              {
                name: "Providus Bank (Primary Partner)",
                rate: "18% p.a. indicative (Sample)",
                tag: "Fast-Track Escrow Integration",
              },
              {
                name: "Sterling Healthcare Finance (Partner)",
                rate: "19% p.a. indicative (Sample)",
                tag: "Extended 24-Month Tenor Option",
              },
            ].map((b) => {
              const active = selectedBank === b.name;
              return (
                <button
                  key={b.name}
                  type="button"
                  onClick={() => setSelectedBank(b.name)}
                  className={`w-full p-3.5 rounded-2xl border-2 text-left transition-all space-y-1 ${
                    active
                      ? "bg-teal-50/70 border-teal-600"
                      : "bg-neutral-0 border-neutral-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-navy-900">
                      {b.name}
                    </span>
                    {active && (
                      <CheckCircle2 className="w-4 h-4 text-teal-700" />
                    )}
                  </div>
                  <p className="text-xs text-teal-800 font-semibold">{b.rate}</p>
                  <p className="text-[11px] text-neutral-600">{b.tag}</p>
                </button>
              );
            })}
          </div>
        )}

        {screen.route === "/financing/application/" && (
          <div className="rounded-2xl bg-neutral-0 p-3.5 border border-neutral-200/80 shadow-2xs space-y-3">
            <Input
              label="Employer / Business Name"
              defaultValue="Atlantic Energy & Infrastructure Ltd"
            />
            <Input
              label="Monthly Net Salary / Inflow"
              prefixText="₦"
              defaultValue="780,000"
            />
            <Input
              label="Combined Spouse Inflow (Co-Borrower)"
              prefixText="₦"
              defaultValue="620,000"
            />
          </div>
        )}

        {screen.route === "/financing/documents/" && (
          <div className="space-y-2">
            {[
              {
                title: "6-Month Salary Bank Statement",
                file: "Providus_Statement_Jun_Nov_2026.pdf",
                status: "Verified",
              },
              {
                title: "Employment Confirmation / ID",
                file: "Atlantic_Energy_Employment_Letter.pdf",
                status: "Uploaded",
              },
              {
                title: "Official AFRH Hospital Quotation",
                file: "QT-AFRH-2026-0891 (₦3,450,000)",
                status: "Auto-Attached",
              },
            ].map((doc) => (
              <div
                key={doc.title}
                className="p-3 rounded-2xl bg-neutral-0 border border-neutral-200/80 flex items-center justify-between gap-2 shadow-2xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <UploadCloud className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-navy-900 truncate">
                      {doc.title}
                    </p>
                    <p className="text-[11px] text-neutral-500 truncate">
                      {doc.file}
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-success-50 text-success-700 text-[10px] font-bold shrink-0">
                  {doc.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {(screen.route === "/financing/repayment-method/" ||
          screen.route === "/financing/direct-debit-mandate/") && (
          <div className="space-y-2.5">
            {(
              [
                {
                  id: "Direct Debit" as const,
                  title: "NIBSS / Remita Direct Debit Mandate",
                  desc: "Automated monthly deduction on your chosen salary payday (28th of each month).",
                },
                {
                  id: "Salary Deduction" as const,
                  title: "Employer Payroll Salary Deduction",
                  desc: "Deducted at source via approved corporate payroll partnership.",
                },
              ]
            ).map((opt) => {
              const active = repayMethod === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRepayMethod(opt.id)}
                  className={`w-full p-3.5 rounded-2xl border-2 text-left space-y-1 transition-all ${
                    active
                      ? "bg-teal-50/70 border-teal-600"
                      : "bg-neutral-0 border-neutral-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-navy-900">
                      {opt.title}
                    </span>
                    {active && (
                      <CheckCircle2 className="w-4 h-4 text-teal-700" />
                    )}
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-snug">
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {(screen.route === "/financing/submit/" ||
          screen.route === "/financing/re-submit/") && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 shadow-2xs space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-neutral-500">Beneficiary Clinic</span>
              <strong className="text-navy-900">Lagos Fertility Centre</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Financed Principal (80%)</span>
              <strong className="text-navy-900 tabular-nums">
                {formatNaira(principal)}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Tenor &amp; Monthly EMI</span>
              <strong className="text-teal-700 tabular-nums">
                {tenor} Mos · {formatNaira(emi)}/mo
              </strong>
            </div>
            <div className="flex justify-between pt-2 border-t border-neutral-100">
              <span className="text-neutral-500">Pre-Bank QA</span>
              <strong className="text-success-700">
                Vestitude Operations Verified
              </strong>
            </div>
          </div>
        )}

        {screen.route === "/financing/status/" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            {[
              {
                check: "1. 6-Month Bank Statements Inflow Check",
                res: "Passed",
              },
              {
                check: "2. CRC / FirstCentral Credit Bureau Pull",
                res: "Clean Performing",
              },
              {
                check: "3. Debt-to-Income (DTI) Affordability Ratio",
                res: "21.4% (Approved)",
              },
            ].map((c) => (
              <div
                key={c.check}
                className="p-3.5 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-navy-900">{c.check}</span>
                <span className="px-2 py-0.5 rounded-full bg-success-50 text-success-700 text-[10px] font-bold">
                  {c.res}
                </span>
              </div>
            ))}
          </div>
        )}

        {(screen.route === "/financing/offer/" ||
          screen.route === "/financing/e-sign/") && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 shadow-2xs space-y-3">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-neutral-100">
              <span className="font-bold text-navy-900">
                Facility Offer Ref: OFF-PRV-2026-441
              </span>
              <span className="text-success-700 font-bold">Approved</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-neutral-50">
                <p className="text-[10px] text-neutral-500">Approved Facility</p>
                <p className="text-sm font-extrabold text-navy-900 tabular-nums">
                  {formatNaira(principal)}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-50">
                <p className="text-[10px] text-neutral-500">Monthly EMI (18m)</p>
                <p className="text-sm font-extrabold text-teal-700 tabular-nums">
                  {formatNaira(emi)}
                </p>
              </div>
            </div>

            {screen.route === "/financing/e-sign/" && (
              <div className="space-y-2 pt-1">
                <Input
                  label="Type full legal name to e-sign contract"
                  value={eSignName}
                  onChange={(e) => setESignName(e.target.value)}
                />
                <label className="flex items-start gap-2 text-[11px] text-neutral-700">
                  <input
                    type="checkbox"
                    checked={eSignAgreed}
                    onChange={(e) => setESignAgreed(e.target.checked)}
                    className="mt-0.5 accent-navy-900"
                  />
                  <span>
                    I authorise purpose-bound disbursement into my Controlled
                    Escrow Account for direct payment to Lagos Fertility Centre.
                  </span>
                </label>
              </div>
            )}
          </div>
        )}

        {(screen.route === "/financing/controlled-account/" ||
          screen.route === "/financing/authorize-release/" ||
          screen.route === "/financing/remittance-advice/") && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900">
                <Lock className="w-4 h-4 text-teal-700" />
                Controlled Virtual Escrow
              </span>
              <span className="font-mono text-[11px] font-bold text-teal-700">
                ESCROW-00142
              </span>
            </div>

            <div className="rounded-xl bg-navy-50/70 p-3 border border-navy-200 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-600">Escrow Balance Locked</span>
                <strong className="text-navy-900 tabular-nums">
                  {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Locked Beneficiary</span>
                <strong className="text-navy-900">
                  Lagos Fertility Centre
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Cash Withdrawal</span>
                <strong className="text-danger-700">
                  Strictly Disabled (0%)
                </strong>
              </div>
            </div>

            {screen.route === "/financing/authorize-release/" && (
              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-gold-50 border border-gold-300 text-xs text-navy-900 font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={dualAuthTicked}
                  onChange={(e) => setDualAuthTicked(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-navy-900"
                />
                <span>
                  Enrollee Dual-Control Release: I authorise direct settlement
                  of ₦3,450,000 to Lagos Fertility Centre (Co-signed by
                  Vestitude Operations).
                </span>
              </label>
            )}

            {screen.route === "/financing/remittance-advice/" && (
              <div className="p-3 rounded-xl bg-success-50 border border-success-200 flex items-center justify-between text-xs">
                <span className="font-bold text-success-700 flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4" />
                  Remittance Ref: TXN-PH-2026-88412
                </span>
                <span className="font-bold text-navy-900">Clinic Paid</span>
              </div>
            )}
          </div>
        )}

        {(screen.route === "/financing/decline/" ||
          screen.route === "/financing/reapply/co-borrower/") && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-gold-300 shadow-2xs space-y-3">
            <p className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-gold-600" />
              Remediation Paths (Choose One to Re-Submit)
            </p>
            {screen.route === "/financing/reapply/co-borrower/" ? (
              <div className="space-y-2.5">
                <Input
                  label="Co-Borrower / Spouse Full Name"
                  defaultValue="Tunde Okafor"
                />
                <Input
                  label="Co-Borrower Monthly Net Income"
                  prefixText="₦"
                  defaultValue="620,000"
                />
              </div>
            ) : (
              <div className="space-y-1.5 text-xs">
                <Link
                  href="/financing/reapply/co-borrower/"
                  className="p-3 rounded-xl bg-gold-50/70 border border-gold-200 flex items-center justify-between font-bold text-navy-900"
                >
                  <span>Option A: Add Spouse / Guarantor Co-Borrower</span>
                  <ChevronRight className="w-4 h-4 text-teal-700" />
                </Link>
                <Link
                  href="/financing/reapply/adjust-tenor/"
                  className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-between font-bold text-navy-900"
                >
                  <span>Option B: Adjust Tenor (24m) / Down-Payment</span>
                  <ChevronRight className="w-4 h-4 text-teal-700" />
                </Link>
                <Link
                  href="/financing/reapply/alt-bank/"
                  className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-between font-bold text-navy-900"
                >
                  <span>Option C: Route to Second Partner Bank</span>
                  <ChevronRight className="w-4 h-4 text-teal-700" />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* HUB 4: CARE & TREATMENT SCREENS (T01 - T04)                       */}
        {/* ================================================================= */}

        {screen.route === "/care/" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            {[
              {
                phase: "Phase 1: Ovarian Stimulation",
                sub: "Follicular monitoring scans & daily dosing alerts",
                status: "Completed",
              },
              {
                phase: "Phase 2: Oocyte Retrieval & ICSI",
                sub: "Laboratory fertilisation & extended blastocyst culture",
                status: "Active",
              },
              {
                phase: "Phase 3: Embryo Transfer",
                sub: "Ultrasound-guided transfer & cryopreservation",
                status: "Scheduled",
              },
              {
                phase: "Phase 4: Follow-Up & Confirmation",
                sub: "Luteal support & beta-hCG pregnancy test",
                status: "Upcoming",
              },
            ].map((p) => (
              <div
                key={p.phase}
                className="p-3.5 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <HeartPulse className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-navy-900 truncate">
                      {p.phase}
                    </p>
                    <p className="text-[11px] text-neutral-600 truncate">
                      {p.sub}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-navy-50 text-navy-900 shrink-0">
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {screen.route === "/care/check-in/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 text-center space-y-3 shadow-2xs">
            <div className="w-24 h-24 rounded-2xl bg-navy-900 text-teal-300 flex items-center justify-center mx-auto shadow-md">
              <QrCode className="w-14 h-14" />
            </div>
            <p className="text-xs font-bold text-navy-900">
              Scan Clinic Milestone QR Code
            </p>
            <p className="text-[11px] text-neutral-600">
              Verifies Phase 2 (Oocyte Retrieval &amp; ICSI) service delivery
              at Lagos Fertility &amp; Reproductive Centre.
            </p>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-success-50 text-success-700 text-[11px] font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" /> Phase 1 Visit Verified
            </span>
          </div>
        )}

        {screen.route === "/care/medication/" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            {[
              {
                id: "d1",
                name: "Gonal-F 225 IU Subcutaneous",
                time: "08:00 AM · Taken",
              },
              {
                id: "d2",
                name: "Cetrotide 0.25 mg Antagonist",
                time: "02:00 PM · Taken",
              },
              {
                id: "d3",
                name: "Progesterone Luteal Support 400 mg",
                time: "09:00 PM · Due Tonight",
              },
            ].map((med) => (
              <label
                key={med.id}
                className="p-3.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-neutral-50"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-gold-50 text-gold-700 flex items-center justify-center">
                    <Pill className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-navy-900">
                      {med.name}
                    </p>
                    <p className="text-[11px] text-neutral-500">{med.time}</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(dosingDone[med.id])}
                  onChange={(e) =>
                    setDosingDone((prev) => ({
                      ...prev,
                      [med.id]: e.target.checked,
                    }))
                  }
                  className="w-5 h-5 accent-teal-600 rounded"
                />
              </label>
            ))}
          </div>
        )}

        {screen.route === "/care/review/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 space-y-4 shadow-2xs">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-navy-900">
                1. Rate Lagos Fertility Centre Care Delivery
              </p>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setClinicStars(st)}
                    aria-label={`Rate clinic ${st} stars`}
                    className="p-1"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        st <= clinicStars
                          ? "fill-gold-400 text-gold-500"
                          : "text-neutral-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-neutral-100">
              <p className="text-xs font-bold text-navy-900">
                2. Rate Vestitude Care Concierge Support
              </p>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setVestitudeStars(st)}
                    aria-label={`Rate Vestitude ${st} stars`}
                    className="p-1"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        st <= vestitudeStars
                          ? "fill-teal-400 text-teal-600"
                          : "text-neutral-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* HUB 5: REPAYMENTS HUB SCREENS (R01 - R05)                         */}
        {/* ================================================================= */}

        {screen.route === "/repayments/" && (
          <div className="space-y-2.5">
            <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 shadow-2xs space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-neutral-500">Repaid So Far (2/18)</span>
                <strong className="text-success-700 tabular-nums">
                  ₦346,800
                </strong>
              </div>
              <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden">
                <div className="h-full w-1/4 bg-teal-500 rounded-full" />
              </div>
              <div className="flex justify-between text-xs pt-1">
                <span className="text-neutral-500">Next Auto-Debit (28 Feb)</span>
                <strong className="text-navy-900 tabular-nums">
                  {formatNaira(emi)}
                </strong>
              </div>
            </div>

            <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
              {[
                {
                  label: "18-Month Amortisation Schedule",
                  href: "/repayments/schedule/",
                },
                {
                  label: "NIBSS Direct Debit Mandate Status",
                  href: "/repayments/mandates/",
                },
                {
                  label: "Make Manual Early Principal Repayment",
                  href: "/repayments/early-payment/",
                },
                {
                  label: "Statement of Account & PDF Export",
                  href: "/repayments/statement/",
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-3.5 flex items-center justify-between hover:bg-neutral-50"
                >
                  <span className="text-xs font-bold text-navy-900">
                    {item.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {screen.route === "/repayments/schedule/" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            {AMORTISATION_ROWS.map((row) => (
              <div
                key={row.month}
                className="p-3 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-navy-900">{row.month}</p>
                  <p className="text-[11px] text-neutral-500 tabular-nums">
                    Principal: {formatNaira(row.principal)} · Int:{" "}
                    {formatNaira(row.interest)}
                  </p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    row.status === "Paid"
                      ? "bg-success-50 text-success-700"
                      : row.status === "Next Due"
                      ? "bg-gold-100 text-gold-800"
                      : "bg-navy-50 text-navy-800"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {screen.route === "/repayments/mandates/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 space-y-3 shadow-2xs text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy-900">
                Active NIBSS e-Mandate
              </span>
              <span className="px-2 py-0.5 rounded-full bg-success-50 text-success-700 text-[10px] font-bold">
                Active
              </span>
            </div>
            <p className="text-neutral-600">
              Mandate Ref: <strong className="font-mono">NIBSS-MD-2026-9921</strong>
            </p>
            <Input
              label="Linked Salary Bank Account"
              defaultValue="Providus Bank · 0129481920"
            />
          </div>
        )}

        {screen.route === "/repayments/early-payment/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 space-y-3 shadow-2xs">
            <Input
              label="Early Principal Paydown Amount"
              prefixText="₦"
              value={earlyPayAmount}
              onChange={(e) => setEarlyPayAmount(e.target.value)}
              helperText="Reduces your remaining principal balance immediately with zero early-settlement penalty."
            />
            <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-200 text-xs flex items-center justify-between">
              <span className="text-navy-900 font-semibold">
                Instant Receipt Issued
              </span>
              <span className="font-mono font-bold text-teal-800">
                RCP-EARLY-2026
              </span>
            </div>
          </div>
        )}

        {screen.route === "/repayments/statement/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 space-y-3 shadow-2xs text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy-900">
                Certified Statement of Account
              </span>
              <span className="inline-flex items-center gap-1 text-teal-700 font-bold">
                <Download className="w-3.5 h-3.5" /> PDF Ready
              </span>
            </div>
            <div className="space-y-1.5 pt-1 border-t border-neutral-100">
              <div className="flex justify-between">
                <span className="text-neutral-500">24 Nov 2026 · Escrow Payout</span>
                <strong className="text-navy-900 tabular-nums">
                  ₦2,760,000
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">28 Dec 2026 · EMI #1</span>
                <strong className="text-success-700 tabular-nums">
                  -₦173,400
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">28 Jan 2027 · EMI #2</span>
                <strong className="text-success-700 tabular-nums">
                  -₦173,400
                </strong>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* HUB 6: PROFILE & SETTINGS SCREENS (U01 - U07)                     */}
        {/* ================================================================= */}

        {screen.route === "/profile/" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            {[
              {
                label: "Enrollee ID QR Card (HOPE-2026-00142)",
                href: "/profile/enrollee-card/",
              },
              {
                label: "Linked Spouse / Co-Borrower (Tunde Okafor)",
                href: "/profile/partner/",
              },
              {
                label: "Document Vault (Quotes & Loan Contracts)",
                href: "/profile/vault/",
              },
              {
                label: "Security, Face ID & 4-Digit PIN",
                href: "/profile/security/",
              },
              {
                label: "Support, FAQs & Vestitude Concierge",
                href: "/profile/concierge/",
              },
              {
                label: "End Session (Log Out)",
                href: "/logout/",
              },
            ].map((row) => (
              <Link
                key={row.href}
                href={row.href}
                className="p-3.5 flex items-center justify-between hover:bg-neutral-50"
              >
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-teal-700" />
                  <span className="text-xs font-bold text-navy-900">
                    {row.label}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </Link>
            ))}
          </div>
        )}

        {screen.route === "/profile/enrollee-card/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 text-center space-y-3 shadow-2xs">
            <QrCode className="w-24 h-24 text-navy-900 mx-auto" />
            <p className="text-base font-mono font-extrabold text-navy-900">
              HOPE-2026-00142
            </p>
            <button
              type="button"
              onClick={handleCopyId}
              className="px-4 py-2 rounded-full bg-navy-50 text-navy-900 text-xs font-bold inline-flex items-center gap-1.5"
            >
              {copiedId ? (
                <>
                  <Check className="w-3.5 h-3.5 text-success-600" /> Copied ID
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-teal-700" /> Copy Enrollee ID
                </>
              )}
            </button>
          </div>
        )}

        {screen.route === "/profile/partner/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 space-y-3 shadow-2xs text-xs">
            <div className="flex items-center gap-2.5 pb-2 border-b border-neutral-100">
              <span className="w-9 h-9 rounded-full bg-navy-900 text-gold-300 font-bold flex items-center justify-center">
                TO
              </span>
              <div>
                <p className="font-bold text-navy-900">Tunde Okafor</p>
                <p className="text-[11px] text-neutral-500">
                  Linked Spouse &amp; Co-Borrower
                </p>
              </div>
            </div>
            <label className="flex items-center justify-between py-1 cursor-pointer">
              <span className="font-semibold text-navy-900">
                Share 4-Phase Clinical Appointment Alerts
              </span>
              <input
                type="checkbox"
                checked={spouseShareClinical}
                onChange={(e) => setSpouseShareClinical(e.target.checked)}
                className="w-4 h-4 accent-teal-600"
              />
            </label>
            <label className="flex items-center justify-between py-1 cursor-pointer">
              <span className="font-semibold text-navy-900">
                Active Household Co-Borrower Status
              </span>
              <input
                type="checkbox"
                checked={spouseCoBorrower}
                onChange={(e) => setSpouseCoBorrower(e.target.checked)}
                className="w-4 h-4 accent-teal-600"
              />
            </label>
          </div>
        )}

        {screen.route === "/profile/vault/" && (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 divide-y divide-neutral-100 overflow-hidden shadow-2xs">
            {[
              {
                name: "Itemised Hospital Quotation (QT-AFRH-0891).pdf",
                tag: "Verified",
              },
              {
                name: "Signed Purpose-Bound Facility Agreement.pdf",
                tag: "E-Signed",
              },
              {
                name: "Hospital Remittance Advice (TXN-88412).pdf",
                tag: "Settled",
              },
            ].map((f) => (
              <div
                key={f.name}
                className="p-3.5 flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-teal-700 shrink-0" />
                  <span className="font-semibold text-navy-900 truncate">
                    {f.name}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[10px] font-bold shrink-0">
                  {f.tag}
                </span>
              </div>
            ))}
          </div>
        )}

        {screen.route === "/profile/security/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 space-y-3 shadow-2xs text-xs">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="inline-flex items-center gap-2 font-bold text-navy-900">
                <Fingerprint className="w-4 h-4 text-teal-700" />
                Face ID / Touch ID Biometric Unlock
              </span>
              <input
                type="checkbox"
                checked={faceIdEnabled}
                onChange={(e) => setFaceIdEnabled(e.target.checked)}
                className="w-4 h-4 accent-navy-900"
              />
            </label>
            <Input
              label="Rotate 4-Digit Security PIN"
              type="password"
              defaultValue="2026"
            />
          </div>
        )}

        {screen.route === "/profile/concierge/" && (
          <div className="rounded-2xl bg-neutral-0 p-3.5 border border-neutral-200/80 space-y-3 shadow-2xs">
            <div className="space-y-2 max-h-40 overflow-y-auto no-scrollbar">
              {chatHistory.map((m, i) => (
                <div
                  key={i}
                  className={`p-2.5 rounded-2xl text-xs ${
                    m.sender === "You"
                      ? "bg-navy-900 text-neutral-0 ml-6"
                      : "bg-teal-50 text-navy-900 mr-4"
                  }`}
                >
                  <p className="text-[10px] font-bold opacity-75">
                    {m.sender} · {m.time}
                  </p>
                  <p className="mt-0.5 leading-snug">{m.text}</p>
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!chatMsg.trim()) return;
                setChatHistory((prev) => [
                  ...prev,
                  { sender: "You", text: chatMsg, time: "9:41 AM" },
                  {
                    sender: "Vestitude Concierge",
                    text: "Thank you, Adaeze. A patient coordinator is reviewing your dossier right now.",
                    time: "9:41 AM",
                  },
                ]);
                setChatMsg("");
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={chatMsg}
                onChange={(e) => setChatMsg(e.target.value)}
                placeholder="Message Vestitude Care Concierge..."
                className="flex-1 h-10 px-3 rounded-xl border border-neutral-300 text-xs text-navy-900 focus:outline-none focus:border-teal-600"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-xl bg-navy-900 text-teal-300 flex items-center justify-center shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {screen.route === "/logout/" && (
          <div className="rounded-2xl bg-neutral-0 p-4 border border-neutral-200/80 text-center space-y-2 shadow-2xs">
            <LogOut className="w-8 h-8 text-navy-900 mx-auto" />
            <p className="text-xs font-bold text-navy-900">
              Your encrypted session has ended safely.
            </p>
            <p className="text-[11px] text-neutral-600">
              Your controlled escrow and clinical records remain protected.
            </p>
          </div>
        )}

        {/* Governance Footnote */}
        <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 p-3 flex items-center gap-2 text-[11px] text-neutral-600">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
          <span>
            Clinical decisions stay with the hospital · Credit decisions stay
            with the partner bank.
          </span>
        </div>
      </div>
    </MobileFrameShell>
  );
}
