import type { ReactNode } from "react";

/** Short side-to-side shake when a form field has an error. */
export function FieldShake({ children, shake }: { children: ReactNode; shake: boolean }) {
  return <div className={shake ? "shake" : undefined}>{children}</div>;
}
