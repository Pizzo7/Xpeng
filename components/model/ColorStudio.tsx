"use client";

import Image from "next/image";
import { useState } from "react";
import { Swatches } from "@/components/model/Swatches";
import { SlideIn } from "@/components/motion/SlideIn";
import { modelImage, type ModelPageData } from "@/lib/pages";

/** The car in every colour, with its measurements on request. */
export function ColorStudio({ page }: { page: ModelPageData }) {
  const { title, body, colors, size } = page.studio;
  const [active, setActive] = useState(0);
  const [measured, setMeasured] = useState(false);

  return (
    <section id="colors" className="section-gap scroll-mt-[63px] overflow-hidden bg-white">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <SlideIn className="text-center">
          <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#0e0e0c]/65">{body}</p>
        </SlideIn>

        <SlideIn from="right" className="relative mx-auto mt-6 w-full max-w-[1080px] sm:mt-7">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-[6%] left-0 select-none whitespace-nowrap text-[clamp(5rem,20vw,16rem)] font-semibold italic leading-none tracking-[-0.04em] text-black/[0.05]"
          >
            {page.name}
          </span>
          <div className="relative aspect-[1800/605]">
            {colors.map((color, index) => (
              <Image
                key={color.name}
                src={modelImage(page.id, `studio/${color.image}`)}
                alt={index === active ? `${page.fullName} in ${color.name}` : ""}
                aria-hidden={index !== active}
                fill
                quality={85}
                sizes="(min-width: 1140px) 1080px, 100vw"
                className={`object-contain transition-opacity duration-500 ${index === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            {size ? (
              <div
                aria-hidden={!measured}
                className={`pointer-events-none absolute inset-0 text-[11px] font-medium text-[#0e0e0c] transition-opacity duration-500 sm:text-[13px] ${measured ? "opacity-100" : "opacity-0"}`}
              >
                {/* Height, right of the car */}
                <div className="absolute right-[4.5%] w-px bg-[#6d9427]" style={{ top: `${size.carTop}%`, bottom: "6.8%" }}>
                  <span className="absolute -left-1 top-0 h-px w-2 bg-[#6d9427]" />
                  <span className="absolute -left-1 bottom-0 h-px w-2 bg-[#6d9427]" />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap bg-white px-2">
                    {size.height}
                  </span>
                </div>
                {/* Length, under the car */}
                <div className="absolute left-[9.3%] right-[9.3%] top-full mt-1 h-px bg-[#6d9427]">
                  <span className="absolute -top-1 left-0 h-2 w-px bg-[#6d9427]" />
                  <span className="absolute -top-1 right-0 h-2 w-px bg-[#6d9427]" />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-white px-3">
                    {size.length}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </SlideIn>

        <div className="mt-9 flex flex-col items-center gap-3">
          {colors.length > 1 ? (
            <Swatches label={`${page.name} colours`} options={colors} active={active} onChange={setActive} />
          ) : (
            <p className="text-[13px] font-medium text-mist">{colors[0]?.name}</p>
          )}
          {size ? (
            <button
              type="button"
              aria-pressed={measured}
              onClick={() => setMeasured((value) => !value)}
              className="h-9 rounded-[3px] border border-black/20 px-5 text-xs font-semibold text-mist transition-colors hover:border-[#0e0e0c]"
            >
              {measured ? "Hide dimensions" : "Show dimensions"}
            </button>
          ) : null}
          {size && measured ? (
            <p className="text-[13px] text-[#0e0e0c]/65">Wheelbase {size.wheelbase}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
