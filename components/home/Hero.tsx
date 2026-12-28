"use client";

import Photo from "@/components/ui/Photo";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { getModel, site } from "@/lib/data";
import { imageUrl } from "@/lib/media";
import { useDelayed, useFilmsAllowed, usePrefersReducedMotion } from "@/lib/motion";
import type { HomeContent } from "@/lib/types";

type Slide = HomeContent["hero"]["slides"][number];

const AUTOPLAY_MS = 7000;
/** How long the old slide and the old text take to leave */
const LEAVE_MS = 600;
/** How far a slide travels sideways, in pixels */
const TRAVEL = 80;
const SWIPE_PX = 45;

const outline =
  "inline-flex h-10 items-center rounded-[3px] border border-white px-6 text-xs font-semibold tracking-[0.04em] text-white transition-colors hover:bg-white hover:text-mist";
const solid =
  "inline-flex h-10 items-center rounded-[3px] border border-white bg-white px-6 text-xs font-semibold tracking-[0.04em] text-mist transition-colors hover:bg-transparent hover:text-white";

/** Picture of one slide. Its film starts once the page has loaded, and fades in over it. */
function SlideMedia({ slide, first }: { slide: Slide; first: boolean }) {
  const allowed = useFilmsAllowed();
  const reduced = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <Photo
        src={imageUrl(slide.image)}
        alt={getModel(slide.model).fullName}
        fill
        priority={first}
        sizes="100vw"
        draggable={false}
        className="pointer-events-none select-none object-cover"
      />
      {slide.video && allowed && !reduced ? (
        <video
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
          src={slide.video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          onPlaying={() => setPlaying(true)}
        />
      ) : null}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30"
      />
    </>
  );
}

/**
 * Full-screen carousel of the lineup. Swipe or drag, use the arrows or dots,
 * or let it advance by itself. A slide with a film plays it.
 */
export function Hero({ slides }: HomeContent["hero"]) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  /** 1: moving forward, -1: back, 0: nothing has moved yet */
  const [direction, setDirection] = useState(0);
  /** The slide and text that are still leaving */
  const leaving = useDelayed(index, LEAVE_MS);
  /** Where a swipe or mouse drag began */
  const start = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback((next: number, dir: number) => {
    const target = (next + count) % count;
    if (target === index) return;
    setDirection(dir);
    setIndex(target);
  }, [count, index]);

  useEffect(() => {
    if (paused) return;
    timer.current = setTimeout(() => go(index + 1, 1), AUTOPLAY_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index, paused, go]);

  const slide = slides[index];
  if (!slide) return null;
  // The text changes after the old one has faded out.
  const text = slides[leaving] ?? slide;
  const model = getModel(text.model);

  return (
    <>
    <section
      className="relative min-h-[100svh] cursor-grab touch-pan-y select-none overflow-hidden bg-mist active:cursor-grabbing"
      aria-roledescription="carousel"
      aria-label={`${site.brand} models`}
      onPointerDown={(event) => {
        start.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={(event) => {
        const from = start.current;
        start.current = null;
        if (!from) return;
        const dx = event.clientX - from.x;
        if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(event.clientY - from.y)) return;
        go(dx < 0 ? index + 1 : index - 1, dx < 0 ? 1 : -1);
      }}
      onPointerCancel={() => {
        start.current = null;
      }}
      onDragStart={(event) => event.preventDefault()}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(index + 1, 1);
        if (event.key === "ArrowLeft") go(index - 1, -1);
      }}
    >
      {slides.map((item, i) => {
        const current = i === index;
        if (!current && i !== leaving) return null;
        return (
          <div
            key={item.model}
            className={`absolute inset-0 ${direction === 0 ? "" : current ? "fade-from-side" : "fade-to-side"}`}
            style={{ "--from": `${direction * TRAVEL}px`, "--to": `${direction * -TRAVEL}px` } as CSSProperties}
            aria-hidden={!current}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${getModel(item.model).fullName}`}
          >
            <SlideMedia slide={item} first={i === 0} />
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10">
        <div
          key={text.model}
          className={`pointer-events-auto ${direction === 0 ? "" : leaving === index ? "fade-rise" : "fade-up-out"}`}
        >
          <h1 className="font-display text-[clamp(2rem,5vw,4.5rem)] font-semibold uppercase leading-[0.95] text-white">
            {model.fullName}
          </h1>
          <p className="mt-4 max-w-md text-base text-white sm:text-lg">
            {text.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={model.href} className={outline}>
              Explore the {model.name}
            </Link>
            <Link href={`/test-drive?model=${text.model}`} className={solid}>
              Book a Test Drive
            </Link>
          </div>
        </div>
      </div>

      {/* Arrows, desktop */}
      <button
        type="button"
        aria-label="Previous model"
        onClick={() => go(index - 1, -1)}
        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-mist md:flex"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next model"
        onClick={() => go(index + 1, 1)}
        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-mist md:flex"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

    </section>
      {/* Progress bars, under the hero */}
      <div className="flex justify-center gap-2 bg-white px-5 py-2">
        {slides.map((item, i) => (
          <button
            key={item.model}
            type="button"
            aria-label={`Show ${getModel(item.model).fullName}`}
            aria-current={i === index}
            onClick={() => go(i, i > index ? 1 : -1)}
            className="group relative h-6 w-10 sm:w-14"
          >
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded bg-black/15">
              {i === index ? (
                <span
                  key={`${index}-${paused}`}
                  className={`absolute inset-y-0 left-0 w-full bg-mist ${paused ? "" : "fill-width"}`}
                  style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                />
              ) : null}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
