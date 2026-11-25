import React from "react";
import { MobileFrameShell } from "../../components/shell/MobileFrameShell";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { JourneyTracker } from "../../components/patterns/JourneyTracker";

export default function AppDesignSystemPage() {
  return (
    <MobileFrameShell>
      <div className="space-y-5">
        <div className="rounded-2xl bg-[image:var(--gradient-hope)] text-neutral-0 p-4 space-y-2">
          <Badge tone="hope" size="sm">
            Mobile Design System v1.0.0
          </Badge>
          <h1 className="font-display text-xl font-semibold">
            Vestitude Mobile Tokens
          </h1>
          <p className="text-xs text-navy-100">
            390 × 844 viewport · 48px touch targets · Navy #081161, Teal
            #04C5C4, Ink #1A1A1A, Hope Gold #D9A133.
          </p>
        </div>

        <Card variant="base" padding="sm" className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-navy-900">
            Mobile Buttons (52px lg &amp; 44px md)
          </h2>
          <Button variant="primary" size="lg" fullWidth>
            Primary Sticky Action (52px)
          </Button>
          <Button variant="accent" size="lg" fullWidth>
            Accent CTA (Navy on Teal 7.75:1)
          </Button>
          <Button variant="secondary" size="md" fullWidth>
            Secondary Outline Action
          </Button>
        </Card>

        <Card variant="base" padding="sm" className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-navy-900">
            Status &amp; Milestone Badges
          </h2>
          <div className="flex flex-wrap gap-2">
            <Badge tone="info" size="sm" dot>
              1. Enrolled
            </Badge>
            <Badge tone="accent" size="sm" dot>
              2. Assessed
            </Badge>
            <Badge tone="pending" size="sm" dot>
              3. Underwriting
            </Badge>
            <Badge tone="success" size="sm" dot>
              4. Controlled Escrow
            </Badge>
            <Badge tone="neutral" size="sm" dot>
              Re-Apply Options
            </Badge>
          </div>
        </Card>

        <Card variant="base" padding="sm" className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-navy-900">
            Mobile Form Controls (≥ 16px text)
          </h2>
          <Input
            label="Enrollee ID"
            defaultValue="HOPE-2026-00142"
            helperText="Presented at pre-qualified AFRH clinics."
          />
          <Input
            label="Treatment quotation amount"
            prefixText="₦"
            defaultValue="3,450,000"
          />
        </Card>

        <Card variant="base" padding="sm" className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-navy-900">
            Vertical 5-Stage Programme Stepper
          </h2>
          <JourneyTracker currentStage={3} orientation="vertical" />
        </Card>
      </div>
    </MobileFrameShell>
  );
}
