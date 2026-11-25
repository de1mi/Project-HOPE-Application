import React from "react";

export type BadgeTone =
  | "neutral"
  | "info"
  | "accent"
  | "pending"
  | "success"
  | "hope"
  | "danger";

export interface BadgeProps {
  tone?: BadgeTone;
  size?: "sm" | "md";
  dot?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-neutral-100 text-neutral-800 border-neutral-200",
  info: "bg-navy-50 text-navy-800 border-navy-200",
  accent: "bg-teal-50 text-teal-800 border-teal-200",
  pending: "bg-warning-50 text-warning-700 border-warning-200",
  success: "bg-success-50 text-success-700 border-success-200",
  hope: "bg-gold-50 text-gold-800 border-gold-200",
  danger: "bg-danger-50 text-danger-700 border-danger-200",
};

const dotClasses: Record<BadgeTone, string> = {
  neutral: "bg-neutral-600",
  info: "bg-navy-800",
  accent: "bg-teal-600",
  pending: "bg-warning-600",
  success: "bg-success-600",
  hope: "bg-gold-500",
  danger: "bg-danger-600",
};

export function Badge({
  tone = "info",
  size = "md",
  dot = false,
  icon,
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center font-semibold rounded-full border leading-tight whitespace-nowrap",
        size === "sm"
          ? "py-1 px-2.5 text-[11px] gap-1"
          : "py-1.5 px-3 text-xs gap-1.5",
        toneClasses[tone],
        className,
      ].join(" ")}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClasses[tone]}`}
          aria-hidden="true"
        />
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
