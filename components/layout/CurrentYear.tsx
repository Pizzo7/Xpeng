"use client";

import { useEffect, useState } from "react";

/**
 * Shows the current year. Pages are built ahead of time, so the year from the
 * build is shown first, then corrected from the visitor's own clock.
 */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  const [year, setYear] = useState(buildYear);

  useEffect(() => {
    // Never go below the build year, in case the device clock is wrong.
    setYear(Math.max(buildYear, new Date().getFullYear()));
  }, [buildYear]);

  return <>{year}</>;
}
