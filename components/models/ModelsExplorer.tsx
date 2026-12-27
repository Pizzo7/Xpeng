"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ModelCard } from "@/components/models/ModelCard";
import { SlideIn } from "@/components/motion";
import { models } from "@/lib/data";
import { moveTabIndex } from "@/lib/keyboard";
import { sideFor } from "@/lib/slide";

const inCategory = (id: string) =>
  id === "all" ? models.models : models.models.filter((model) => model.category === id);

/** Title, body type filter and the model cards. */
export function ModelsExplorer() {
  const wanted = useSearchParams().get("category");
  const [active, setActive] = useState(
    models.categories.some((category) => category.id === wanted) && wanted ? wanted : "all",
  );

  const [lead, ...rest] = inCategory(active);

  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SlideIn from="left">
          <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">Find the one for you</h2>
          <p className="mt-2 text-[15px] text-[#0e0e0c]/65">Six electric models, from a compact coupe SUV to a seven-seat family car.</p>
        </SlideIn>
        <SlideIn from="right">
          <div role="tablist" aria-label="Body type" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {models.categories.map((category, index) => {
              const selected = category.id === active;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(category.id)}
                  onKeyDown={(event) => {
                    const next = moveTabIndex(event.key, index, models.categories.length);
                    const target = next === null ? undefined : models.categories[next];
                    if (next === null || !target) return;
                    event.preventDefault();
                    setActive(target.id);
                    event.currentTarget.parentElement
                      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                      [next]?.focus();
                  }}
                  className={[
                    "h-10 shrink-0 rounded-[2px] border px-5 text-[13px] font-semibold transition-colors",
                    selected
                      ? "border-[#0e0e0c] bg-[#0e0e0c] text-white"
                      : "border-black/15 bg-white text-mist hover:border-[#0e0e0c]",
                  ].join(" ")}
                >
                  {category.label}
                  <span className={`ml-1.5 font-normal ${selected ? "text-white/70" : "text-[#0e0e0c]/50"}`}>{inCategory(category.id).length}</span>
                </button>
              );
            })}
          </div>
        </SlideIn>
      </div>

      <div key={active} className="mt-6 grid gap-5 sm:mt-7 md:grid-cols-6">
        {lead ? (
          <SlideIn from="left" className="md:col-span-6">
            <ModelCard model={lead} wide />
          </SlideIn>
        ) : null}
        {rest.map((model, index) => {
          // Five cards sit as two large and three smaller. Three fill one row.
          const large = rest.length === 5 && index < 2;
          const from = large ? sideFor(index, 2) : sideFor(rest.length === 5 ? index - 2 : index, 3);
          return (
            <SlideIn key={model.id} from={from} className={large ? "md:col-span-3" : "md:col-span-3 lg:col-span-2"}>
              <ModelCard model={model} />
            </SlideIn>
          );
        })}
      </div>
    </div>
  );
}
