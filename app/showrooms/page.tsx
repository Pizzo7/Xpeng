import { CtaBand, InfoHero, PhotoCards, Section, SectionIntro, Steps, button } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { MapPlaceholder } from "@/components/showrooms/MapPlaceholder";
import { showroomsContent as content } from "@/lib/content";
import { site, whatsappLink } from "@/lib/data";
import { requirePage } from "@/lib/features";
import { telHref } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { sideFor } from "@/lib/slide";

export const metadata = pageMetadata({ ...content.meta, path: "/showrooms" });

export default function ShowroomsPage() {
  requirePage("showrooms");

  return (
    <div className="bg-white">
      <InfoHero {...content.hero} />

      <Section tone="soft">
        <SectionIntro title={content.finder.title} body={content.finder.body} />
        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {site.showrooms.map((showroom, index) => (
            <SlideIn key={showroom.id} from={sideFor(index, 3)} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[2px] border border-black/10 bg-white">
                <MapPlaceholder mapUrl={showroom.mapUrl} label={showroom.name} lat={showroom.lat} lng={showroom.lng} />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h2 className="text-2xl font-semibold text-mist">{showroom.city}</h2>
                  <dl className="mt-3 divide-y divide-black/10 border-y border-black/10 text-sm">
                    {[
                      ["Address", showroom.address],
                      ["Phone", showroom.phone],
                      ["Hours", showroom.hours],
                    ].map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[76px_1fr] gap-3 py-2.5">
                        <dt className="text-mist/65">{label}</dt>
                        <dd className="font-medium text-mist">
                          {label === "Phone" ? <a href={telHref(showroom.phone)} className="underline-offset-4 hover:underline">{value}</a> : value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
                    <a href={showroom.mapUrl} target="_blank" rel="noopener noreferrer" className={button.dark}>Directions</a>
                    <a
                      href={whatsappLink(`Hello, I would like to visit the ${showroom.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={button.line}
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            </SlideIn>
          ))}
        </div>
      </Section>

      <Section>
        <SectionIntro title={content.visit.title} body={content.visit.body} />
        <div className="mt-7">
          <PhotoCards items={content.visit.cards} />
        </div>
      </Section>

      <Section tone="soft">
        <SectionIntro title={content.steps.title} body={content.steps.body} className="mb-7" />
        <Steps items={content.steps.items} />
      </Section>

      <CtaBand {...content.cta} />
    </div>
  );
}
