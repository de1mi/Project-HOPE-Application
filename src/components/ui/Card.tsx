import React from "react";

export type CardVariant =
  | "base"
  | "muted"
  | "warm"
  | "accent"
  | "highlight"
  | "celebration";

export interface CardProps {
  variant?: CardVariant;
  padding?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<CardVariant, string> = {
  base: "bg-neutral-0 border border-neutral-200 shadow-sm text-neutral-900",
  muted: "bg-neutral-50 border border-neutral-200 text-neutral-900",
  warm: "bg-gold-50 border border-gold-200 text-neutral-900",
  accent: "bg-teal-50 border border-teal-200 text-neutral-900",
  highlight:
    "bg-[image:var(--gradient-hope)] text-neutral-0 border border-navy-800 shadow-md",
  celebration:
    "bg-gold-50 border-2 border-gold-300 shadow-sm text-neutral-900",
};

const paddingClasses = {
  sm: "p-4 rounded-2xl",
  md: "p-6 rounded-3xl",
  lg: "p-8 rounded-3xl",
};

export function Card({
  variant = "base",
  padding = "md",
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={[variantClasses[variant], paddingClasses[padding], className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
