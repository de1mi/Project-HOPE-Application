import React from "react";
import Link from "next/link";

export type ButtonVariant =
  | "primary"
  | "accent"
  | "secondary"
  | "soft"
  | "tertiary"
  | "destructive"
  | "on-dark-primary"
  | "on-dark-outline";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  fullWidth?: boolean;
  loading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-navy-900 text-neutral-0 hover:bg-navy-800 active:bg-navy-950 shadow-xs",
  accent:
    "bg-teal-400 text-navy-900 hover:bg-teal-300 active:bg-teal-500 shadow-xs font-semibold",
  secondary:
    "bg-transparent text-navy-900 border-[1.5px] border-navy-900 hover:bg-navy-50 active:bg-navy-100",
  soft:
    "bg-neutral-100 text-navy-900 hover:bg-navy-50 active:bg-navy-100",
  tertiary:
    "bg-transparent text-navy-900 hover:bg-navy-50 active:bg-navy-100",
  destructive:
    "bg-danger-600 text-neutral-0 hover:bg-danger-700 active:bg-danger-800 shadow-xs",
  "on-dark-primary":
    "bg-neutral-0 text-navy-900 hover:bg-navy-50 active:bg-navy-100 shadow-xs",
  "on-dark-outline":
    "bg-transparent text-neutral-0 border-[1.5px] border-neutral-0/80 hover:bg-neutral-0/10 active:bg-neutral-0/15",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-9 px-4 py-1.5 text-xs gap-1.5",
  md: "min-h-11 px-5 py-2 text-sm gap-2",
  lg: "min-h-[50px] px-6 py-2.5 text-sm md:text-base gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  fullWidth = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const baseClasses = [
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-150 select-none text-center leading-snug whitespace-nowrap",
    "active:scale-[0.98]",
    sizeClasses[size],
    isDisabled
      ? "bg-neutral-100 text-neutral-500 border-transparent shadow-none cursor-not-allowed pointer-events-none"
      : variantClasses[variant],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {loading ? (
        <span
          className="inline-block w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin shrink-0"
          aria-hidden="true"
        />
      ) : (
        leadingIcon && <span className="shrink-0">{leadingIcon}</span>
      )}
      <span className="truncate">{children}</span>
      {!loading && trailingIcon && <span className="shrink-0">{trailingIcon}</span>}
    </>
  );

  if (href && !isDisabled) {
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
      className={baseClasses}
      {...props}
    >
      {content}
    </button>
  );
}
