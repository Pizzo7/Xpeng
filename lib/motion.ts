"use client";

import { useEffect, useRef, useState } from "react";

/** True when the user prefers reduced motion */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

/**
 * True once the page itself has loaded. Films wait for this, so they never
 * slow down the first picture. Stays false when the visitor saves data.
 */
export function useFilmsAllowed(): boolean {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    const allow = () => setAllowed(true);
    if (document.readyState === "complete") {
      allow();
      return;
    }
    window.addEventListener("load", allow, { once: true });
    return () => window.removeEventListener("load", allow);
  }, []);

  return allowed;
}

/** Runs once at the start, then at most once per frame while scrolling or resizing. */
export function useOnScroll(callback: () => void) {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
    callback();
  }, [callback]);

  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      latest.current();
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
}

/** Follows a value, but late: gives the old one time to animate out. */
export function useDelayed<T>(value: T, ms: number): T {
  const [delayed, setDelayed] = useState(value);
  useEffect(() => {
    if (Object.is(delayed, value)) return;
    const timer = setTimeout(() => setDelayed(value), ms);
    return () => clearTimeout(timer);
  }, [value, delayed, ms]);
  return delayed;
}
