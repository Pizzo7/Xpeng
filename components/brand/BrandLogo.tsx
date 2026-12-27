import Image from "next/image";
import { site } from "@/lib/data";

interface BrandLogoProps {
  className?: string;
  /** "dark" draws the logo for light backgrounds, "light" for dark ones */
  tone?: "dark" | "light";
}

/** The logo from site/config.json. */
export function BrandLogo({
  className = "relative h-9 w-[168px]",
  tone = "dark",
}: BrandLogoProps) {
  const { src, srcOnDark, recolor } = site.logo;
  const filter = tone === "dark" ? "brightness-0" : "brightness-0 invert";
  return (
    <div className={className}>
      <Image
        src={tone === "light" && !recolor ? (srcOnDark ?? src) : src}
        alt={`${site.siteName} logo`}
        fill
        sizes="168px"
        className={["object-contain object-left", recolor ? filter : ""].join(" ")}
      />
    </div>
  );
}
