"use client";

import Image from "next/image";
import { site } from "@/lib/data";

interface BrandLogoProps {
  className?: string;
  /** "dark" draws a black mark (light backgrounds), "light" a white mark */
  tone?: "dark" | "light";
}

/**
 * Official XPENG mark, drawn in black for the white page.
 */
export function BrandLogo({
  className = "relative h-9 w-[168px]",
  tone = "dark",
}: BrandLogoProps) {
  return (
    <div className={className}>
      <Image
        src="/brand/xpeng-logo-white.png"
        alt={`${site.companyName} logo`}
        fill
        sizes="168px"
        className={[
          "object-contain object-left",
          tone === "dark" ? "brightness-0" : "",
        ].join(" ")}
      />
    </div>
  );
}
