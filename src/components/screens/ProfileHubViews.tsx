"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../shell/MobileFrameShell";
import { AppScreenRoute } from "../../data/screensRegistry";
import { SAMPLE_IVF_QUOTATION } from "../../content/siteData";
import { formatNaira } from "../../lib/format";
import { Button } from "../ui/Button";
import { VestitudeLockup } from "../brand/VestitudeTrustMarks";
import {
  AccentPreference,
  useThemeAccent,
} from "../../context/ThemeAccentContext";
import { useLinkedPartners } from "../../context/LinkedPartnersContext";
import {
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Fingerprint,
  KeyRound,
  Lock,
  LogOut,
  MessageCircleHeart,
  Palette,
  QrCode,
  RotateCcw,
  ShieldCheck,
  SquarePen,
  Users,
} from "lucide-react";

function ProfileRowCard({
  icon,
  iconBg,
  title,
  subtitle,
  href,
  rightSlot,
}: {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
  href?: string;
  rightSlot?: React.ReactNode;
}) {
  const inner = (
    <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_3px_14px_rgba(8,17,97,0.04)] px-3.5 py-3 flex items-center justify-between gap-3 hover:border-teal-400 transition-colors">
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`w-10 h-10 rounded-full ${iconBg} flex items-center justify-center shrink-0`}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-navy-900 leading-tight truncate">
            {title}
          </p>
          <p className="text-[11px] text-neutral-500 truncate mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>
      {rightSlot ?? <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {inner}
      </Link>
    );
  }
  return inner;
}

