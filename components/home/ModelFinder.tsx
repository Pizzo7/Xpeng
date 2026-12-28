"use client";

import Photo from "@/components/ui/Photo";
import Link from "next/link";
import { useState } from "react";
import { SlideIn } from "@/components/motion/SlideIn";
import { models } from "@/lib/data";
import { moveTabIndex } from "@/lib/keyboard";
import type { TextBlock } from "@/lib/types";

/**
 * Model picker: pill tabs, big model image with a faded name
 * behind it, tagline and an outlined button.
 */
export function ModelFinder({ title, body }: TextBlock) {
  const list = models.models;
  const [activeId, setActiveId] = useState(list[0]?.id);
  const active = list.find((model) => model.id === activeId) ?? list[0];
  if (!active) return null;

  return (
    <section className="section-gap overflow-hidden bg-panel-warm">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <SlideIn from="left">
        <h2 className="title-section text-mist">
          {title}
        </h2>
        <p className="mt-2 text-sm text-mist/60">{body}</p>
        </SlideIn>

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
                className="btn-tab"
              >
                {model.name}
              </button>
            );
          })}
        </div>

        <div className="relative mx-auto mt-6 aspect-[1100/370] w-full max-w-[1000px]">
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[clamp(6rem,24vw,18rem)] xl:-left-32 model-mark"
          >
            {active.name}
          </span>
          <div key={active.id} className="fade-from-side absolute inset-0">
          <Photo
            src={`/models/finder/${active.id}.webp`}
            alt={`${active.fullName} preview`}
            fill
            sizes="(min-width: 1152px) 1000px, 100vw"
            className="object-contain"
          />
          </div>
        </div>

        <div className="text-center">
        <p className="mt-4 text-[10px] uppercase tracking-[0.14em] text-mist/40">
          {active.variant ?? ""}
        </p>
        <p className="mt-2 text-sm text-mist">{active.tagline}</p>
        <Link
          href={active.href}
          className="btn btn-line mt-4"
        >
          Explore {active.name}
        </Link>
        <div className="mt-4">
          <Link
            href="/models"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline"
          >
            View full lineup
          </Link>
        </div>
        </div>
      </div>
    </section>
  );
}
