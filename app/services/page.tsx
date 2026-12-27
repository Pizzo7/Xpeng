import { AppSection } from "@/components/home/AppSection";
import { CtaBand, InfoHero, Notes, PhotoCards, Section, SectionIntro, Steps } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { discover, site } from "@/lib/data";
import { telHref } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description: "Maintenance, warranty, repairs and owner care from XPENG Ghana.",
  path: "/services",
});

const pictures: Record<string, string> = {
  maintenance: "/models/g7/suspension",
  warranty: "/models/g7/battery",
  "body-repair": "/models/g7/mirror",
  roadside: "/models/g9/trail",
};

export default function ServicesPage() {
  const content = discover.services;

  return (
    <div className="bg-white">
      <InfoHero
        title="Service that keeps you moving"
        body={content.subheadline}
        media={{ image: "/models/gx/conditions" }}
        actions={[
          { href: "/contact?intent=service", label: "Book a service" },
          { href: telHref(site.phone), label: "Call us" },
        ]}
      />

      <Section tone="soft">
        <SectionIntro title="What we do" body={content.intro} />
        <div className="mt-7">
          <PhotoCards
            columns={2}
            items={content.items.map((item) => ({
              title: item.title,
              body: item.description,
              image: pictures[item.id] ?? "/models/g7/chassis",
            }))}
          />
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <SlideIn from="left">
            <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-[1.1]">Covered for years</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#0e0e0c]/65">
              Your XPENG comes with a vehicle warranty, and a longer one for the battery and motors. We explain what is covered before you sign.
            </p>
          </SlideIn>
          <SlideIn from="right" className="grid grid-cols-2 gap-px overflow-hidden rounded-[2px] bg-white">
            {[
              ["5 years", "Vehicle"],
              ["8 years", "Battery and motors"],
            ].map(([value, label]) => (
              <div key={label} className="bg-[#0e0e0c] px-4 py-10 text-center text-white">
                <p className="font-display text-4xl font-semibold sm:text-5xl">{value}</p>
                <p className="mt-2 text-sm text-white/75">{label}</p>
              </div>
            ))}
          </SlideIn>
        </div>
      </Section>

      <Section tone="soft">
        <SectionIntro title="How it works" className="mb-7" />
        <Steps
          items={[
            { title: "Tell us what you need", body: "Send a message or call. A picture or a short video helps." },
            { title: "We suggest a time", body: "We confirm the place, the day and what to bring." },
            { title: "You approve the work", body: "Ask for the price and agree the work before it starts." },
            { title: "Collect your car", body: "We explain what was done and what comes next." },
          ]}
        />
      </Section>

      <AppSection />

      <CtaBand
        title="Need help now?"
        body={`Call ${site.phone} or send us a message on WhatsApp.`}
        image="/models/gx/adventure"
        actions={[
          { href: `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I need help with my XPENG.")}`, label: "Chat on WhatsApp" },
          { href: "/contact?intent=service", label: "Book a service" },
        ]}
      />
      <Notes items={["Warranty terms and conditions apply. Our team confirms the exact cover for your model."]} />
    </div>
  );
}
