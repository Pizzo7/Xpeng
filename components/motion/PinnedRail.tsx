"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useOnScroll } from "@/lib/motion";

/**
 * Desktop: the panel holds still while its row travels sideways with the
 * scroll, as on the brand sites. Phones and tablets: a normal swipe row.
 */
export function PinnedRail({
  id,
  intro,
  children,
  offset = 64,
  className = "",
}: {
  id?: string;
  intro: ReactNode;
  children: ReactNode;
  /** Height of the bars fixed at the top of the screen */
  offset?: number;
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  /** distance: how far the row travels. top: where the panel holds. */
  const [size, setSize] = useState({ distance: 0, top: offset });

  useEffect(() => {
    const panel = panelRef.current;
    const track = trackRef.current;
    if (!panel || !track) return;
    const measure = () => {
      if (!panel.offsetHeight) return; // hidden on small screens
      setSize({
        distance: Math.max(
          0,
          track.scrollWidth - document.documentElement.clientWidth,
        ),
        // Centred in the space under the fixed bars.
        top: Math.max(
          offset - 24,
          Math.round((offset + window.innerHeight - panel.offsetHeight) / 2),
        ),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [offset]);

  useOnScroll(
    useCallback(() => {
      if (!sectionRef.current || !trackRef.current) return;
      const scrolled = size.top - sectionRef.current.getBoundingClientRect().top;
      const x = Math.min(Math.max(scrolled, 0), size.distance);
      trackRef.current.style.transform = x ? `translateX(${-x}px)` : "none";
    }, [size]),
  );

  return (
    <div id={id} className={`bg-white ${className}`}>
      <section ref={sectionRef} className="relative hidden lg:block">
        <div
          ref={panelRef}
          className="section-gap sticky overflow-hidden"
          style={{ top: size.top }}
        >
          <div
            ref={trackRef}
            className="flex w-max items-center gap-9 px-10"
          >
            <div className="w-[430px] shrink-0">{intro}</div>
            {children}
          </div>
        </div>
        {/* Scroll room for the sideways movement */}
        <div aria-hidden style={{ height: size.distance }} />
      </section>

      <section className="section-gap overflow-hidden lg:hidden">
        <div className="px-5 sm:px-8">{intro}</div>
        <div className="no-scrollbar mt-6 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:scroll-px-8 sm:px-8">
          {children}
        </div>
      </section>
    </div>
  );
}

/** Card used inside a PinnedRail. */
export function RailCard({
  title,
  body,
  number,
  media,
}: {
  title: string;
  body: string;
  number: number;
  media: ReactNode;
}) {
  return (
    <article className="flex w-[78vw] max-w-[360px] shrink-0 snap-start flex-col overflow-hidden rounded-[2px] border border-black/10 bg-white lg:w-[max(428px,30vw)] lg:max-w-none">
      <div className="relative aspect-[428/310] max-h-[46vh] w-full overflow-hidden">
        {media}
      </div>
      <div className="flex min-h-[112px] flex-col px-[18px] pb-5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-snug text-mist">{title}</h3>
          <span className="pt-1.5 text-[10px] tracking-[0.14em] text-accent">
            {String(number).padStart(2, "0")}
          </span>
        </div>
        <p className="mt-1.5 text-[13px] leading-[1.6] text-mist/65">{body}</p>
      </div>
    </article>
  );
}
