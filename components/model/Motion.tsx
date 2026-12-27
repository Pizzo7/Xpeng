"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { SlideIn } from "@/components/motion/SlideIn";

const ease = [0.22, 1, 0.36, 1] as const;

/** Slides content in when scrolled into view: x < 0 from the left, x > 0 from the right. */
export function FadeIn({
  children,
  delay = 0,
  x = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  return (
    <SlideIn
      from={x < 0 ? "left" : x > 0 ? "right" : "up"}
      delay={delay}
      className={className}
    >
      {children}
    </SlideIn>
  );
}

/** Fades in on page load. Used for hero text. */
export function LoadIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </m.div>
  );
}

/** Image that drifts slowly as the page scrolls, and settles from a slight zoom. */
export function ParallaxImage({
  src,
  alt = "",
  sizes = "100vw",
  priority = false,
  className = "object-cover",
}: {
  src: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <m.div style={{ y }} className="absolute -inset-[10%]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={className}
        />
      </m.div>
    </div>
  );
}

/** Image that reveals with a soft zoom-out when it enters the screen. */
export function ZoomInImage({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) {
  return (
    <m.div
      className="absolute inset-0"
      initial={{ scale: 1.12, opacity: 0.4 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease }}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </m.div>
  );
}

/** Count a number up when it comes into view, e.g. "1,200+ km" or "5.1 s". */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const counted = useRef(false);
  if (!match) return <>{value}</>;
  const [, prefix, numText, suffix] = match;
  const decimals = numText.includes(".") ? numText.split(".")[1].length : 0;
  const target = parseFloat(numText.replace(/,/g, ""));
  const useComma = numText.includes(",");

  return (
    <m.span
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      onViewportEnter={() => {
        const node = ref.current;
        if (!node || counted.current) return;
        counted.current = true;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const start = performance.now();
        const duration = 1400;
        const fmt = (n: number) =>
          useComma
            ? n.toLocaleString("en-US", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              })
            : n.toFixed(decimals);
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          node.textContent = `${prefix}${fmt(target * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }}
    >
      {value}
    </m.span>
  );
}
