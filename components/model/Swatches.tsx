"use client";

import { moveTabIndex } from "@/lib/keyboard";
import type { Swatch } from "@/lib/pages";

/** Colour dots. The chosen one opens into a pill with its name, as on xpeng.com. */
export function Swatches({
  label,
  options,
  active,
  onChange,
}: {
  label: string;
  options: Swatch[];
  active: number;
  onChange: (index: number) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap items-center justify-center gap-2">
      {options.map((option, index) => {
        const selected = index === active;
        const [first, second = first] = option.hex;
        return (
          <button
            key={option.name}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.name}
            title={option.name}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(index)}
            onKeyDown={(event) => {
              const next = moveTabIndex(event.key, index, options.length);
              if (next === null) return;
              event.preventDefault();
              onChange(next);
              event.currentTarget.parentElement
                ?.querySelectorAll<HTMLButtonElement>('[role="radio"]')
                [next]?.focus();
            }}
            className={[
              "flex h-9 min-w-9 items-center justify-center rounded-full transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e0e0c]",
              selected ? "bg-[#f0efec] pl-2 pr-3.5" : "hover:bg-[#f0efec]",
            ].join(" ")}
          >
            <span
              aria-hidden
              className="h-[22px] w-[22px] shrink-0 rounded-full shadow-[inset_0_-3px_6px_rgba(0,0,0,0.25),inset_0_2px_4px_rgba(255,255,255,0.45),0_0_0_1px_rgba(14,14,12,0.14)]"
              style={{ background: `linear-gradient(to bottom, ${first} 50%, ${second} 50%)` }}
            />
            {selected ? (
              <span className="ml-2 whitespace-nowrap text-[13px] font-medium text-[#0e0e0c]">
                {option.name}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
