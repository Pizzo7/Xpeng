import Photo from "@/components/ui/Photo";
import Link from "next/link";
import { SlideIn } from "@/components/motion/SlideIn";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { isEnabled } from "@/lib/features";
import { imageUrl } from "@/lib/media";
import { sideFor } from "@/lib/slide";
import type { HomeContent } from "@/lib/types";

/** Big image band with a heading, then three image cards. */
export function ExperienceBand({ title, body, image, cards: all }: HomeContent["experience"]) {
  const cards = all.filter((card) => isEnabled(card.action.href));
  return (
    <section className="bg-gradient-to-b from-panel-cool to-white">
      <div className="relative flex h-[60svh] min-h-[380px] items-center justify-center overflow-hidden bg-mist">
        <ParallaxImage src={imageUrl(image)} />
        <div aria-hidden className="absolute inset-0 bg-black/25" />
        <SlideIn className="relative z-10 text-center">
          <h2 className="font-display text-[clamp(2.5rem,8vw,6rem)] font-semibold text-white">
            {title}
          </h2>
          <p className="mt-2 text-sm text-white/90 sm:text-base">
            {body}
          </p>
        </SlideIn>
      </div>

      <div className={`mx-auto grid max-w-[1400px] section-gap gap-6 px-5 sm:px-8 lg:px-10 ${cards.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
        {cards.map((card, i) => (
          <SlideIn from={sideFor(i, 3)} key={card.title}>
            <Link href={card.action.href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-panel">
                <Photo
                  src={imageUrl(card.image)}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 60vw, 130vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-mist">{card.title}</h3>
              <p className="mt-1 text-sm text-mist/70">{card.body}</p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                {card.action.label} &rarr;
              </p>
            </Link>
          </SlideIn>
        ))}
      </div>
    </section>
  );
}
