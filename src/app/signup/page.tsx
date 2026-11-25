"use client";

import React, { useState } from "react";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

export default function SignUpPage() {
  const screen = getScreenByRoute("/signup/");
  const [includeSpouse, setIncludeSpouse] = useState(true);
  const [consentChecked, setConsentChecked] = useState(true);

  return (
    <MobileFrameShell screen={screen} hideBottomTabs>
      <div className="space-y-4">
        <div className="rounded-2xl bg-navy-900 text-neutral-0 p-4 space-y-1.5">
          <div className="flex items-center justify-between">
            <Badge tone="hope" size="sm">
              Enrolment &amp; KYC
            </Badge>
            <span className="text-[11px] font-mono text-teal-300">
              Whimsical Steps 1–3
            </span>
          </div>
          <h1 className="font-display text-xl font-semibold">
            Sign Up &amp; BVN / NIN KYC
          </h1>
          <p className="text-xs text-navy-200">
            Verified by Vestitude Operations before issuing your Unique Enrollee
            ID.
          </p>
        </div>

        <Card variant="base" padding="sm" className="space-y-3">
          <Input
            label="Full legal name"
            defaultValue="Adaeze Okafor"
            helperText="Must match your BVN and NIN record."
          />
          <Input
            label="Mobile number (OTP verified)"
            prefixText="+234"
            defaultValue="803 412 8890"
          />
          <Input
            label="11-Digit BVN or NIN"
            defaultValue="22481904412"
            helperText="Used strictly for identity verification by Vestitude Operations."
          />

          <div className="pt-1 border-t border-neutral-200 flex items-center justify-between">
            <span className="text-xs font-bold text-navy-900">
              Link Spouse / Co-Borrower Profile?
            </span>
            <button
              type="button"
              onClick={() => setIncludeSpouse((v) => !v)}
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                includeSpouse
                  ? "bg-teal-100 text-navy-900"
                  : "bg-neutral-100 text-neutral-600"
              }`}
            >
              {includeSpouse ? "Linked: Tunde Okafor" : "Applying Solo"}
            </button>
          </div>
        </Card>

        {/* Whimsical Step 3: Vestitude Operations Verify KYC */}
        <Card variant="warm" padding="sm" className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge tone="hope" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
              Whimsical Step 3 · Vestitude KYC Check
            </Badge>
            <span className="text-[10px] font-bold text-gold-800">
              Swimlane 3
            </span>
          </div>
          <p className="text-xs text-neutral-800 leading-relaxed">
            <strong>Vestitude Operations</strong> verifies your KYC
            documentation so your hospital referral and future bank dossier are
            pre-validated.
          </p>
        </Card>

        {/* Consent Checkbox */}
        <label className="flex items-start gap-2.5 p-3 rounded-2xl bg-neutral-0 border border-neutral-200 text-xs text-neutral-700 cursor-pointer">
          <input
            type="checkbox"
            checked={consentChecked}
            onChange={(e) => setConsentChecked(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-navy-900 rounded"
          />
          <span>
            I consent to Vestitude Partners Limited verifying my KYC and sharing
            my Enrollee ID with my chosen pre-qualified AFRH hospital.
          </span>
        </label>

        <Button
          variant="accent"
          size="lg"
          fullWidth
          href="/enrollee-id-issued/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          Complete KYC &amp; Issue Enrollee ID
        </Button>

        <p className="text-[11px] text-neutral-600 flex items-center gap-1.5 px-1">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
          Your clinical details are never shared without your explicit consent.
        </p>
      </div>
    </MobileFrameShell>
  );
}
