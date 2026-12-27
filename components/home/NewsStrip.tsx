import Image from "next/image";
import { FadeIn } from "@/components/model/Motion";

const NEWS_URL = "https://www.xpeng.com/news";

/** Latest stories from XPENG global (checked 27 December 2026). */
const stories = [
  {
    title: "XPENG Opens Its YOYO Robotaxi Service to the Public in Guangzhou",
    image: "/home/news-robotaxi.webp",
    href: `${NEWS_URL}/yoyo-robotaxi-service`,
  },
  {
    title:
      "XPENG Establishes Hong Kong R&D Centre for Physical AI Research, Poised to Be Its Largest International R&D Centre and to Accelerate Global Strategy",
    image: "/home/news-hongkong.webp",
    href: `${NEWS_URL}/01a263c18de3a234e0868a02aabd0a05`,
  },
  {
    title:
      "XPENG Accelerates Global Physical AI Expansion at the 2026 Guangzhou International Automobile Exhibition",
    image: "/home/news-guangzhou.webp",
    href: `${NEWS_URL}/01a22aa946a7a1e838d68a02a211027f`,
  },
];

/** "XPENG News" picture cards, as on xpeng.com. */
export function NewsStrip() {
  return (
    <section className="section-gap section-gap-joined bg-white px-5 sm:px-8">
      <div className="mx-auto max-w-[1010px]">
        <FadeIn className="text-center">
          <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">
            XPENG News
          </h2>
          <p className="mt-3 text-xs text-mist">
            We have been relentlessly exploring and present the latest
            development
          </p>
        </FadeIn>
        <div className="mt-6 grid gap-8 sm:mt-7 md:grid-cols-3 md:gap-6">
          {stories.map((story, i) => (
            <FadeIn key={story.href} x={i - 1}>
              <a
                href={story.href}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#f0efec]">
                  <Image
                    src={story.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 430px, 130vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-2.5 text-[15px] font-normal leading-[1.45] text-mist transition-colors group-hover:text-[#6d9427]">
                  {story.title}
                </h3>
              </a>
            </FadeIn>
          ))}
        </div>
        <div className="mt-6 text-center sm:mt-7">
          <a
            href={NEWS_URL}
            className="inline-flex h-[34px] items-center rounded-[3px] border border-mist px-6 text-xs font-semibold text-mist transition-colors hover:bg-mist hover:text-white"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}
