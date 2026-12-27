"use client";

import type { ReactNode } from "react";
import { SlideIn } from "@/components/motion/SlideIn";
import type { SlideFrom } from "@/lib/slide";

interface RevealProps {
  children: ReactNode;
  /** Wait before starting (seconds) */
  delay?: number;
  /** Which side the content comes in from */
  direction?: SlideFrom;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "span";
}

/** Slides a block in when it scrolls into view. */
export function Reveal({ direction = "up", ...props }: RevealProps) {
  return <SlideIn from={direction} {...props} />;
}
