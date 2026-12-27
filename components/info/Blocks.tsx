import { FeatureAccordion } from "@/components/model/FeatureAccordion";
import { FeatureSlider } from "@/components/model/FeatureSlider";
import { FeatureTabs } from "@/components/model/FeatureTabs";
import { InteriorPicker } from "@/components/model/InteriorPicker";
import { MediaFrame } from "@/components/model/MediaFrame";
import { CountUp } from "@/components/model/Motion";
import { PinnedRail, RailCard } from "@/components/motion/PinnedRail";
import { SlideIn } from "@/components/motion/SlideIn";
import { sideFor } from "@/lib/slide";
import type { PageBlock, PageStat } from "@/lib/pages";

/** Height of the bar fixed at the top: the header, or the page menu on model pages. */
const BARS = 64;

export const wrap = "mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10";

export function BlockHeading({ title, body }: { title: string; body?: string }) {
  return (
    <SlideIn className="mx-auto mb-6 max-w-3xl px-5 text-center sm:mb-7">
      <h3 className="text-balance font-display text-2xl text-mist sm:text-[34px] sm:leading-tight">
        {title}
      </h3>
      {body ? (
        <p className="mt-3 text-[15px] leading-relaxed text-[#0e0e0c]/65">{body}</p>
      ) : null}
    </SlideIn>
  );
}

export function Stats({ items, className = "" }: { items: PageStat[]; className?: string }) {
  return (
    <dl className={`grid gap-y-5 ${items.length === 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"} ${className}`}>
      {items.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end px-2 text-center">
          <dt className="mt-1 text-[11px] leading-snug opacity-80 sm:text-[13px]">{stat.label}</dt>
          <dd className="font-display text-[22px] font-semibold leading-none sm:text-4xl">
            <CountUp value={stat.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Film({ id, block }: { id: string; block: Extract<PageBlock, { type: "film" }> }) {
  const dark = block.tone === "dark";
  return (
    // Phones: text above the picture. Larger screens: text over the picture.
    <div className={`relative overflow-hidden ${dark ? "bg-[#f0efec] text-[#0e0e0c]" : "bg-[#0e0e0c] text-white"}`}>
      <div className="relative z-10 px-5 pb-7 pt-9 text-center md:absolute md:inset-x-0 md:top-0 md:pb-24 md:pt-16">
        <SlideIn from="left">
          <h3 className="mx-auto max-w-3xl text-balance font-display text-[28px] leading-tight sm:text-[42px]">
            {block.title}
          </h3>
        </SlideIn>
        <SlideIn from="right">
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed opacity-85">{block.body}</p>
        </SlideIn>
      </div>
      <div className="relative aspect-[4/3] md:aspect-auto md:h-[min(92vh,56vw)] md:min-h-[560px]">
        <MediaFrame id={id} media={block} alt={block.title} sizes="(min-width: 768px) 110vw, 140vw" />
        <div
          aria-hidden
          className={`absolute inset-0 ${dark ? "bg-gradient-to-b from-[#f0efec] via-transparent to-transparent to-50% md:from-white/80" : "bg-gradient-to-b from-[#0e0e0c] via-transparent to-black/60 md:from-black/75"}`}
        />
      </div>
      {block.stats ? (
        <div className="relative z-10 px-3 py-8 md:absolute md:inset-x-0 md:bottom-0 md:pb-12">
          <Stats items={block.stats} className="mx-auto max-w-4xl" />
        </div>
      ) : null}
    </div>
  );
}

function Block({ id, name, block }: { id: string; name: string; block: PageBlock }) {
  switch (block.type) {
    case "film":
      return <Film id={id} block={block} />;

    case "slider":
      return (
        <div className="section-gap overflow-hidden bg-white">
          <BlockHeading title={block.title} body={block.body} />
          <SlideIn from="right">
            <FeatureSlider id={id} title={block.title} items={block.items} />
          </SlideIn>
        </div>
      );

    case "rail":
      return (
        <PinnedRail
          offset={BARS}
          intro={
            <>
              <h3 className="text-balance font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">
                {block.title}
              </h3>
              <p className="mt-3 max-w-[390px] text-[15px] leading-relaxed text-[#0e0e0c]/65">{block.body}</p>
            </>
          }
        >
          {block.items.map((item, index) => (
            <RailCard
              key={item.title}
              title={item.title}
              body={item.body}
              number={index + 1}
              media={<MediaFrame id={id} media={item} alt="" sizes="(min-width: 1024px) 48vw, (min-width: 640px) 660px, 130vw" />}
            />
          ))}
        </PinnedRail>
      );

    case "accordion":
      return (
        <div className="section-gap bg-white">
          <BlockHeading title={block.title} body={block.body} />
          <SlideIn from="left" className={wrap}>
            <FeatureAccordion id={id} items={block.items} />
          </SlideIn>
        </div>
      );

    case "tabs":
      return (
        <div className="section-gap bg-white">
          <BlockHeading title={block.title} body={block.body} />
          <SlideIn from="left" className={wrap}>
            <FeatureTabs id={id} title={block.title} items={block.items} />
          </SlideIn>
        </div>
      );

    case "interior":
      return (
        <div className="section-gap bg-white">
          <BlockHeading title={block.title} body={block.body} />
          <SlideIn from="right" className={wrap}>
            <InteriorPicker id={id} name={name} options={block.options} />
          </SlideIn>
        </div>
      );

    case "facts":
      return (
        <div className="section-gap bg-[#f6f6f3]">
          <div className={wrap}>
            <SlideIn from="left">
              <h3 className="font-display text-2xl text-mist sm:text-[34px] sm:leading-tight">{block.title}</h3>
            </SlideIn>
            <dl className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {block.items.map((item, index) => (
                <SlideIn key={item.title} from={sideFor(index, 4)} delay={(index % 2) * 0.08}>
                  <div className="border-t border-black/20 pt-4">
                    <dt className="text-base font-semibold text-mist">{item.title}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#0e0e0c]/65">{item.body}</dd>
                  </div>
                </SlideIn>
              ))}
            </dl>
          </div>
        </div>
      );
  }
}

/** White blocks that follow a white block share one gap instead of two. */
const isWhite = (block?: PageBlock) =>
  block !== undefined && block.type !== "film" && block.type !== "facts";

/**
 * The sections used on model pages and on the technology and support pages.
 * id is the picture folder in public/models. A path that starts with "/" is
 * used as it is, so a page can mix pictures from several folders.
 */
export function Blocks({
  id = "",
  name = "",
  blocks,
  joinFirst = false,
}: {
  id?: string;
  name?: string;
  blocks: PageBlock[];
  /** True when the section above is also white */
  joinFirst?: boolean;
}) {
  return (
    <>
      {blocks.map((block, index) => {
        const joined = isWhite(block) && (index === 0 ? joinFirst : isWhite(blocks[index - 1]));
        return (
          <div key={`${block.type}-${index}`} className={joined ? "join-gap" : undefined}>
            <Block id={id} name={name} block={block} />
          </div>
        );
      })}
    </>
  );
}
