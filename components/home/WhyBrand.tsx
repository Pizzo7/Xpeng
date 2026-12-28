import Photo from "@/components/ui/Photo";
import { ActionLink } from "@/components/info/Parts";
import { PinnedRail, RailCard } from "@/components/motion/PinnedRail";
import { imageUrl } from "@/lib/media";
import type { HomeContent } from "@/lib/types";

/** Reasons to choose the brand, as a row of numbered cards. */
export function WhyBrand({ title, body, action, cards }: HomeContent["why"]) {
  return (
    <PinnedRail
      id="why"
      intro={
        <>
          <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight lg:whitespace-nowrap">
            {title}
          </h2>
          <p className="mt-3 max-w-[390px] text-[15px] leading-[1.45] text-mist/65">
            {body}
          </p>
          <ActionLink
            {...action}
            className="mt-5 inline-flex h-[34px] items-center rounded-[3px] border border-mist px-8 text-xs font-semibold text-mist transition-colors hover:bg-mist hover:text-white"
          />
        </>
      }
    >
      {cards.map((card, i) => (
        <RailCard
          key={card.title}
          title={card.title}
          body={card.body}
          number={i + 1}
          media={
            <Photo
              src={imageUrl(card.image)}
              alt=""
              fill
              sizes="(min-width: 1024px) 48vw, (min-width: 640px) 640px, 120vw"
              className="object-cover"
            />
          }
        />
      ))}
    </PinnedRail>
  );
}
