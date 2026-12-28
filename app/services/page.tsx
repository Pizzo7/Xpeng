import { AppSection } from "@/components/home/AppSection";
import { CtaBand, InfoHero, Notes, PhotoCards, Section, SectionIntro, Steps } from "@/components/info/Parts";
import { WarrantySection } from "@/components/info/WarrantySection";
import { servicesContent as content } from "@/lib/content";
import { requirePage } from "@/lib/features";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...content.meta, path: "/services" });

export default function ServicesPage() {
  requirePage("services");
  const { services, steps } = content;

  return (
    <div className="bg-white">
      <InfoHero {...content.hero} />

      <Section tone="soft">
        <SectionIntro title={services.title} body={services.body} />
        <div className="mt-7">
          <PhotoCards columns={2} items={services.cards} />
        </div>
      </Section>

      <WarrantySection />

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
