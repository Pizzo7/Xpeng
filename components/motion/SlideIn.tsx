"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { SlideFrom } from "@/lib/slide";

interface SlideInProps {
  children: ReactNode;
  /** Side the content travels in from */
  from?: SlideFrom;
  /** Wait before starting (seconds) */
  delay?: number;
  className?: string;
  as?: string;
}

/**
 * The site's one scroll effect: content glides in from the left or right as
 * it reaches the screen. The distance, speed and phone sizes are set once in
 * globals.css (.slide-in), so every page moves the same way.
 */
export function SlideIn({
  children,
  from = "up",
  delay = 0,
  className = "",
  as = "div",
}: SlideInProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className: `slide-in ${className}`.trim(),
      "data-from": from,
      "data-shown": shown,
      style: delay ? { transitionDelay: `${delay}s` } : undefined,
    },
    children,
  );
}
