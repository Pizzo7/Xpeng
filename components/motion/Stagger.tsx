import { createElement, type ReactNode } from "react";

interface StaggerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "section" | "dl" | "tbody";
}

/** Wrapper for a group of StaggerItem cards. Each item slides in by itself. */
export function Stagger({ children, className, as = "div" }: StaggerProps) {
  return createElement(as, { className }, children);
}
