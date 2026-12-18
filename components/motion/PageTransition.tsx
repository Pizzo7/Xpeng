"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { pageVariants } from "@/lib/motion";

/**
 * Short fade + slight upward settle when a page mounts.
 * Use from app/template.tsx so layouts stay as server components.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <m.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {children}
    </m.div>
  );
}
