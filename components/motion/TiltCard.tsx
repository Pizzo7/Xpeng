"use client";

import type { ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "aside" | "li" | "span";
  disabled?: boolean;
}

/**
 * Plain card wrapper. The old 3D tilt and lift on hover were removed
 * to match the global site, where cards stay still.
 */
export function TiltCard({ children, className, as = "div" }: TiltCardProps) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}
