import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { SAMPLE_AFRH_CLINICS } from "../../../content/siteData";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  MapPin,
  Stethoscope,
} from "lucide-react";

export default function ClinicProfilePage() {
  const screen = getScreenByRoute("/clinics/profile/");
  const clinic = SAMPLE_AFRH_CLINICS[0];

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <div className="rounded-3xl bg-navy-900 text-neutral-0 p-4 space-y-2.5 shadow-md">
          <div className="flex items-center justify-between">
            <Badge tone="success" size="sm" icon={<Building2 className="w-3 h-3" />}>
              Node 22 Â· Pre-Qualified AFRH
            </Badge>
            <span className="text-[11px] text-gold-300 font-semibold">
              Sample Provider
            </span>
          </div>
          <h1 className="font-display text-xl font-semibold">{clinic.name}</h1>
          <p className="text-xs text-teal-300 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" /> {clinic.city}, {clinic.state}
          </p>
        </div>

        <Card variant="base" padding="sm" className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold text-navy-900">
                {clinic.medicalDirector}
              </p>
              <p className="text-[11px] text-neutral-600">
                Lead Fertility Specialist &amp; Medical Director
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-neutral-200 space-y-1.5 text-xs text-neutral-700">
            <p className="font-bold text-navy-900 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-gold-600" />
              Accredited Clinical Capabilities
            </p>
            {clinic.specialties.map((sp) => (
              <div key={sp} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                <span>{sp}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="warm" padding="sm" className="text-xs text-neutral-800 space-y-1">
          <p className="font-bold text-navy-900">Clinical Boundary Notice</p>
          <p>
            Clinical assessments, diagnostic investigations, and treatment
            protocols remain 100% with {clinic.name}.
          </p>
        </Card>

        <Button
          variant="accent"
          size="lg"
          fullWidth
          href="/clinics/book/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          Book Consultation
        </Button>
      </div>
    </MobileFrameShell>
  );
}