export function ProfileHubView({ screen }: { screen: AppScreenRoute }) {
  const route = screen.route;
  const { preference, activeTheme, activeLabel, setPreference } =
    useThemeAccent();
  const { viewer, partners, loginAsPartner, loginAsPrincipal } =
    useLinkedPartners();
  const [copiedId, setCopiedId] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [faceIdEnabled, setFaceIdEnabled] = useState(true);
  const [pinValue, setPinValue] = useState("2026");
  const [pinSaved, setPinSaved] = useState(false);
  const [spouseClinical, setSpouseClinical] = useState(true);
  const [spouseCoBorrower, setSpouseCoBorrower] = useState(true);

  const handleCopyId = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(SAMPLE_IVF_QUOTATION.enrolleeId);
    }
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <MobileFrameShell
      screen={screen}
      hideTopBar
      cleanWhite={route === "/logout/"}
      hideBottomTabs={route === "/logout/"}
    >
      {/* ================================================================= */}
      {/* U01: MY PROFILE HUB (/profile/)                                   */}
      {/* ================================================================= */}
      {route === "/profile/" && (
        <div className="space-y-4 pt-1 pb-2">
          {/* Header Row: Title + Circular Edit Icon */}
          <div className="flex items-center justify-between">
            <h1 className="font-display text-[20px] font-semibold tracking-tight text-navy-900">
              My profile
            </h1>
            <button
              type="button"
              onClick={() => setEditMode((v) => !v)}
              aria-label="Edit profile"
              className="w-9 h-9 rounded-full bg-teal-50 text-teal-700 hover:bg-teal-100 flex items-center justify-center transition-colors cursor-pointer"
            >
              <SquarePen className="w-4 h-4" />
            </button>
          </div>

          {/* Centered Avatar, Name, Contact & Verified Tier */}
          <div className="text-center space-y-1">
            <div className="w-16 h-16 rounded-full bg-navy-900 text-gold-300 font-bold text-lg flex items-center justify-center mx-auto ring-4 ring-teal-50 shadow-sm">
              AO
            </div>
            <h2 className="text-[16px] font-extrabold text-navy-900 pt-1">
              Adaeze Okafor
            </h2>
            <p className="text-[11px] text-neutral-600">
              adaeze.okafor@example.com | +234 803 412 8890
            </p>
            <p
              className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border mt-1"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--accent-border)",
                color: "var(--accent-text)",
              }}
            >
              <Award className="w-3.5 h-3.5" />
              <span>
                {viewer.type === "principal"
                  ? "Primary Enrollee (Wife) · KYC Verified"
                  : `${viewer.role} · ${viewer.fullName}`}
              </span>
            </p>
          </div>

          {/* Role-Based Theme Accent Selector (Blush Pink / Royal Blue / Clinical Teal) */}
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.05)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-7 h-7 rounded-xl flex items-center justify-center border"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--accent-border)",
                    color: "var(--accent-primary)",
                  }}
                >
                  <Palette className="w-3.5 h-3.5" />
                </span>
                <div>
                  <p className="text-[12px] font-bold text-navy-900 leading-tight">
                    App Accent Theme
                  </p>
                  <p className="text-[10px] text-neutral-500">
                    Active: {activeLabel} {preference === "auto" ? "(Auto by role)" : "(Custom)"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                data-view-only-allow="true"
                onClick={() => {
                  if (viewer.type === "principal") {
                    const spouse = partners.find((p) => p.role === "Spouse") ?? partners[0];
                    if (spouse) loginAsPartner(spouse);
                  } else {
                    loginAsPrincipal();
                  }
                }}
                className="px-2.5 py-1 rounded-full text-[10px] font-bold border border-navy-200 bg-navy-50 text-navy-900 hover:bg-navy-100 cursor-pointer whitespace-nowrap"
              >
                {viewer.type === "principal" ? "Preview Partner" : "Switch to Wife"}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  { id: "auto", label: "Auto", swatch: "var(--accent-primary)" },
                  { id: "pink", label: "Pink", swatch: "var(--accent-pink)" },
                  { id: "blue", label: "Blue", swatch: "var(--accent-blue)" },
                  { id: "teal", label: "Teal", swatch: "var(--accent-teal)" },
                ] as { id: AccentPreference; label: string; swatch: string }[]
              ).map((opt) => {
                const selected = preference === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-view-only-allow="true"
                    onClick={() => setPreference(opt.id)}
                    className={[
                      "py-1.5 px-2 rounded-xl border text-[10.5px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer",
                      selected
                        ? "bg-navy-900 text-neutral-0 border-navy-900 shadow-2xs"
                        : "bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-navy-300",
                    ].join(" ")}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-neutral-0/70"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] text-neutral-500 leading-snug">
              Vestitude Navy &amp; financial escrow surfaces remain unchanged. Accent applies to active tabs, progress bars, and role badges ({activeTheme}).
            </p>
          </div>

          {editMode && (
            <div className="rounded-2xl bg-teal-50 border border-teal-200 px-3.5 py-2.5 text-[11px] text-navy-900 font-medium text-center">
              KYC profile details are synced with your BVN/NIN verification. Contact Care Concierge to update legal records.
            </div>
          )}

          {/* White Account Details Card */}
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.05)] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-navy-900">Enrollee details</span>
              <Link
                href="/repayments/statement/"
                className="font-bold text-teal-700 hover:underline"
              >
                Statements
              </Link>
            </div>

            <div className="flex items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-navy-900 truncate">
                Adaeze Okafor ({SAMPLE_IVF_QUOTATION.enrolleeId})
              </p>
              <button
                type="button"
                onClick={handleCopyId}
                aria-label="Copy Enrollee ID"
                className="p-1.5 rounded-lg hover:bg-neutral-50 text-neutral-600 hover:text-navy-900 transition-colors cursor-pointer shrink-0"
              >
                {copiedId ? (
                  <Check className="w-4 h-4 text-success-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <p className="text-[10px] font-medium text-neutral-500">
                  Escrow facility
                </p>
                <p className="text-[15px] font-extrabold text-navy-900 tabular-nums mt-0.5">
                  {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium text-neutral-500">
                  Repaid so far
                </p>
                <p className="text-[15px] font-extrabold text-navy-900 tabular-nums mt-0.5">
                  ₦346,800
                </p>
              </div>
            </div>
          </div>

          {/* Stacked Pastel-Circle Profile Menu Cards */}
          <div className="space-y-2">
            <ProfileRowCard
              icon={<QrCode className="w-4 h-4 text-navy-700" />}
              iconBg="bg-navy-50"
              title="Enrollee ID Card"
              subtitle="View & share your digital QR clinic pass."
              href="/profile/enrollee-card/"
            />
            <ProfileRowCard
              icon={<Users className="w-4 h-4 text-gold-700" />}
              iconBg="bg-gold-50"
              title="Linked Partner & Spouse"
              subtitle="Tunde Okafor · Shared treatment & co-borrower."
              href="/profile/partner/"
            />
            <ProfileRowCard
              icon={<FileText className="w-4 h-4 text-teal-700" />}
              iconBg="bg-teal-50"
              title="Document Vault"
              subtitle="Quotes, signed loan contracts & remittances."
              href="/profile/vault/"
            />
            <ProfileRowCard
              icon={<ShieldCheck className="w-4 h-4 text-success-700" />}
              iconBg="bg-success-50"
              title="Security & PIN"
              subtitle="Manage Face ID biometrics & 4-digit PIN."
              href="/profile/security/"
            />
            <ProfileRowCard
              icon={<MessageCircleHeart className="w-4 h-4 text-navy-800" />}
              iconBg="bg-navy-50"
              title="Care Concierge & Support"
              subtitle="Live patient coordinator chat & hotline."
              href="/profile/concierge/"
            />
            <ProfileRowCard
              icon={<LogOut className="w-4 h-4 text-neutral-700" />}
              iconBg="bg-neutral-100"
              title="End Session"
              subtitle="Log out safely from your encrypted session."
              href="/logout/"
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* U02: ENROLLEE ID CARD (/profile/enrollee-card/)                   */}
      {/* ================================================================= */}
      {route === "/profile/enrollee-card/" && (
        <div className="space-y-4 pt-1 pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 -ml-2">
              <Link
                href="/profile/"
                aria-label="Back to profile"
                className="w-9 h-9 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </Link>
              <h1 className="font-display text-[19px] font-semibold text-navy-900">
                Enrollee ID Card
              </h1>
            </div>
            <button
              type="button"
              onClick={handleCopyId}
              aria-label="Copy Enrollee ID"
              className="w-9 h-9 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center cursor-pointer"
            >
              {copiedId ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <div className="text-center space-y-2">
            <div className="w-28 h-28 rounded-3xl bg-neutral-0 border border-neutral-200/80 shadow-sm flex items-center justify-center mx-auto">
              <QrCode className="w-20 h-20 text-navy-900" />
            </div>
            <h2 className="text-[16px] font-mono font-extrabold text-navy-900">
              {SAMPLE_IVF_QUOTATION.enrolleeId}
            </h2>
            <p className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700">
              <Award className="w-3.5 h-3.5" /> Active AFRH Clinical Pass
            </p>
            <div>
              <VestitudeLockup variant="compact" tone="light" />
            </div>
          </div>

          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.05)] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-navy-900">Pass details</span>
              <button
                type="button"
                onClick={handleCopyId}
                className="font-bold text-teal-700 hover:underline cursor-pointer"
              >
                {copiedId ? "Copied ✓" : "Copy ID"}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[10px] text-neutral-500">Primary Enrollee</p>
                <p className="text-xs font-bold text-navy-900 mt-0.5">
                  Adaeze Okafor
                </p>
              </div>
              <div>
                <p className="text-[10px] text-neutral-500">Linked Spouse</p>
                <p className="text-xs font-bold text-navy-900 mt-0.5">
                  Tunde Okafor
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <ProfileRowCard
              icon={<Users className="w-4 h-4 text-gold-700" />}
              iconBg="bg-gold-50"
              title="Manage Linked Partner"
              subtitle="Update shared spouse & co-borrower settings."
              href="/profile/partner/"
            />
            <ProfileRowCard
              icon={<FileText className="w-4 h-4 text-teal-700" />}
              iconBg="bg-teal-50"
              title="Open Document Vault"
              subtitle="View verified AFRH quotations & contracts."
              href="/profile/vault/"
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* U03: LINKED PARTNER & SPOUSE (/profile/partner/)                  */}
      {/* ================================================================= */}
      {route === "/profile/partner/" && (
        <div className="space-y-4 pt-1 pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 -ml-2">
              <Link
                href="/profile/enrollee-card/"
                aria-label="Back to Enrollee Card"
                className="w-9 h-9 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </Link>
              <h1 className="font-display text-[19px] font-semibold text-navy-900">
                Linked Partner
              </h1>
            </div>
            <span className="w-9 h-9 rounded-full bg-gold-50 text-gold-700 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </span>
          </div>

          <div className="text-center space-y-1">
            <div className="w-16 h-16 rounded-full bg-navy-900 text-gold-300 font-bold text-lg flex items-center justify-center mx-auto ring-4 ring-gold-50 shadow-sm">
              TO
            </div>
            <h2 className="text-[16px] font-extrabold text-navy-900 pt-1">
              Tunde Okafor
            </h2>
            <p className="text-[11px] text-neutral-600">
              tunde.okafor@example.com | Linked Spouse
            </p>
            <p className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 pt-0.5">
              <Award className="w-3.5 h-3.5" /> Active Household Co-Borrower
            </p>
          </div>

          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.05)] p-4 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] text-neutral-500">Verified Inflow</p>
              <p className="text-[14px] font-extrabold text-navy-900 tabular-nums mt-0.5">
                ₦620,000 / mo
              </p>
            </div>
            <div>
              <p className="text-[10px] text-neutral-500">Shared DTI Impact</p>
              <p className="text-[14px] font-extrabold text-teal-700 tabular-nums mt-0.5">
                21.4% Comfort
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <ProfileRowCard
              icon={<ShieldCheck className="w-4 h-4 text-teal-700" />}
              iconBg="bg-teal-50"
              title="Clinical Appointment Alerts"
              subtitle="Share 4-phase milestone schedules with spouse."
              rightSlot={
                <input
                  type="checkbox"
                  checked={spouseClinical}
                  onChange={(e) => setSpouseClinical(e.target.checked)}
                  aria-label="Share clinical alerts with spouse"
                  className="w-4 h-4 accent-navy-800 cursor-pointer"
                />
              }
            />
            <ProfileRowCard
              icon={<Users className="w-4 h-4 text-gold-700" />}
              iconBg="bg-gold-50"
              title="Co-Borrower Access"
              subtitle="Joint visibility into loan & escrow records."
              rightSlot={
                <input
                  type="checkbox"
                  checked={spouseCoBorrower}
                  onChange={(e) => setSpouseCoBorrower(e.target.checked)}
                  aria-label="Enable co-borrower access"
                  className="w-4 h-4 accent-navy-800 cursor-pointer"
                />
              }
            />
            <ProfileRowCard
              icon={<FileText className="w-4 h-4 text-navy-700" />}
              iconBg="bg-navy-50"
              title="Open Document Vault"
              subtitle="Proceed to stored quotes and signed contracts."
              href="/profile/vault/"
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* U04: DOCUMENT VAULT (/profile/vault/)                             */}
      {/* ================================================================= */}
      {route === "/profile/vault/" && (
        <div className="space-y-4 pt-1 pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 -ml-2">
              <Link
                href="/profile/partner/"
                aria-label="Back to Linked Partner"
                className="w-9 h-9 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </Link>
              <h1 className="font-display text-[19px] font-semibold text-navy-900">
                Document Vault
              </h1>
            </div>
            <span className="w-9 h-9 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </span>
          </div>

          <div className="text-center space-y-1">
            <div className="w-16 h-16 rounded-full bg-navy-900 text-teal-300 flex items-center justify-center mx-auto ring-4 ring-teal-50 shadow-sm">
              <FileText className="w-7 h-7" />
            </div>
            <h2 className="text-[16px] font-extrabold text-navy-900 pt-1">
              Encrypted Cloud Vault
            </h2>
            <p className="text-[11px] text-neutral-600">
              3 certified records · Validated by Vestitude Operations
            </p>
          </div>

          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_6px_22px_rgba(8,17,97,0.05)] p-4 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] text-neutral-500">Active Quotation</p>
              <p className="text-[13px] font-extrabold text-navy-900 mt-0.5">
                QT-AFRH-0891
              </p>
            </div>
            <div>
              <p className="text-[10px] text-neutral-500">Escrow Settled</p>
              <p className="text-[13px] font-extrabold text-success-700 tabular-nums mt-0.5">
                {formatNaira(SAMPLE_IVF_QUOTATION.totalAmount)}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <ProfileRowCard
              icon={<FileText className="w-4 h-4 text-navy-700" />}
              iconBg="bg-navy-50"
              title="Itemised Hospital Quotation.pdf"
              subtitle="Lagos Fertility Centre · Verified 60d quote."
              href="/clinics/quotation/"
              rightSlot={<Download className="w-4 h-4 text-teal-700 shrink-0" />}
            />
            <ProfileRowCard
              icon={<ShieldCheck className="w-4 h-4 text-teal-700" />}
              iconBg="bg-teal-50"
              title="Signed Facility Agreement.pdf"
              subtitle="E-signed purpose-bound credit contract."
              href="/financing/offer/"
              rightSlot={<Download className="w-4 h-4 text-teal-700 shrink-0" />}
            />
            <ProfileRowCard
              icon={<Award className="w-4 h-4 text-gold-700" />}
              iconBg="bg-gold-50"
              title="Remittance Advice TXN-88412.pdf"
              subtitle="Direct hospital settlement proof."
              href="/financing/remittance-advice/"
              rightSlot={<Download className="w-4 h-4 text-teal-700 shrink-0" />}
            />
            <ProfileRowCard
              icon={<Lock className="w-4 h-4 text-success-700" />}
              iconBg="bg-success-50"
              title="Security & PIN Controls"
              subtitle="Configure Face ID & 4-digit security PIN."
              href="/profile/security/"
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* U05: SECURITY & PIN (/profile/security/)                          */}
      {/* ================================================================= */}
      {route === "/profile/security/" && (
        <div className="space-y-4 pt-1 pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 -ml-2">
              <Link
                href="/profile/vault/"
                aria-label="Back to Document Vault"
                className="w-9 h-9 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </Link>
              <h1 className="font-display text-[19px] font-semibold text-navy-900">
                Security &amp; PIN
              </h1>
            </div>
            <span className="w-9 h-9 rounded-full bg-success-50 text-success-700 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>

          <div className="text-center space-y-1">
            <div className="w-16 h-16 rounded-full bg-navy-900 text-teal-300 flex items-center justify-center mx-auto ring-4 ring-success-50 shadow-sm">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h2 className="text-[16px] font-extrabold text-navy-900 pt-1">
              Access Protection
            </h2>
            <p className="text-[11px] text-neutral-600">
              End-to-end encrypted clinical &amp; banking access
            </p>
          </div>

          <div className="space-y-2">
            <ProfileRowCard
              icon={<Fingerprint className="w-4 h-4 text-teal-700" />}
              iconBg="bg-teal-50"
              title="Face ID / Touch ID Unlock"
              subtitle={faceIdEnabled ? "Biometric sign-in active." : "Biometric sign-in paused."}
              rightSlot={
                <input
                  type="checkbox"
                  checked={faceIdEnabled}
                  onChange={(e) => setFaceIdEnabled(e.target.checked)}
                  aria-label="Toggle biometric unlock"
                  className="w-4 h-4 accent-navy-800 cursor-pointer"
                />
              }
            />

            <div className="rounded-2xl bg-neutral-0 border border-neutral-200/70 shadow-[0_3px_14px_rgba(8,17,97,0.04)] px-3.5 py-3 space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-navy-50 text-navy-700 flex items-center justify-center shrink-0">
                  <KeyRound className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[13px] font-bold text-navy-900">
                    4-Digit Security PIN
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    Rotate your quick-unlock PIN here.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="password"
                  maxLength={4}
                  value={pinValue}
                  onChange={(e) => {
                    setPinValue(e.target.value);
                    setPinSaved(false);
                  }}
                  aria-label="4-digit security PIN"
                  className="flex-1 h-10 px-3 rounded-xl border border-neutral-200 bg-neutral-50 text-sm font-mono tracking-[0.4em] text-navy-900 focus:outline-none focus:border-navy-800"
                />
                <button
                  type="button"
                  onClick={() => setPinSaved(true)}
                  className="h-10 px-4 rounded-xl bg-navy-800 text-neutral-0 text-xs font-bold cursor-pointer"
                >
                  {pinSaved ? "Saved ✓" : "Update"}
                </button>
              </div>
            </div>

            <ProfileRowCard
              icon={<MessageCircleHeart className="w-4 h-4 text-gold-700" />}
              iconBg="bg-gold-50"
              title="Vestitude Care Concierge"
              subtitle="24/7 confidential support & FAQs."
              href="/profile/concierge/"
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* U07: END SESSION / LOG OUT (/logout/)                             */}
      {/* ================================================================= */}
      {route === "/logout/" && (
        <div className="flex-1 flex flex-col justify-between bg-neutral-0 pt-2 pb-3">
          <div>
            {/* Minimal Top Bar: Back < + Official Project HOPE Logo */}
            <div className="flex items-center justify-between -ml-2 mb-5">
              <Link
                href="/profile/"
                aria-label="Back to profile"
                className="w-10 h-10 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-50 active:scale-95 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </Link>
              <img
                src="/brand/projecthope-logo-official.png"
                alt="Project HOPE"
                className="w-[116px] h-auto select-none"
              />
            </div>

            {/* Bold Left-Aligned Heading */}
            <h1 className="font-display text-[28px] leading-[1.15] font-semibold tracking-tight text-navy-800 mb-6">
              Session ended
            </h1>

            {/* 3 Stacked Soft Floating White Status Cards */}
            <div className="space-y-3">
              <div className="rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] flex items-center justify-between gap-2">
                <div>
                  <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                    Enrollee ID
                  </span>
                  <p className="text-[14px] font-semibold font-mono text-navy-900 mt-1.5">
                    {SAMPLE_IVF_QUOTATION.enrolleeId}
                  </p>
                </div>
                <span className="text-success-600 shrink-0" aria-hidden="true">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
              </div>

              <div className="rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] flex items-center justify-between gap-2">
                <div>
                  <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                    Escrow &amp; Clinical Data
                  </span>
                  <p className="text-[14px] font-semibold text-navy-900 mt-1.5">
                    Encrypted &amp; Protected
                  </p>
                </div>
                <span className="text-success-600 shrink-0" aria-hidden="true">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
              </div>

              <div className="rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)]">
                <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                  Session Status
                </span>
                <p className="text-[14px] font-medium text-neutral-600 mt-1.5">
                  Signed out safely
                </p>
              </div>
            </div>

            {/* Right-Aligned Micro-Link Row */}
            <div className="mt-4 flex justify-end">
              <Link
                href="/profile/concierge/"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-neutral-700 hover:text-navy-900 transition-colors"
              >
                <span>Need Care Concierge?</span>
                <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
            </div>

            {/* Prominent Pill Primary CTA */}
            <div className="mt-5">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                href="/login/"
                className="bg-navy-800 hover:bg-navy-900 shadow-[0_10px_24px_-6px_rgba(8,17,97,0.38)]"
              >
                Sign Back In
              </Button>
            </div>
          </div>

          {/* Bottom Dual Floating Quick Tiles */}
          <div className="pt-5 pb-1 flex flex-col items-center">
            <p className="text-[12px] font-medium text-neutral-700 mb-3">
              Or continue with
            </p>
            <div className="flex items-center justify-center gap-3.5">
              <Link
                href="/home/"
                className="h-12 px-5 rounded-2xl bg-neutral-0 border border-neutral-200/50 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-navy-200 active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold text-navy-900"
              >
                <Fingerprint className="w-4 h-4 text-navy-800" />
                <span>Face ID</span>
              </Link>
              <Link
                href="/splash/"
                className="h-12 px-5 rounded-2xl bg-neutral-0 border border-neutral-200/50 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-teal-300 active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold text-navy-900"
              >
                <RotateCcw className="w-4 h-4 text-teal-600" />
                <span>Restart</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </MobileFrameShell>
  );
}
