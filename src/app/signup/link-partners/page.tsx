"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { ProjectBySealIcon } from "../../../components/brand/VestitudeTrustMarks";
import {
  LINKED_PARTNER_ROLES,
  LinkedPartnerRole,
  useLinkedPartners,
} from "../../../context/LinkedPartnersContext";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  Eye,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";

export default function LinkPartnersSignUpPage() {
  const screen = getScreenByRoute("/signup/link-partners/");
  const router = useRouter();
  const { addPartner, loginAsPartner, partners } = useLinkedPartners();

  const [fullName, setFullName] = useState("Amaka Obi");
  const [phone, setPhone] = useState("+234 805 621 3340");
  const [role, setRole] = useState<LinkedPartnerRole>("Womb Watcher");

  const nameValid = fullName.trim().length >= 3;
  const phoneValid = phone.replace(/\D/g, "").length >= 10;
  const canSubmit = nameValid && phoneValid;

  const handleLinkAndLogin = () => {
    if (!canSubmit) return;
    const created = addPartner({ fullName, phone, role });
    loginAsPartner(created);
    router.push("/home/");
  };

  const handleAddOnly = () => {
    if (!canSubmit) return;
    addPartner({ fullName, phone, role });
    router.push("/profile/partner/");
  };

  return (
    <MobileFrameShell screen={screen} hideBottomTabs hideTopBar cleanWhite>
      <div className="flex-1 flex flex-col justify-between bg-neutral-0 pt-2 pb-3">
        <div>
          {/* Minimal Top Navigation Row (Mirrors Main Sign Up Screen) */}
          <div className="flex items-center justify-between -ml-2 mb-5">
            <Link
              href="/signup/"
              aria-label="Back to Sign Up"
              className="w-10 h-10 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-50 active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-navy-800 bg-navy-50 pl-1.5 pr-3 py-1 rounded-full">
              <ProjectBySealIcon className="w-[20px] h-[20px] text-navy-800" />
              <span>Link Partners</span>
            </span>
          </div>

          {/* Bold Left-Aligned Heading */}
          <h1 className="font-display text-[28px] leading-[1.15] font-semibold tracking-tight text-navy-800 mb-1.5">
            Link Partners
          </h1>
          <p className="text-[12px] text-neutral-600 mb-5 leading-relaxed">
            Sign up a Womb Watcher, Spouse, or Well Wisher with view-only access to follow the journey.
          </p>

          {/* 3 Stacked Soft Floating White Input Cards (Mirrors Sign Up) */}
          <div className="space-y-3">
            {/* Card 1: Full Name */}
            <label className="block rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] focus-within:border-navy-600 transition-colors">
              <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                Full name
              </span>
              <div className="flex items-center justify-between gap-2 mt-1.5">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full bg-transparent text-[14px] font-medium text-navy-900 placeholder:text-neutral-400 focus:outline-none"
                />
                {nameValid && (
                  <span
                    className="text-success-600 flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                )}
              </div>
            </label>

            {/* Card 2: Phone Number */}
            <label className="block rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] focus-within:border-navy-600 transition-colors">
              <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                Phone number
              </span>
              <div className="flex items-center justify-between gap-2 mt-1.5">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full bg-transparent text-[14px] font-medium text-navy-900 placeholder:text-neutral-400 tabular-nums focus:outline-none"
                />
                {phoneValid && (
                  <span
                    className="text-success-600 flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                )}
              </div>
            </label>

            {/* Card 3: Role Dropdown (Womb Watcher, Spouse, Well Wisher) */}
            <label className="block rounded-2xl bg-neutral-0 px-4 py-3 border border-neutral-200/50 shadow-[0_6px_22px_rgba(8,17,97,0.06)] focus-within:border-navy-600 transition-colors">
              <span className="block text-[11px] font-medium text-neutral-500 leading-none">
                Select role
              </span>
              <div className="relative flex items-center mt-1.5">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as LinkedPartnerRole)}
                  className="w-full appearance-none bg-transparent pr-7 text-[14px] font-semibold text-navy-900 focus:outline-none cursor-pointer"
                >
                  {LINKED_PARTNER_ROLES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-4 h-4 text-navy-700 pointer-events-none absolute right-0"
                  aria-hidden="true"
                />
              </div>
            </label>
          </div>

          {/* Read-Only Access Notice */}
          <div className="mt-3.5 rounded-2xl bg-teal-50/80 border border-teal-200/80 px-3.5 py-2.5 flex items-start gap-2.5">
            <span className="w-7 h-7 rounded-xl bg-neutral-0 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
              <Eye className="w-3.5 h-3.5" />
            </span>
            <div className="text-[11px] leading-snug text-navy-900">
              <p className="font-bold flex items-center gap-1">
                <span>View-Only Account Access</span>
                <Lock className="w-3 h-3 text-teal-700" />
              </p>
              <p className="text-neutral-600 mt-0.5">
                {role}s can view updates only and cannot edit anything. The principal account controls or revokes access anytime.
              </p>
            </div>
          </div>

          {/* Right-Aligned Micro-Link Row */}
          <div className="mt-3.5 flex justify-end">
            <Link
              href="/profile/partner/"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-neutral-700 hover:text-navy-900 transition-colors"
            >
              <span>Manage access ({partners.length} linked)</span>
              <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
            </Link>
          </div>

          {/* Prominent Pill Primary CTA */}
          <div className="mt-4 space-y-2">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={!canSubmit}
              onClick={handleLinkAndLogin}
              className="bg-navy-800 hover:bg-navy-900 shadow-[0_10px_24px_-6px_rgba(8,17,97,0.38)]"
            >
              Sign Up &amp; View Account
            </Button>
            <Button
              variant="soft"
              size="md"
              fullWidth
              disabled={!canSubmit}
              onClick={handleAddOnly}
            >
              Save to Linked Partners List
            </Button>
          </div>
        </div>

        {/* Bottom Dual Floating Quick-Switch Tiles */}
        <div className="pt-4 pb-1 flex flex-col items-center">
          <p className="text-[11px] font-medium text-neutral-600 mb-2.5">
            Or continue as
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link
              href="/signup/"
              className="h-11 px-4 rounded-2xl bg-neutral-0 border border-neutral-200/60 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-navy-200 active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold text-navy-900"
            >
              <ShieldCheck className="w-4 h-4 text-navy-800" />
              <span>Principal Sign Up</span>
            </Link>
            <Link
              href="/login/"
              className="h-11 px-4 rounded-2xl bg-neutral-0 border border-neutral-200/60 shadow-[0_6px_20px_rgba(8,17,97,0.06)] hover:border-teal-300 active:scale-95 transition-all flex items-center gap-2 text-xs font-semibold text-navy-900"
            >
              <Users className="w-4 h-4 text-teal-600" />
              <span>Partner Log In</span>
            </Link>
          </div>
        </div>
      </div>
    </MobileFrameShell>
  );
}
