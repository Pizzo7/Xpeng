"use client";

import { useState } from "react";
import { SlideIn } from "@/components/motion/SlideIn";
import { whatsappLink } from "@/lib/data";
import { sideFor } from "@/lib/slide";
import type { ChargingPoint } from "@/lib/types";

/** Charging points with a city filter. */
export function ChargingPoints({ points }: { points: ChargingPoint[] }) {
  const [city, setCity] = useState("All");
  const cities = ["All", ...new Set(points.map((point) => point.city))];
  const shown = points.filter((point) => city === "All" || point.city === city);

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="City">
        {cities.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={city === name}
            onClick={() => setCity(name)}
            className={`h-10 rounded-[3px] border px-5 text-[13px] font-semibold transition-colors ${city === name ? "border-mist bg-mist text-white" : "border-black/20 text-mist hover:border-mist"}`}
          >
            {name}
          </button>
        ))}
      </div>
      <div key={city} className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {shown.map((point, index) => (
          <SlideIn key={point.id} from={sideFor(index, 3)} className="h-full">
            <article className="flex h-full flex-col rounded-[2px] border border-black/10 bg-ink-soft p-5 sm:p-6">
              <p className="text-[13px] font-semibold text-accent">{point.city}</p>
              <h3 className="mt-1 text-xl font-semibold text-mist">{point.name}</h3>
              <p className="mt-1.5 text-sm text-mist/65">{point.address}</p>
              <dl className="mt-4 divide-y divide-black/10 border-y border-black/10 text-sm">
                {[
                  ["Type", point.type],
                  ["Access", point.access],
                  ["Hours", point.hours],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-mist/65">{label}</dt>
                    <dd className="text-right font-medium text-mist">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[13px] leading-relaxed text-mist/65">{point.note}</p>
              <a
                href={whatsappLink(`Hello, is the ${point.name} charging point open, and which connectors does it have?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-4 text-[13px] font-semibold text-mist transition-colors hover:text-accent"
              >
                Confirm before you go <span aria-hidden>→</span>
              </a>
            </article>
          </SlideIn>
        ))}
      </div>
    </>
  );
}
