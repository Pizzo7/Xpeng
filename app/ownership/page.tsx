import { Blocks } from "@/components/info/Blocks";
import { ActionLink, CtaBand, InfoHero, PhotoCards, Section, SectionIntro, Steps } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { Accordion } from "@/components/ui/Accordion";
import { ownershipContent as content } from "@/lib/content";
import { isEnabled, requirePage } from "@/lib/features";
import { pageMetadata } from "@/lib/seo";
import { sideFor } from "@/lib/slide";

export const metadata = pageMetadata({ ...content.meta, path: "/ownership" });

export default function OwnershipPage() {
  requirePage("ownership");
  const { steps, support, faq } = content;
  const documents = content.documents.items.filter((item) => isEnabled(item.action.href));

  return (
    <div className="bg-white">
      <InfoHero {...content.hero} />

      <Section>
        <SectionIntro title={steps.title} body={steps.body} className="mb-7" />
        <Steps items={steps.items} />
      </Section>

      <Section tone="soft">
        <SectionIntro title={support.title} />
        <div className="mt-7">
          <PhotoCards items={support.cards} />
        </div>
      </Section>

      <Blocks blocks={content.blocks} />

      <Section tone="soft">
        <SectionIntro title={content.documents.title} />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {documents.map((item, index) => (
            <SlideIn key={item.title} from={sideFor(index, 4)} className="h-full">
              <div className="flex h-full flex-col rounded-[2px] border border-black/10 bg-white p-5">
                <h3 className="text-lg font-semibold text-mist">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-mist/65">{item.body}</p>
                <ActionLink href={item.action.href} label={`${item.action.label} →`} className="mt-auto pt-4 text-[13px] font-semibold text-mist transition-colors hover:text-accent" />
              </div>
            </SlideIn>
          ))}
        </div>
      </Section>

      <Section id="questions">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SlideIn from="left">
            <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-[1.1]">{faq.title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mist/65">{faq.body}</p>
          </SlideIn>
          <SlideIn from="right">
            <Accordion items={faq.items} />
          </SlideIn>
        </div>
      </Section>

      <CtaBand {...content.cta} />
    </div>
  );
}
