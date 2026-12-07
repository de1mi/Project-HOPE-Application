import React from "react";
import Link from "next/link";
import { ChevronLeft, History, RotateCcw } from "lucide-react";

export function FintechHeader({
  title,
  backHref,
  onReset,
  historyHref,
}: {
  title: string;
  backHref: string;
  onReset?: () => void;
  historyHref?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2 pb-2">
      <div className="flex items-center gap-1.5 min-w-0 -ml-2">
        <Link
          href={backHref}
          aria-label="Go back"
          className="w-9 h-9 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-50 active:scale-95 transition-all shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <h1 className="font-display text-[18px] font-semibold tracking-tight text-navy-900 truncate">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset values"
            className="w-8 h-8 rounded-lg border border-navy-200 bg-neutral-0 text-navy-800 hover:bg-navy-50 flex items-center justify-center transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
        {historyHref && (
          <Link
            href={historyHref}
            aria-label="View timeline or history"
            className="w-8 h-8 rounded-lg border border-navy-200 bg-neutral-0 text-navy-800 hover:bg-navy-50 flex items-center justify-center transition-colors"
          >
            <History className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="p-1 rounded-full border border-navy-200 bg-navy-50/70 grid grid-cols-2 gap-1">
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={[
              "py-2 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer truncate",
              active
                ? "bg-navy-800 text-neutral-0 shadow-xs"
                : "text-navy-800 hover:bg-neutral-0/60",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function OutlinedField({
  label,
  value,
  onChange,
  readOnly = false,
  inputMode,
  prefix,
  suffix,
  badgeText,
  placeholder,
}: {
  label: string;
  value: string;
  onChange?: (val: string) => void;
  readOnly?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  prefix?: string;
  suffix?: string;
  badgeText?: string;
  placeholder?: string;
}) {
  return (
    <div className="relative rounded-xl border border-neutral-300 bg-neutral-0 px-3.5 py-2.5 focus-within:border-navy-800 transition-colors">
      <span className="absolute -top-2 left-3 px-1 bg-neutral-0 text-[10px] font-semibold text-neutral-600 leading-none">
        {label}
      </span>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 min-w-0 flex-1">
          {prefix && (
            <span className="text-[13px] font-semibold text-neutral-600 shrink-0">
              {prefix}
            </span>
          )}
          <input
            type="text"
            inputMode={inputMode}
            value={value}
            readOnly={readOnly}
            placeholder={placeholder}
            onChange={onChange ? (e) => onChange(e.target.value) : undefined}
            className={[
              "w-full bg-transparent text-[14px] font-bold text-navy-900 tabular-nums focus:outline-none truncate",
              readOnly ? "cursor-default" : "",
            ].join(" ")}
          />
          {suffix && (
            <span className="text-[12px] font-semibold text-neutral-500 shrink-0">
              {suffix}
            </span>
          )}
        </div>
        {badgeText && (
          <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[10px] font-bold shrink-0">
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );
}

export interface MetricItem {
  value: string;
  label: string;
  tone?: "positive" | "default" | "accent" | "warm";
}

export function ResultMetricCard({
  header,
  tone = "info",
  rows,
}: {
  header: string;
  tone?: "info" | "warm";
  rows: MetricItem[][];
}) {
  const toneClass: Record<NonNullable<MetricItem["tone"]>, string> = {
    positive: "text-success-600",
    default: "text-navy-900",
    accent: "text-teal-700",
    warm: "text-gold-700",
  };

  return (
    <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 shadow-[0_6px_22px_rgba(8,17,97,0.06)] p-3 space-y-3">
      <div
        className={[
          "rounded-xl py-2 px-3 text-center text-xs font-bold",
          tone === "warm"
            ? "bg-gold-50 text-gold-800"
            : "bg-navy-50 text-navy-800",
        ].join(" ")}
      >
        {header}
      </div>

      <div className="divide-y divide-neutral-100 space-y-2.5">
        {rows.map((cols, rIdx) => (
          <div
            key={rIdx}
            className={`grid grid-cols-3 divide-x divide-neutral-100 ${
              rIdx > 0 ? "pt-2.5" : ""
            }`}
          >
            {cols.map((m) => (
              <div key={m.label} className="px-1.5 text-center min-w-0">
                <p
                  className={`text-[13px] font-extrabold tabular-nums truncate ${
                    toneClass[m.tone ?? "default"]
                  }`}
                >
                  {m.value}
                </p>
                <p className="text-[10px] font-medium text-neutral-500 mt-0.5 truncate">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
