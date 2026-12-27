import { AppSection } from "@/components/home/AppSection";
import { CtaBand, InfoHero, Notes, PhotoCards, Section, SectionIntro, Steps } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { servicesContent as content } from "@/lib/content";
import { site } from "@/lib/data";
import { requirePage } from "@/lib/features";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...content.meta, path: "/services" });

export default function ServicesPage() {
  requirePage("services");
  const { services, warranty, steps } = content;

  return (
    <div className="bg-white">
      <InfoHero {...content.hero} />

      <Section tone="soft">
        <SectionIntro title={services.title} body={services.body} />
        <div className="mt-7">
          <PhotoCards columns={2} items={services.cards} />
        </div>
      </Section>

      {site.warranty.items.length > 0 ? (
        <Section>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <SlideIn from="left">
              <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-[1.1]">{warranty.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-mist/65">{warranty.body}</p>
            </SlideIn>
            <SlideIn from="right" className="grid grid-cols-2 gap-px overflow-hidden rounded-[2px] bg-white">
              {site.warranty.items.map(({ value, label }) => (
                <div key={label} className="bg-mist px-4 py-10 text-center text-white">
                  <p className="font-display text-4xl font-semibold sm:text-5xl">{value}</p>
                  <p className="mt-2 text-sm text-white/75">{label}</p>
                </div>
              ))}
            </SlideIn>
          </div>
        </Section>
      ) : null}

      <Section tone="soft">
        <SectionIntro title={steps.title} body={steps.body} className="mb-7" />
        <Steps items={steps.items} />
      </Section>

      <AppSection />

      <CtaBand {...content.cta} />
      <Notes items={content.notes} />
    </div>
  );
}
