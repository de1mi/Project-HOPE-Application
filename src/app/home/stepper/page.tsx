"use client";

import React, { useState } from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { JourneyTracker } from "../../../components/patterns/JourneyTracker";
import { ArrowRight } from "lucide-react";

export default function HomeStepperPage() {
  const screen = getScreenByRoute("/home/stepper/");
  const [stage, setStage] = useState<number>(3);

  return (
    <MobileFrameShell screen={screen}>
      <div className="space-y-4">
        <Card variant="base" padding="sm" className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge tone="info" size="sm">
              Figma Nodes 9â€“14 Â· 5-Stage Journey
            </Badge>
            <span className="text-xs font-bold text-navy-900">
              Stage {stage} of 5
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setStage(n)}
                className={`py-1.5 rounded-xl text-xs font-bold border ${
                  stage === n
                    ? "bg-navy-900 text-neutral-0 border-navy-900"
                    : "bg-neutral-50 text-neutral-700 border-neutral-200"
                }`}
              >
                #{n}
              </button>
            ))}
          </div>

          <JourneyTracker currentStage={stage} orientation="vertical" />
        </Card>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          href="/home/calculator/"
          trailingIcon={<ArrowRight className="w-4 h-4" />}
        >
          Open Loan Calculator
        </Button>
      </div>
    </MobileFrameShell>
  );
}
