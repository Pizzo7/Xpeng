"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { m } from "framer-motion";
import { FadeIn } from "@/components/model/Motion";
import { models } from "@/lib/data";
import { moveTabIndex } from "@/lib/keyboard";

/**
 * "Find your ideal XPENG" — pill tabs, big model image with a faded name
 * behind it, tagline and an outlined button (same layout as xpeng.com).
 */
export function ModelFinder() {
  const list = models.models;
  const [activeId, setActiveId] = useState(list[0]?.id ?? "gx");
  const active = list.find((model) => model.id === activeId) ?? list[0];
  if (!active) return null;

  return (
    <section className="section-gap overflow-hidden bg-[#f4f3f0]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <FadeIn x={-1}>
        <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">
          Find Your Ideal XPENG
        </h2>
        <p className="mt-2 text-sm text-mist/60">Pick your shape.</p>
        </FadeIn>

        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Model picker"
        >
          {list.map((model, index) => {
            const selected = model.id === active.id;
            return (
              <button
                key={model.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(model.id)}
                onKeyDown={(event) => {
                  const next = moveTabIndex(event.key, index, list.length);
                  if (next === null) return;
                  event.preventDefault();
                  const target = list[next];
                  if (target) setActiveId(target.id);
                  event.currentTarget.parentElement
                    ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                    [next]?.focus();
                }}
                className={[
                  "h-9 cursor-pointer rounded-[2px] border px-5 text-xs font-semibold tracking-[0.04em] transition-colors",
                  selected
                    ? "border-mist bg-mist text-white"
                    : "border-black/10 bg-white text-mist hover:border-mist",
                ].join(" ")}
              >
                {model.name}
              </button>
            );
          })}
        </div>

        <div className="relative mx-auto mt-6 aspect-[1100/370] w-full max-w-[1000px]">
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[clamp(6rem,24vw,18rem)] xl:-left-32 font-semibold italic leading-none tracking-[-0.04em] text-black/[0.06]"
          >
            {active.name}
          </span>
          <m.div
            key={active.id}
            className="absolute inset-0"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
          <Image
            src={`/models/finder/${active.id}.webp`}
            alt={`${active.fullName} preview`}
            fill
            quality={85}
            sizes="(min-width: 1152px) 1000px, 100vw"
            className="object-contain"
          />
          </m.div>
        </div>

        <div className="text-center">
        <p className="mt-4 text-[10px] uppercase tracking-[0.14em] text-mist/40">
          {active.variant ?? ""}
        </p>
        <p className="mt-2 text-sm text-mist">{active.tagline}</p>
        <Link
          href={active.href}
          className="mt-4 inline-flex h-9 items-center rounded-[3px] border border-mist px-6 text-xs font-semibold tracking-[0.04em] text-mist transition-colors hover:bg-mist hover:text-white"
        >
          Explore {active.name}
        </Link>
        <div className="mt-4">
          <Link
            href="/models"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6d9427] hover:underline"
          >
            View full lineup
          </Link>
        </div>
        </div>
      </div>
    </section>
  );
}
