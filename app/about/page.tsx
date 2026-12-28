import Photo from "@/components/ui/Photo";
import Link from "next/link";
import { Stats } from "@/components/info/Blocks";
import { CtaBand, InfoHero, Notes, PhotoCards, Section, SectionIntro, Split } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { aboutContent as content } from "@/lib/content";
import { models } from "@/lib/data";
import { requirePage } from "@/lib/features";
import { pageMetadata } from "@/lib/seo";
import { sideFor } from "@/lib/slide";

export const metadata = pageMetadata({ ...content.meta, path: "/about" });

export default function AboutPage() {
  requirePage("about");
  const { company } = content;

  return (
    <div className="bg-white">
      <InfoHero {...content.hero} />

      {content.story.map((part, index) => (
        <Section key={part.title} joined={index > 0}>
          <Split image={part.image} title={part.title} flip={index % 2 === 1}>
            {part.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            {part.closing ? (
              <p>
                {part.closing.map((line, i) => (
                  <span key={line} className={`block ${i === 0 ? "font-semibold text-mist" : ""}`}>{line}</span>
                ))}
              </p>
            ) : null}
          </Split>
        </Section>
      ))}

      {company ? (
        <section className="section-gap overflow-hidden bg-mist text-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
            <SlideIn from="left" className="mx-auto max-w-2xl text-center">
              <h2 className="title-section">{company.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{company.body}</p>
            </SlideIn>
            <Stats className="mx-auto mt-8 max-w-4xl" items={company.stats} />
            <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-6">
              {company.milestones.map(({ year, text }, index) => (
                <SlideIn as="li" key={year} from={sideFor(index, 6)} delay={index * 0.05}>
                  <div className="relative border-t border-white/25 pt-4">
                    <span aria-hidden className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-accent-bright" />
                    <h3 className="title-block">{year}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-white/70">{text}</p>
                  </div>
                </SlideIn>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      <Section>
        <SectionIntro {...content.lineup} />
        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 lg:gap-x-8">
          {models.models.map((model, index) => (
            <SlideIn key={model.id} from={sideFor(index, 3)}>
              <Link href={model.href} className="group block text-center">
                <Photo src={`/models/finder/${model.id}.webp`} alt="" width={1800} height={605} sizes="(min-width: 1024px) 420px, 50vw" className="h-auto w-full transition-transform duration-500 group-hover:scale-105" />
                <span className="mt-3 block text-lg font-semibold text-mist">{model.name}</span>
                <span className="mt-0.5 block text-[13px] text-mist/65">{model.tagline}</span>
              </Link>
            </SlideIn>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <SectionIntro title={content.support.title} body={content.support.body} />
        <div className="mt-7">
          <PhotoCards columns={4} items={content.support.cards} />
        </div>
      </Section>

      <CtaBand {...content.cta} />
      {content.notes ? <Notes items={content.notes} /> : null}
    </div>
  );
}
