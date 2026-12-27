import Image from "next/image";
import { FadeIn } from "@/components/model/Motion";

const tiles = [
  { image: "/models/p7-plus/sensors.webp", text: "INTELLIGENCE - Technology that keeps learning" },
  { image: "/models/gx/frame.webp", text: "QUALITY - Held to a higher standard" },
  { image: "/models/g7/lake.webp", text: "EXPERIENCE - More than just A to B" },
  { image: "/models/gx/suspension.webp", text: "EXPLORATION - Off the beaten track" },
];

function Tile({
  image,
  text,
  sizes,
  className,
}: {
  image: string;
  text: string;
  sizes: string;
  className: string;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-[2px] ${className}`}>
      <Image
        src={image}
        quality={85}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/45 to-transparent px-4 pb-5 pt-14 sm:px-6">
        <h3 className="text-[13px] font-semibold leading-relaxed text-white sm:text-[15px]">
          {text}
        </h3>
      </div>
    </div>
  );
}

/** "Intelligently Moving Your World" picture grid, as on xpeng.com. */
export function MovingWorld() {
  return (
    <section className="section-gap section-gap-joined bg-white px-5 sm:px-8">
      <div className="mx-auto max-w-[1024px]">
        <FadeIn className="text-center">
          <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">
            Intelligently Moving Your World
          </h2>
          <p className="mt-3 text-sm tracking-[0.04em] text-mist sm:text-[15px]">
            Mobility is changing. It is no longer just about movement. It’s
            about human experience.
          </p>
        </FadeIn>
        <div className="mt-6 grid gap-4 sm:mt-7 sm:gap-6 md:h-[570px] md:grid-cols-2 md:gap-8">
          <FadeIn x={-1} className="md:h-full">
            <Tile
              image="/home/sustainability.webp"
              text="SUSTAINABILITY - Our commitment to a cleaner future"
              sizes="(min-width: 768px) 1000px, 160vw"
              className="h-[380px] md:h-full"
            />
          </FadeIn>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {tiles.map((tile, i) => (
              <FadeIn key={tile.image} x={1} delay={(i % 2) * 0.1} className="h-full">
                <Tile
                  {...tile}
                  sizes="(min-width: 768px) 580px, 110vw"
                  className="h-[230px] md:h-full"
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
