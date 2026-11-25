import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  errorText?: string;
  optional?: boolean;
  prefixText?: string;
}

export function Input({
  label,
  helperText,
  errorText,
  optional = false,
  prefixText,
  id,
  className = "",
  ...props
}: InputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const descId = `${inputId}-desc`;
  const hasError = Boolean(errorText);

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="text-xs sm:text-sm font-semibold text-navy-900 flex items-center justify-between gap-2"
      >
        <span>{label}</span>
        {optional && (
          <span className="text-xs font-normal text-neutral-600">(optional)</span>
        )}
      </label>

      <div
        className={[
          "flex items-center w-full h-12 rounded-xl bg-neutral-0 border-[1.5px] overflow-hidden transition-colors focus-within:ring-2 focus-within:ring-teal-600/20",
          hasError
            ? "border-danger-600 focus-within:border-danger-600"
            : "border-neutral-400 hover:border-neutral-700 focus-within:border-teal-600",
        ].join(" ")}
      >
        {prefixText && (
          <span className="h-full px-3.5 bg-neutral-50 border-r border-neutral-200 flex items-center text-sm font-bold text-navy-900 select-none shrink-0">
            {prefixText}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={hasError}
          aria-describedby={helperText || errorText ? descId : undefined}
          className="w-full h-full px-3.5 bg-transparent text-sm sm:text-base text-neutral-900 focus:outline-none focus:shadow-none disabled:bg-neutral-100 disabled:text-neutral-500"
          {...props}
        />
      </div>

      {(errorText || helperText) && (
        <p
          id={descId}
          className={`text-xs leading-relaxed ${
            hasError ? "text-danger-700 font-medium" : "text-neutral-600"
          }`}
        >
          {errorText ?? helperText}
        </p>
      )}
    </div>
  );
}
