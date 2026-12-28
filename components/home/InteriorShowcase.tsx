"use client";

import Photo from "@/components/ui/Photo";
import Link from "next/link";
import { useState } from "react";
import { SlideIn } from "@/components/motion/SlideIn";
import { getModel } from "@/lib/data";
import { moveTabIndex } from "@/lib/keyboard";
import { imageUrl } from "@/lib/media";
import type { HomeContent, Shot } from "@/lib/types";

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
    <figure
      className={`fade-rise group relative overflow-hidden rounded-[2px] bg-white/5 ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <Photo
        src={imageUrl(shot.image, id)}
        alt={shot.label}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-xs font-medium text-white sm:px-5 sm:pb-4 sm:text-[13px]">
        {shot.label}
      </figcaption>
    </figure>
  );
}

/** Dark gallery of every model's cabin, one tab per model. */
export function InteriorShowcase({ title, body, items: interiors }: HomeContent["interiors"]) {
  const [index, setIndex] = useState(0);
  const active = interiors[index] ?? interiors[0];
  if (!active) return null;
  const model = getModel(active.model);

  return (
    <section className="section-gap bg-mist px-5 text-white sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <SlideIn className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="title-section">
              {title}
            </h2>
            <p className="mt-2 text-[15px] text-white/65">
              {body}
            </p>
          </div>
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Choose a model interior"
          >
            {interiors.map((item, i) => (
              <button
                key={item.model}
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
                className="btn-tab btn-tab-dark"
              >
                {getModel(item.model).name}
              </button>
            ))}
          </div>
        </SlideIn>

        <SlideIn from="right">
        <div
          key={active.model}
          role="tabpanel"
          aria-label={`${model.name} interior`}
          className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-4 lg:h-[540px] lg:grid-cols-3 lg:grid-rows-2"
        >
          <Picture
            id={active.model}
            shot={active.shots[0]}
            delay={0}
            sizes="(min-width: 1024px) 960px, 100vw"
            className="col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto"
          />
          <Picture
            id={active.model}
            shot={active.shots[1]}
            delay={0.08}
            sizes="(min-width: 1024px) 600px, 70vw"
            className="aspect-[4/3] lg:aspect-auto"
          />
          <Picture
            id={active.model}
            shot={active.shots[2]}
            delay={0.16}
            sizes="(min-width: 1024px) 600px, 70vw"
            className="aspect-[4/3] lg:aspect-auto"
          />
        </div>
        </SlideIn>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-white/80">{active.line}</p>
          <Link
            href={model.href}
            className="btn btn-line-light shrink-0 self-start"
          >
            Explore the {model.name}
          </Link>
        </div>
      </div>
    </section>
  );
}
