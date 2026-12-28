import type { SelectHTMLAttributes } from "react";
import { forwardRef } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { label, error, id, options, placeholder, className = "", ...props },
    ref,
  ) {
    const selectId = id ?? props.name;
    return (
      <div className="space-y-1.5">
        <label
          htmlFor={selectId}
          className="block text-sm font-medium tracking-wide text-mist"
        >
          {label}
        </label>
        <div className="relative">
        <select
          ref={ref}
          id={selectId}
          className={[
            "w-full scroll-mt-28 appearance-none pr-11 rounded-md border bg-white px-4 py-2.5 text-base sm:text-[15px] text-mist placeholder:text-placeholder shadow-[0_1px_0_rgba(0,0,0,0.03)] transition focus:outline-none focus:ring-2 focus:ring-mist/15",
            error
              ? "border-red-600 focus:border-red-600 focus:ring-red-400/20"
              : "border-line hover:border-line-strong focus:border-mist",
            className,
          ].join(" ")}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${selectId}-error` : undefined}
          {...props}
        >
          {placeholder ? (
            <option value="">{placeholder}</option>
          ) : null}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <svg
          viewBox="0 0 20 20"
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-dim"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 8l5 5 5-5" />
        </svg>
        </div>
        {error ? (
          <p
            id={`${selectId}-error`}
            className="text-sm text-red-700"
            role="alert"
          >
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
