import { SkeletonImage } from "@/components/media/SkeletonImage";

/**
 * Showrooms hero — multi-model showroom still, media only.
 */
export function ShowroomsHero() {
  return (
    <section className="relative min-h-[78svh] overflow-hidden bg-black">
      <div className="absolute inset-0">
        <SkeletonImage
          src="/images/pic_20260412172739_26767.jpg.jpeg"
          alt="XPENG GX on a city terrace"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
