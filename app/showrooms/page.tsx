import { CtaBand, InfoHero, PhotoCards, Section, SectionIntro, Steps, button } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { MapPlaceholder } from "@/components/showrooms/MapPlaceholder";
import { site } from "@/lib/data";
import { telHref } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { sideFor } from "@/lib/slide";

export const metadata = pageMetadata({
  title: "Showrooms",
  description: "Visit XPENG Ghana showrooms in Accra, Takoradi and Kumasi.",
  path: "/showrooms",
});

export default function ShowroomsPage() {
  const whatsapp = site.whatsapp.replace(/\D/g, "");

  return (
    <div className="bg-white">
      <InfoHero
        title="Our showrooms"
        body="Sit inside, ask your questions and take one for a drive in Accra, Takoradi or Kumasi."
        media={{ image: "/models/gx/side" }}
        actions={[
          { href: "/test-drive", label: "Book a Test Drive" },
          { href: telHref(site.phone), label: "Call us" },
        ]}
      />

      <Section tone="soft">
        <SectionIntro title="Find one near you" body="Please call before you travel, so the car you want to see is ready." />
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
                        <dt className="text-[#0e0e0c]/65">{label}</dt>
                        <dd className="font-medium text-mist">
                          {label === "Phone" ? <a href={telHref(showroom.phone)} className="underline-offset-4 hover:underline">{value}</a> : value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
                    <a href={showroom.mapUrl} target="_blank" rel="noopener noreferrer" className={button.dark}>Directions</a>
                    <a
                      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hello, I would like to visit the ${showroom.name}.`)}`}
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
        <SectionIntro title="What you can do there" body="No pressure. Take the time you need." />
        <div className="mt-7">
          <PhotoCards
            items={[
              { title: "Sit in every row", body: "Try the seats, open the boot and play with the screens.", image: "/models/gx/rear-cabin" },
              { title: "Take it on the road", body: "Feel the quiet and the instant response for yourself.", image: "/models/g9/hero" },
              { title: "Talk about charging", body: "Tell us how you drive and we will suggest a setup.", image: "/models/gx/kunpeng-1" },
            ]}
          />
        </div>
      </Section>

      <Section tone="soft">
        <SectionIntro title="Three easy steps" className="mb-7" />
        <Steps
          items={[
            { title: "Choose a time", body: "Book online, call or send a WhatsApp message." },
            { title: "Bring your licence", body: "You will need a valid driving licence for a test drive." },
            { title: "Drive and compare", body: "Try the car, ask about price and leave with a clear answer." },
          ]}
        />
      </Section>

      <CtaBand
        title="Ready to drive one?"
        body="Pick a model, a city and a time. It takes about a minute."
        image="/models/g7/mountain-road"
        actions={[
          { href: "/test-drive", label: "Book a Test Drive" },
          { href: "/models", label: "See all models" },
        ]}
      />
    </div>
  );
}
