"use client";

import type { ReactNode } from "react";
import { SlideIn } from "@/components/motion/SlideIn";

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article" | "dt" | "dd" | "tr";
  /** Side the card comes in from. Alternate left and right in grids. */
  direction?: "up" | "left" | "right";
}

/** One card or row that slides in when it reaches the screen. */
export function StaggerItem({ direction = "up", ...props }: StaggerItemProps) {
  return <SlideIn from={direction} {...props} />;
}
