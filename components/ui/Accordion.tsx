"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { durations, easeOut, pressPresets, transitions } from "@/lib/motion";

interface AccordionItem {
  q: string;
  a: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

/**
 * FAQ accordion with smooth height open/close.
 * Height is the one allowed layout animation here.
 */
export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={item.q}>
            <h3>
              <m.button
                id={buttonId}
                type="button"
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-mist transition-colors hover:text-mist"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                whileTap={pressPresets.icon.whileTap}
                transition={transitions.button}
              >
                <span className="text-base font-semibold sm:text-lg">
                  {item.q}
                </span>
                <span
                  className="shrink-0 text-xl leading-none text-mist"
                  aria-hidden
                >
                  {isOpen ? "−" : "+"}
                </span>
              </m.button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: durations.fast, ease: easeOut }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-[#0e0e0c]/65">{item.a}</p>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
