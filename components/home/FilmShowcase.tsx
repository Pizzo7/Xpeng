"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SlideIn } from "@/components/motion/SlideIn";
import { usePrefersReducedMotion } from "@/lib/motion";

/** Films live in public/models/<id>/, each with a still of the same name. */
const films = [
  {
    model: "gx",
    name: "GX",
    file: "film-lights",
    title: "Lights that read the road",
    body: "Projection headlamps for night driving.",
  },
  {
    model: "gx",
    name: "GX",
    file: "film-space",
    title: "Six, five or four seats",
    body: "The third row folds at a button press.",
  },
  {
    model: "g9",
    name: "G9",
    file: "film-roof",
    title: "A roof that dims",
    body: "The glass darkens to soften the sun.",
  },
  {
    model: "p7-plus",
    name: "P7+",
    file: "film-seats",
    title: "Massage, air and heat",
    body: "Seats that ease, cool or warm you.",
  },
  {
    model: "g6",
    name: "G6",
    file: "film-recline",
    title: "Lean back in the rear",
    body: "The backrest reclines 11 degrees more.",
  },
] as const;

/** A player with its list of films. When one ends, the next one starts. */
export function FilmShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  /** null: play by itself. true/false: the visitor chose. */
  const [wanted, setWanted] = useState<boolean | null>(null);
  const reduced = usePrefersReducedMotion();
  const film = films[active] ?? films[0];
  const run = visible && (wanted ?? !reduced);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const loader = new IntersectionObserver(
      ([entry]) => entry?.isIntersecting && setNear(true),
      { rootMargin: "300px 0px" },
    );
    const player = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.35 },
    );
    loader.observe(stage);
    player.observe(stage);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !near) return;
    // Browsers may refuse to autoplay: the still picture stays.
    if (run) video.play().catch(() => undefined);
    else video.pause();
  }, [run, near, active]);

  const show = (index: number) => {
    setPlaying(false);
    setActive(index);
  };

  return (
    <section
      aria-labelledby="films-title"
      className="section-gap overflow-hidden bg-[#0e0e0c] text-white"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <SlideIn from="left">
          <h2 id="films-title" className="font-display text-3xl sm:text-[42px] sm:leading-tight">
            XPENG in motion
          </h2>
          <p className="mt-2 text-[15px] text-white/65">Short films from across the range. Pick one to play.</p>
        </SlideIn>

        <div className="mt-6 grid gap-4 sm:mt-7 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-6">
          <SlideIn from="left">
            <div ref={stageRef} className="relative aspect-video overflow-hidden rounded-[2px] bg-black">
              <Image
                key={`${film.model}-${film.file}`}
                src={`/models/${film.model}/${film.file}.webp`}
                alt={`XPENG ${film.name}: ${film.title}`}
                fill
                quality={85}
                sizes="(min-width: 1024px) 65vw, 100vw"
                className="object-cover"
              />
              <video
                key={film.model + film.file}
                ref={videoRef}
                src={near ? `/models/${film.model}/${film.file}.mp4` : undefined}
                muted
                playsInline
                preload="auto"
                aria-hidden
                tabIndex={-1}
                onPlaying={() => setPlaying(true)}
                onTimeUpdate={(event) => {
                  const { currentTime, duration } = event.currentTarget;
                  if (barRef.current && duration)
                    barRef.current.style.transform = `scaleX(${currentTime / duration})`;
                }}
                onEnded={() => show((active + 1) % films.length)}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
              />
              <button
                type="button"
                aria-label={run ? "Pause film" : "Play film"}
                onClick={() => setWanted(!run)}
                className="absolute bottom-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black/40 backdrop-blur-sm transition-colors hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-4 sm:right-4"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d={run ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5v14l11-7z"} />
                </svg>
              </button>
            </div>
          </SlideIn>

          <SlideIn from="right" className="flex flex-col">
            <ul className="flex flex-1 flex-col">
              {films.map((item, index) => {
                const selected = index === active;
                return (
                  <li key={item.model + item.file} className="flex-1 border-t border-white/15 last:border-b">
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setWanted(true);
                        if (!selected) show(index);
                      }}
                      className={`group relative flex h-full w-full items-center gap-4 py-2.5 pr-2 lg:py-1.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${selected ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"}`}
                    >
                      <span className="relative block aspect-video w-[104px] shrink-0 lg:w-[96px] overflow-hidden rounded-[2px]">
                        <Image
                          src={`/models/${item.model}/${item.file}.webp`}
                          alt=""
                          fill
                          sizes="104px"
                          className={`object-cover transition-opacity duration-300 ${selected ? "" : "opacity-60 group-hover:opacity-100"}`}
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold tracking-[0.08em] text-[#a9cc63]">{item.name}</span>
                        <span className={`mt-0.5 block text-[15px] font-semibold leading-snug ${selected ? "text-white" : "text-white/75 group-hover:text-white"}`}>
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-white/60">{item.body}</span>
                      </span>
                      {selected ? (
                        <span
                          key={active}
                          ref={barRef}
                          aria-hidden
                          className="absolute inset-x-0 -bottom-px h-[2px] origin-left bg-[#9cc83c] transition-transform duration-300 ease-linear"
                          style={{ transform: "scaleX(0)" }}
                        />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
            <Link
              href={`/models/${film.model}`}
              className="mt-4 inline-flex h-10 shrink-0 items-center justify-center rounded-[3px] border border-white px-6 text-xs font-semibold transition-colors hover:bg-white hover:text-[#0e0e0c]"
            >
              Explore the {film.name}
            </Link>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
