import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import {
  ArrowRight,
  HeartHandshake,
  Mail,
  MessageCircleHeart,
  Phone,
} from "lucide-react";

export default function HomeConciergePage() {
  const screen = getScreenByRoute("/home/concierge/");

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <Card variant="warm" padding="md" className="space-y-3">
          <Badge tone="hope" size="sm" icon={<HeartHandshake className="w-3.5 h-3.5" />}>
            Vestitude Care Concierge
          </Badge>
          <h1 className="font-display text-2xl font-semibold text-navy-900">
            Empathetic guidance at every step.
          </h1>
          <p className="text-xs text-neutral-700 leading-relaxed">
            Our patient support coordinators assist you with choosing an AFRH
            hospital, verifying your quotation, or navigating co-borrower
            remediation options.
          </p>
        </Card>

        <div className="space-y-2.5">
          <Card variant="base" padding="sm" className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <MessageCircleHeart className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold text-navy-900">
                Live In-App Concierge Chat
              </p>
              <p className="text-[11px] text-neutral-600">
                Typical response under 5 minutes
              </p>
            </div>
          </Card>

          <Card variant="base" padding="sm" className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold text-navy-900">
                Dedicated Patient Hotline
              </p>
              <p className="text-[11px] text-neutral-600">
                +234 (0) 800 PROJECT HOPE (Sample)
              </p>
            </div>
          </Card>

          <Card variant="base" padding="sm" className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gold-50 text-gold-700 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold text-navy-900">
                Confidential Concierge Email
              </p>
              <p className="text-[11px] text-neutral-600">
                projecthope@vestitudepartnersltd.com
              </p>
            </div>
          </Card>
        </div>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          href="/clinics/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          Proceed to Hub 2: Clinics &amp; Assessment
        </Button>
      </div>
    </MobileFrameShell>
  );
}
