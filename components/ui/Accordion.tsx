"use client";

import { useState } from "react";

interface AccordionItem {
  q: string;
  a: string;
}

/** Questions with answers that open and close smoothly (.fold in globals.css). */
export function Accordion({ items }: { items: AccordionItem[] }) {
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
              <button
                id={buttonId}
                type="button"
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-mist transition-colors hover:text-mist"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="text-base font-semibold sm:text-lg">{item.q}</span>
                <span className="shrink-0 text-xl leading-none text-mist" aria-hidden>
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className="fold"
              data-open={isOpen}
            >
              <div>
                <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-mist/65">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
