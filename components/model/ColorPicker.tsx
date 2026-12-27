"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";

interface Option {
  name: string;
  src: string;
}

/** Pick a colour (or trim) and see it in a large image. */
export function ColorPicker({
  title,
  options,
  contain = true,
}: {
  title: string;
  options: Option[];
  contain?: boolean;
}) {
  const [active, setActive] = useState(0);
  const current = options[active] ?? options[0];
  if (!current) return null;

  return (
    <div className="text-center">
      <h2 className="font-display text-3xl text-mist sm:text-[38px]">{title}</h2>
      <div className="relative mx-auto mt-6 h-[min(60vw,440px)] max-w-5xl">
        <AnimatePresence mode="wait">
          <m.div
            key={current.src}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Image
              src={current.src}
              alt={current.name}
              fill
              sizes="(min-width: 1024px) 960px, 100vw"
              className={contain ? "object-contain" : "object-cover"}
            />
          </m.div>
        </AnimatePresence>
      </div>
      <p className="mt-3 text-sm font-semibold text-mist">{current.name}</p>
      <div
        className="mt-4 flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label={title}
      >
        {options.map((option, index) => (
          <button
            key={option.name}
            type="button"
            role="tab"
            aria-selected={index === active}
            onClick={() => setActive(index)}
            className={[
              "h-8 rounded-[3px] border px-4 text-xs font-semibold tracking-[0.04em] transition-colors",
              index === active
                ? "border-mist bg-mist text-white"
                : "border-black/25 text-mist hover:border-mist",
            ].join(" ")}
          >
            {option.name}
          </button>
        ))}
      </div>
    </div>
  );
}
