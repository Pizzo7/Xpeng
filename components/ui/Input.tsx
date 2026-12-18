import type { InputHTMLAttributes } from "react";
import { forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, error, id, className = "", ...props }, ref) {
    const inputId = id ?? props.name;
    return (
      <div className="space-y-1.5">
        <label
          htmlFor={inputId}
          className="block text-sm font-medium tracking-wide text-mist"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={[
            "w-full rounded-md border bg-white px-4 py-2.5 text-[15px] text-mist placeholder:text-silver-dark shadow-[0_1px_0_rgba(0,0,0,0.03)] transition focus:outline-none focus:ring-2 focus:ring-mist/15",
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-400/20"
              : "border-[#d6d6d2] hover:border-[#b4b4af] focus:border-mist",
            className,
          ].join(" ")}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error ? (
          <p id={`${inputId}-error`} className="text-sm text-red-500" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
