"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";

interface Slide {
  id: string;
  name: string;
  tagline: string;
  image: string;
  video?: string;
}

const slides: Slide[] = [
  {
    id: "gx",
    name: "XPENG GX",
    tagline: "The new tech flagship, now coming to Ghana.",
    image: "/models/gx/front.webp",
    video: "/models/gx/hero-film.mp4",
  },
  {
    id: "g9",
    name: "XPENG G9",
    tagline: "Premium as always. 10 to 80% charge in 12 minutes.",
    image: "/models/g9/design-5.webp",
    video: "/models/g9/hero-film.mp4",
  },
  {
    id: "g7",
    name: "XPENG G7",
    tagline: "AI-powered electric SUV with 800V fast charging.",
    image: "/models/g7/side.webp",
  },
  {
    id: "g6",
    name: "XPENG G6",
    tagline: "The ultimate coupe SUV.",
    image: "/models/g6/hero.webp",
  },
  {
    id: "x9",
    name: "XPENG X9",
    tagline: "The ultra intelligent seven seater.",
    image: "/models/x9/hero.webp",
  },
  {
    id: "p7-plus",
    name: "XPENG P7+",
    tagline: "Luxury fastback sedan.",
    image: "/models/p7-plus/charging.webp",
    video: "/models/p7-plus/hero-film.mp4",
  },
];

const AUTOPLAY_MS = 7000;
const SWIPE_PX = 45;

const outline =
  "inline-flex h-10 items-center rounded-[3px] border border-white px-6 text-xs font-semibold tracking-[0.04em] text-white transition-colors hover:bg-white hover:text-mist";
const solid =
  "inline-flex h-10 items-center rounded-[3px] border border-white bg-white px-6 text-xs font-semibold tracking-[0.04em] text-mist transition-colors hover:bg-transparent hover:text-white";

/**
 * Full-screen carousel of the lineup. Swipe or drag, use the arrows or dots,
 * or let it advance by itself. GX comes first and plays its film.
 */
export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  /** Where a swipe or mouse drag began */
  const start = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback((next: number, dir: number) => {
    setDirection(dir);
    setIndex((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    timer.current = setTimeout(() => go(index + 1, 1), AUTOPLAY_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index, paused, go]);

  const slide = slides[index];

  return (
    <>
    <section
      className="relative min-h-[100svh] cursor-grab touch-pan-y select-none overflow-hidden bg-[#0e0e0c] active:cursor-grabbing"
      aria-roledescription="carousel"
      aria-label="XPENG models"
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
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <m.div
          key={slide.id}
          custom={direction}
          className="absolute inset-0"
          initial={{ opacity: 0, x: direction * 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -80 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${slides.length}: ${slide.name}`}
        >
          <Image
            src={slide.image}
            quality={85}
            alt={slide.name}
            fill
            priority={index === 0}
            sizes="100vw"
            draggable={false}
            className="pointer-events-none select-none object-cover"
          />
          {slide.video ? (
            <video
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              src={slide.video}
              poster={slide.image}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
            />
          ) : null}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30"
          />
        </m.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10">
        <AnimatePresence mode="wait">
          <m.div
            key={slide.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto"
          >
            <h1 className="font-display text-[clamp(2rem,5vw,4.5rem)] font-semibold uppercase leading-[0.95] text-white">
              {slide.name}
            </h1>
            <p className="mt-4 max-w-md text-base text-white sm:text-lg">
              {slide.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/models/${slide.id}`} className={outline}>
                Explore the {slide.name.replace("XPENG ", "")}
              </Link>
              <Link href={`/test-drive?model=${slide.id}`} className={solid}>
                Book a Test Drive
              </Link>
            </div>
          </m.div>
        </AnimatePresence>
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
            key={item.id}
            type="button"
            aria-label={`Show ${item.name}`}
            aria-current={i === index}
            onClick={() => go(i, i > index ? 1 : -1)}
            className="group relative h-6 w-10 sm:w-14"
          >
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded bg-black/15">
              {i === index ? (
                <m.span
                  key={`${index}-${paused}`}
                  className="absolute inset-y-0 left-0 bg-mist"
                  initial={{ width: paused ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                />
              ) : null}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
