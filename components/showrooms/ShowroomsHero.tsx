import { SkeletonImage } from "@/components/media/SkeletonImage";

/**
 * Showrooms hero — multi-model showroom still, media only.
 */
export function ShowroomsHero() {
  return (
    <section className="relative min-h-[58svh] overflow-hidden bg-black">
      <div className="absolute inset-0">
        <SkeletonImage
          src="/models/gx/side.webp"
          alt="XPENG electric SUV on a city terrace"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
