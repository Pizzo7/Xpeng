import type { ReactNode } from "react";

/** Rises gently on page load. Used for hero text, which can be read right away. */
export function LoadIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`load-in ${className}`.trim()} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
