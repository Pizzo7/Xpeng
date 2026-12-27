"use client";

import { useEffect, useRef, useState } from "react";
import { MediaFrame } from "@/components/model/MediaFrame";
import type { FeatureItem } from "@/lib/pages";

/** Wide pictures you swipe or step through, with the next one peeking in. */
export function FeatureSlider({ id, title, items }: { id: string; title: string; items: FeatureItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let nearest = 0;
      let best = Infinity;
      Array.from(track.children).forEach((child, index) => {
        const slide = child as HTMLElement;
        const gap = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
        if (gap < best) {
          best = gap;
          nearest = index;
        }
      });
      setActive(nearest);
    };
    track.addEventListener("scroll", update, { passive: true });
    return () => track.removeEventListener("scroll", update);
  }, []);

  const go = (index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({
      left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={title} className="relative">
      <div
        ref={trackRef}
        className="no-scrollbar relative flex snap-x snap-mandatory gap-3 overflow-x-auto px-[5vw] sm:gap-6 sm:px-[8vw]"
      >
        {items.map((item, index) => (
          <article
            key={item.title}
            aria-label={`${index + 1} of ${items.length}`}
            className={`flex w-[90vw] shrink-0 snap-center flex-col transition-opacity duration-500 sm:w-[84vw] ${index === active ? "opacity-100" : "opacity-50"}`}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#f0efec] sm:aspect-[2/1] sm:max-h-[74vh]">
              <MediaFrame id={id} media={item} alt={item.title} sizes="(min-width: 640px) 90vw, 130vw" />
            </div>
            <div className="flex-1 bg-[#f6f6f3] px-5 py-5 sm:px-8 sm:py-6">
              <h4 className="border-l-2 border-[#9cc83c] pl-3 text-base font-semibold text-mist sm:text-lg">
                {item.title}
              </h4>
              <p className="mt-1.5 max-w-3xl pl-3.5 text-[13px] leading-relaxed text-[#0e0e0c]/65 sm:text-sm">
                {item.body}
              </p>
            </div>
          </article>
        ))}
      </div>

      {items.length > 1 ? (
        <div className="mt-5 flex items-center justify-center gap-5">
          <Arrow label="Previous" disabled={active === 0} onClick={() => go(active - 1)} path="M15 5l-7 7 7 7" />
          <div className="flex items-center">
            {items.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Show ${item.title}`}
                aria-current={index === active}
                onClick={() => go(index)}
                className="flex h-8 items-center px-1"
              >
                <span className={`block h-[3px] rounded-full transition-all duration-300 ${index === active ? "w-8 bg-[#0e0e0c]" : "w-4 bg-black/15"}`} />
              </button>
            ))}
          </div>
          <Arrow label="Next" disabled={active === items.length - 1} onClick={() => go(active + 1)} path="M9 5l7 7-7 7" />
        </div>
      ) : null}
    </div>
  );
}

function Arrow({ label, disabled, onClick, path }: { label: string; disabled: boolean; onClick: () => void; path: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-black/20 text-mist transition-colors hover:border-[#0e0e0c] hover:bg-[#0e0e0c] hover:text-white disabled:pointer-events-none disabled:opacity-30"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d={path} />
      </svg>
    </button>
  );
}
