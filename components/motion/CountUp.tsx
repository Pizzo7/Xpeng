"use client";

import { useEffect, useRef } from "react";

const DURATION_MS = 1400;

/** Count a number up when it comes into view, e.g. "1,200+ km" or "5.1 s". */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const match = value.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
    let frame = 0;

    const count = () => {
      node.dataset.shown = "true";
      if (!match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const [, prefix, number, suffix] = match;
      const digits = number.split(".")[1]?.length ?? 0;
      const target = parseFloat(number.replace(/,/g, ""));
      const format = (n: number) =>
        number.includes(",")
          ? n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })
          : n.toFixed(digits);
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = progress < 1 ? `${prefix}${format(target * eased)}${suffix}` : value;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        count();
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="fade-when-seen">
      {value}
    </span>
  );
}
