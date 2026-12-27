"use client";

import { useEffect, useRef, useState } from "react";
import { MediaFrame } from "@/components/model/MediaFrame";
import { moveTabIndex } from "@/lib/keyboard";
import { usePrefersReducedMotion } from "@/lib/motion";
import type { FeatureItem } from "@/lib/pages";

const STEP_MS = 7000;

/**
 * One large picture with tabs below it. It moves on by itself while on screen,
 * and stops for good as soon as the visitor picks a tab.
 */
export function FeatureTabs({ id, title, items }: { id: string; title: string; items: FeatureItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = usePrefersReducedMotion();
  const running = visible && !picked && !hovered && !reduced && items.length > 1;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.4 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((active + 1) % items.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, active, items.length]);

  const pick = (index: number) => {
    setPicked(true);
    setActive(index);
  };

  return (
    <div ref={rootRef} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#f0efec] sm:aspect-[2/1] sm:max-h-[72vh] sm:w-full">
        {items.map((item, index) => (
          <div
            key={item.title}
            id={`${id}-${title}-${index}`.replace(/\W+/g, "-")}
            role="tabpanel"
            aria-label={item.title}
            aria-hidden={index !== active}
            inert={index !== active}
            className={`absolute inset-0 transition-opacity duration-700 ${index === active ? "z-10 opacity-100" : "opacity-0"}`}
          >
            {index === active || !item.video ? (
              <MediaFrame id={id} media={item} alt={item.title} sizes="(min-width: 1360px) 1280px, 130vw" />
            ) : null}
          </div>
        ))}
      </div>
      <div
        role="tablist"
        aria-label={title}
        className="mt-1 grid gap-x-6 sm:grid-flow-col sm:[grid-auto-columns:minmax(0,1fr)]"
      >
        {items.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => pick(index)}
              onKeyDown={(event) => {
                const next = moveTabIndex(event.key, index, items.length);
                if (next === null) return;
                event.preventDefault();
                pick(next);
                event.currentTarget.parentElement
                  ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                  [next]?.focus();
              }}
              className="group relative flex flex-col justify-start py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e0e0c]"
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-black/10">
                {selected ? (
                  <span
                    key={`${active}-${running}`}
                    className="block h-full origin-left bg-[#9cc83c]"
                    style={running ? { animation: `tab-fill ${STEP_MS}ms linear both` } : undefined}
                  />
                ) : null}
              </span>
              <span className={`block text-base font-semibold transition-colors ${selected ? "text-[#0e0e0c]" : "text-[#0e0e0c]/50 group-hover:text-[#0e0e0c]"}`}>
                {item.title}
              </span>
              <span
                className={`grid transition-[grid-template-rows,opacity] duration-500 sm:grid-rows-[1fr] ${selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 sm:opacity-60"}`}
              >
                <span className="overflow-hidden">
                  <span className="block pt-1.5 text-[13px] leading-relaxed text-[#0e0e0c]/65 sm:text-sm">{item.body}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
