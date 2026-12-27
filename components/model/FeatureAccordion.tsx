"use client";

import { useState } from "react";
import { MediaFrame } from "@/components/model/MediaFrame";
import type { FeatureItem } from "@/lib/pages";

/** Side-by-side panels: the open one is wide, the others are narrow strips. */
export function FeatureAccordion({ id, items }: { id: string; items: (FeatureItem & { label: string })[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-2 sm:h-[min(62vh,520px)] sm:flex-row">
      {items.map((item, index) => {
        const open = index === active;
        return (
          <button
            key={item.title}
            type="button"
            aria-expanded={open}
            onClick={() => setActive(index)}
            className={[
              "group relative overflow-hidden rounded-[2px] bg-[#0e0e0c] text-left transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:h-full sm:min-w-[72px] sm:basis-0",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e0e0c]",
              open ? "h-[300px] sm:grow-[7]" : "h-14 sm:grow",
            ].join(" ")}
          >
            <MediaFrame
              id={id}
              media={{ image: item.image }}
              sizes="(min-width: 640px) 1100px, 160vw"
              className={`transition-[opacity,transform] duration-700 ${open ? "opacity-100" : "opacity-60 group-hover:opacity-80"}`}
            />
            <span aria-hidden className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-opacity duration-500 ${open ? "" : "opacity-60"}`} />
            {/* Closed: label only */}
            <span
              aria-hidden={open}
              className={`absolute inset-0 flex items-center px-5 text-xs font-semibold tracking-[0.08em] text-white transition-opacity duration-300 sm:items-end sm:justify-center sm:px-0 sm:pb-6 ${open ? "opacity-0" : "opacity-100 delay-200"}`}
            >
              <span className="sm:rotate-180 sm:[writing-mode:vertical-rl]">{item.label}</span>
            </span>
            {/* Open: full text */}
            <span
              aria-hidden={!open}
              className={`absolute bottom-0 left-0 w-full max-w-[560px] p-5 text-white transition-opacity duration-500 sm:w-[min(560px,60vw)] sm:p-7 ${open ? "opacity-100 delay-300" : "opacity-0"}`}
            >
              <span className="block text-xs font-semibold tracking-[0.08em] text-[#b7dc68]">{item.label}</span>
              <span className="mt-1.5 block text-lg font-semibold sm:text-xl">{item.title}</span>
              <span className="mt-1 block text-[13px] leading-relaxed text-white/85 sm:text-sm">{item.body}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
