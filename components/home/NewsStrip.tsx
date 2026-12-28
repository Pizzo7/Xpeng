import Photo from "@/components/ui/Photo";
import { SlideIn } from "@/components/motion/SlideIn";
import { site } from "@/lib/data";
import { imageUrl } from "@/lib/media";
import { sideFor } from "@/lib/slide";
import { externalProps } from "@/lib/nav";
import type { HomeContent } from "@/lib/types";

/** News stories as picture cards. */
export function NewsStrip({ title, body, stories, joined = false }: HomeContent["news"] & { joined?: boolean }) {
  return (
    <section className={`section-gap ${joined ? "section-gap-joined" : ""} bg-white px-5 sm:px-8`}>
      <div className="mx-auto max-w-[1010px]">
        <SlideIn className="text-center">
          <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">
            {title}
          </h2>
          <p className="mt-3 text-xs text-mist">
            {body}
          </p>
        </SlideIn>
        <div className="mt-6 grid gap-8 sm:mt-7 md:grid-cols-3 md:gap-6">
          {stories.map((story, i) => (
            <SlideIn from={sideFor(i, 3)} key={story.href}>
              <a
                href={story.href}
                {...externalProps(story.href)}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-panel">
                  <Photo
                    src={imageUrl(story.image)}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 430px, 130vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-2.5 text-[15px] font-normal leading-[1.45] text-mist transition-colors group-hover:text-accent">
                  {story.title}
                </h3>
              </a>
            </SlideIn>
          ))}
        </div>
        <div className="mt-6 text-center sm:mt-7">
          <a
            href={site.links.news}
            {...externalProps(site.links.news)}
            className="inline-flex h-[34px] items-center rounded-[3px] border border-mist px-6 text-xs font-semibold text-mist transition-colors hover:bg-mist hover:text-white"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}
