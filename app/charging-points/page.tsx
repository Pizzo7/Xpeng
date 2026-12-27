import Link from "next/link";
import { Blocks } from "@/components/info/Blocks";
import { ChargingPoints } from "@/components/info/ChargingPoints";
import { CtaBand, InfoHero, Notes, Section, SectionIntro, Split, Steps } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { chargingContent as content } from "@/lib/content";
import { getModel } from "@/lib/data";
import { requirePage } from "@/lib/features";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...content.meta, path: "/charging-points" });

export default function ChargingPage() {
  requirePage("charging");
  const { home, road, times, points, steps } = content;

  return (
    <div className="bg-white">
      <InfoHero {...content.hero} />

      <Section>
        <Split image={home.image} title={home.title}>
          {home.paragraphs.map((text) => <p key={text}>{text}</p>)}
          <ul className="space-y-2.5">
            {home.list.map((line) => (
              <li key={line} className="flex gap-3">
                <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                {line}
              </li>
            ))}
          </ul>
        </Split>
      </Section>
      <Section joined>
        <Split image={road.image} title={road.title} flip>
          {road.paragraphs.map((text) => <p key={text}>{text}</p>)}
        </Split>
      </Section>

      {times.rows.length > 0 ? (
        <Section tone="soft">
          <SectionIntro title={times.title} body={times.body} />
          <ul className="mt-6 border-t border-black/20">
            {times.rows.map(({ model: id, time, system }, index) => {
              const model = getModel(id);
              return (
                <SlideIn as="li" key={id} from={index % 2 === 0 ? "left" : "right"}>
                  <Link href={model.href} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 border-b border-black/10 py-4 sm:grid-cols-[1.2fr_1fr_auto]">
                    <span className="text-lg font-semibold text-mist transition-colors group-hover:text-accent">{model.fullName}</span>
                    <span className="order-3 col-span-2 text-sm text-mist/65 sm:order-none sm:col-span-1">{system}</span>
                    <span className="font-display text-2xl font-semibold text-mist sm:text-3xl">{time}</span>
                  </Link>
                </SlideIn>
              );
            })}
          </ul>
          {times.note ? <p className="mt-4 text-sm text-mist/65">{times.note}</p> : null}
        </Section>
      ) : null}

      <Section id="points">
        <SectionIntro title={points.title} body={points.body} />
        <ChargingPoints points={points.items} />
      </Section>

      <Blocks blocks={content.blocks} />

      <Section>
        <SectionIntro title={steps.title} body={steps.body} className="mb-7" />
        <Steps items={steps.items} />
      </Section>

      <CtaBand {...content.cta} />
      <Notes items={content.notes} />
    </div>
  );
}
