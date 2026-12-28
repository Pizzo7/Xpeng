import Photo from "@/components/ui/Photo";
import { SlideIn } from "@/components/motion/SlideIn";
import { imageUrl } from "@/lib/media";
import type { HomeContent } from "@/lib/types";

function Tile({
  image,
  title,
  text,
  sizes,
  className,
}: {
  image: string;
  title: string;
  text: string;
  sizes: string;
  className: string;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-[2px] ${className}`}>
      <Photo
        src={imageUrl(image)}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/45 to-transparent px-4 pb-5 pt-14 sm:px-6">
        <h3 className="text-[13px] font-semibold uppercase leading-relaxed text-white sm:text-[15px]">{title}</h3>
        <p className="text-[13px] font-medium leading-normal text-white sm:text-[15px]">{text}</p>
      </div>
    </div>
  );
}

/** Picture grid of what the brand stands for: one tall picture and four small ones. */
export function ValuesGrid({ title, body, lead, tiles, joined = false }: HomeContent["values"] & { joined?: boolean }) {
  return (
    <section className={`section-gap ${joined ? "section-gap-joined" : ""} bg-white px-5 sm:px-8`}>
      <div className="mx-auto max-w-[1024px]">
        <SlideIn className="text-center">
          <h2 className="title-section text-mist">
            {title}
          </h2>
          <p className="mt-3 text-sm tracking-[0.04em] text-mist sm:text-[15px]">
            {body}
          </p>
        </SlideIn>
        <div className="mt-6 grid gap-4 sm:mt-7 sm:gap-6 md:h-[570px] md:grid-cols-2 md:gap-8">
          <SlideIn from="left" className="md:h-full">
            <Tile
              {...lead}
              sizes="(min-width: 768px) 1000px, 160vw"
              className="h-[380px] md:h-full"
            />
          </SlideIn>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {tiles.map((tile, i) => (
              <SlideIn from="right" key={tile.image} delay={(i % 2) * 0.1} className="h-full">
                <Tile
                  {...tile}
                  sizes="(min-width: 768px) 580px, 110vw"
                  className="h-[230px] md:h-full"
                />
              </SlideIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
