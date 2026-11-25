import React from "react";
import { Check } from "lucide-react";

export interface JourneyStep {
  number: number;
  title: string;
  subtitle: string;
  actor?: string;
}

export const FIVE_STAGE_PROGRAMME_STEPPER: JourneyStep[] = [
  {
    number: 1,
    title: "1. Enrolled",
    subtitle: "Unique ID Active (HOPE-2026-XXXXX)",
    actor: "Enrollee & Vestitude KYC",
  },
  {
    number: 2,
    title: "2. Assessed",
    subtitle: "Itemised Hospital Quotation",
    actor: "Pre-Qualified AFRH Clinic",
  },
  {
    number: 3,
    title: "3. Underwritten",
    subtitle: "Bank Approved & Offer Signed",
    actor: "Partner Bank Underwriting",
  },
  {
    number: 4,
    title: "4. Disbursed",
    subtitle: "Controlled Account → Clinic Paid",
    actor: "Dual-Control Escrow Release",
  },
  {
    number: 5,
    title: "5. Repaying",
    subtitle: "Treatment Active & Direct Debit",
    actor: "4-Phase Care & Servicing",
  },
];

export interface JourneyTrackerProps {
  currentStage?: number; // 1..5
  steps?: JourneyStep[];
  orientation?: "horizontal" | "vertical";
}

export function JourneyTracker({
  currentStage = 3,
  steps = FIVE_STAGE_PROGRAMME_STEPPER,
  orientation = "horizontal",
}: JourneyTrackerProps) {
  if (orientation === "vertical") {
    return (
      <ol className="flex flex-col gap-4" aria-label="Programme journey progress">
        {steps.map((step, idx) => {
          const isCompleted = step.number < currentStage;
          const isCurrent = step.number === currentStage;
          const isLast = idx === steps.length - 1;

          return (
            <li
              key={step.number}
              aria-current={isCurrent ? "step" : undefined}
              className="relative flex items-start gap-3.5"
            >
              {!isLast && (
                <span
                  className={`absolute left-4 top-8 -bottom-4 w-0.5 ${
                    isCompleted ? "bg-teal-500" : "bg-neutral-200"
                  }`}
                  aria-hidden="true"
                />
              )}
              <span
                className={[
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10",
                  isCompleted
                    ? "bg-teal-500 text-neutral-0"
                    : isCurrent
                    ? "bg-navy-900 text-neutral-0 ring-4 ring-teal-100"
                    : "bg-neutral-100 text-neutral-600 border border-neutral-300",
                ].join(" ")}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : step.number}
              </span>
              <div className="pt-0.5">
                <p
                  className={`text-sm font-bold ${
                    isCurrent ? "text-navy-900" : "text-neutral-900"
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-xs text-neutral-700">{step.subtitle}</p>
                {step.actor && (
                  <p className="text-[11px] text-teal-700 font-medium mt-0.5">
                    {step.actor}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <ol
      className="grid grid-cols-1 md:grid-cols-5 gap-4"
      aria-label="Programme journey progress"
    >
      {steps.map((step) => {
        const isCompleted = step.number < currentStage;
        const isCurrent = step.number === currentStage;

        return (
          <li
            key={step.number}
            aria-current={isCurrent ? "step" : undefined}
            className={[
              "p-4 rounded-2xl border transition-all",
              isCurrent
                ? "bg-navy-50 border-2 border-navy-900 shadow-sm"
                : isCompleted
                ? "bg-teal-50/60 border-teal-200"
                : "bg-neutral-0 border-neutral-200",
            ].join(" ")}
          >
            <div className="flex items-center gap-2.5 mb-2">
              <span
                className={[
                  "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                  isCompleted
                    ? "bg-teal-500 text-neutral-0"
                    : isCurrent
                    ? "bg-navy-900 text-neutral-0"
                    : "bg-neutral-100 text-neutral-700",
                ].join(" ")}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : step.number}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {isCompleted ? "Completed" : isCurrent ? "Active Stage" : "Upcoming"}
              </span>
            </div>
            <p className="text-sm font-bold text-navy-900">{step.title}</p>
            <p className="text-xs text-neutral-700 mt-1">{step.subtitle}</p>
          </li>
        );
      })}
    </ol>
  );
}
