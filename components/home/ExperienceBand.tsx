import Image from "next/image";
import Link from "next/link";
import { FadeIn, ParallaxImage } from "@/components/model/Motion";

const cards = [
  {
    title: "Book a Test Drive",
    body: "Feel the XPENG range for yourself at a showroom near you.",
    image: "/models/g9/arrival.webp",
    href: "/test-drive",
    cta: "Book now",
  },
  {
    title: "Find a Showroom",
    body: "Visit us in Accra, Takoradi or Kumasi.",
    image: "/models/gx/adventure.webp",
    href: "/showrooms",
    cta: "See locations",
  },
  {
    title: "Ownership and Charging",
    body: "Warranty, charging and service, explained simply.",
    image: "/models/p7-plus/charging.webp",
    href: "/ownership",
    cta: "Learn more",
  },
];

/** Big image band with a heading, then three image cards, like the "Physical AI" band on xpeng.com. */
export function ExperienceBand() {
  return (
    <section className="bg-gradient-to-b from-[#e9e9e7] to-white">
      <div className="relative flex h-[60svh] min-h-[380px] items-center justify-center overflow-hidden bg-[#0e0e0c]">
        <ParallaxImage src="/models/gx/starry.webp" />
        <div aria-hidden className="absolute inset-0 bg-black/25" />
        <FadeIn className="relative z-10 text-center">
          <h2 className="font-display text-[clamp(2.5rem,8vw,6rem)] font-semibold text-white">
            XPENG in Ghana
          </h2>
          <p className="mt-2 text-sm text-white/90 sm:text-base">
            Electric, smart and ready for Ghana&apos;s roads.
          </p>
        </FadeIn>
      </div>

      <div className="mx-auto grid max-w-[1400px] section-gap gap-6 px-5 sm:px-8 md:grid-cols-3 lg:px-10">
        {cards.map((card, i) => (
          <FadeIn key={card.title} x={i - 1}>
            <Link href={card.href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f0efec]">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  quality={85}
                  sizes="(min-width: 768px) 60vw, 130vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-mist">{card.title}</h3>
              <p className="mt-1 text-sm text-mist/70">{card.body}</p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d9427]">
                {card.cta} &rarr;
              </p>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
