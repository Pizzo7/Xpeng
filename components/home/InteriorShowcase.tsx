"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { m } from "framer-motion";
import { FadeIn } from "@/components/model/Motion";
import { moveTabIndex } from "@/lib/keyboard";

interface Shot {
  image: string;
  label: string;
}
interface Interior {
  id: string;
  name: string;
  line: string;
  shots: [Shot, Shot, Shot];
}

const interiors: Interior[] = [
  {
    id: "gx",
    name: "GX",
    line: "A first-class cabin with six seats and a starry skyline theme.",
    shots: [
      { image: "cabin", label: "Panoramic front cabin" },
      { image: "starry", label: "Starry skyline lighting" },
      { image: "rear-cabin", label: "Second-row comfort" },
    ],
  },
  {
    id: "g9",
    name: "G9",
    line: "Nappa leather, dual displays and full-recline rear seats.",
    shots: [
      { image: "dash", label: "Dual-display cockpit" },
      { image: "cabin-white", label: "Light grey rear cabin" },
      { image: "rear-lounge", label: "Rear lounge" },
    ],
  },
  {
    id: "g7",
    name: "G7",
    line: "A bright, quiet cabin with generous space for five.",
    shots: [
      { image: "dash", label: "Clean, open cockpit" },
      { image: "sunroof", label: "Panoramic roof" },
      { image: "rear-console", label: "Rear phone charging" },
    ],
  },
  {
    id: "g6",
    name: "G6",
    line: "A light, airy lounge with a floating centre console.",
    shots: [
      { image: "cabin-front", label: "Front cabin" },
      { image: "cabin-2", label: "Panoramic glass roof" },
      { image: "cabin-top", label: "Room for five" },
    ],
  },
  {
    id: "x9",
    name: "X9",
    line: "Seven seats, a flat floor and space to stretch out.",
    shots: [
      { image: "lounge", label: "Family lounge" },
      { image: "recline", label: "Reclining rear seats" },
      { image: "rear-seats", label: "Easy second-row access" },
    ],
  },
  {
    id: "p7-plus",
    name: "P7+",
    line: "Soft materials and calm light in a spacious fastback.",
    shots: [
      { image: "screen", label: "Driver's cockpit" },
      { image: "recline", label: "Comfort front seats" },
      { image: "cabin-3", label: "Relaxed front cabin" },
    ],
  },
];

function Picture({
  id,
  shot,
  sizes,
  delay,
  className,
}: {
  id: string;
  shot: Shot;
  sizes: string;
  delay: number;
  className: string;
}) {
  return (
    <m.figure
      className={`group relative overflow-hidden rounded-[2px] bg-white/5 ${className}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      <Image
        src={`/models/${id}/${shot.image}.webp`}
        alt={shot.label}
        fill
        quality={85}
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-xs font-medium text-white sm:px-5 sm:pb-4 sm:text-[13px]">
        {shot.label}
      </figcaption>
    </m.figure>
  );
}

/** Dark gallery of every model's cabin, one tab per model. */
export function InteriorShowcase() {
  const [index, setIndex] = useState(0);
  const active = interiors[index] ?? interiors[0];
  if (!active) return null;

  return (
    <section className="section-gap bg-[#0e0e0c] px-5 text-white sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <FadeIn className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-3xl sm:text-[42px] sm:leading-tight">
              Step Inside
            </h2>
            <p className="mt-2 text-[15px] text-white/65">
              Explore the interior of every XPENG.
            </p>
          </div>
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Choose a model interior"
          >
            {interiors.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                tabIndex={i === index ? 0 : -1}
                onClick={() => setIndex(i)}
                onKeyDown={(event) => {
                  const next = moveTabIndex(event.key, i, interiors.length);
                  if (next === null) return;
                  event.preventDefault();
                  setIndex(next);
                  event.currentTarget.parentElement
                    ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                    [next]?.focus();
                }}
                className={[
                  "h-9 rounded-[2px] border px-5 text-xs font-semibold tracking-[0.04em] transition-colors",
                  i === index
                    ? "border-white bg-white text-[#0e0e0c]"
                    : "border-white/25 text-white hover:border-white",
                ].join(" ")}
              >
                {item.name}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn x={1}>
        <div
          key={active.id}
          role="tabpanel"
          aria-label={`${active.name} interior`}
          className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-4 lg:h-[540px] lg:grid-cols-3 lg:grid-rows-2"
        >
          <Picture
            id={active.id}
            shot={active.shots[0]}
            delay={0}
            sizes="(min-width: 1024px) 960px, 100vw"
            className="col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto"
          />
          <Picture
            id={active.id}
            shot={active.shots[1]}
            delay={0.08}
            sizes="(min-width: 1024px) 600px, 70vw"
            className="aspect-[4/3] lg:aspect-auto"
          />
          <Picture
            id={active.id}
            shot={active.shots[2]}
            delay={0.16}
            sizes="(min-width: 1024px) 600px, 70vw"
            className="aspect-[4/3] lg:aspect-auto"
          />
        </div>
        </FadeIn>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-white/80">{active.line}</p>
          <Link
            href={`/models/${active.id}`}
            className="inline-flex h-[34px] shrink-0 items-center self-start rounded-[3px] border border-white px-6 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#0e0e0c]"
          >
            Explore the {active.name}
          </Link>
        </div>
      </div>
    </section>
  );
}
