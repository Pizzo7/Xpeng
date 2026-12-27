import { Blocks } from "@/components/info/Blocks";
import { ActionLink, CtaBand, InfoHero, PhotoCards, Section, SectionIntro, Steps } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { Accordion } from "@/components/ui/Accordion";
import { getOwnershipContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { sideFor } from "@/lib/slide";

export const metadata = pageMetadata({
  title: "Ownership",
  description: "Charging, warranty, service, manuals and answers for XPENG owners in Ghana.",
  path: "/ownership",
});

const documents = [
  { title: "User manual", body: "How everything in your car works.", href: "https://www.xpeng.com/user-manual", label: "Open" },
  { title: "Repair manual", body: "Technical information for workshops.", href: "https://tis.xpeng.com/#/home", label: "Open" },
  { title: "XPENG App", body: "Check and control your car from your phone.", href: "/services#xpeng-app", label: "Get the app" },
  { title: "Ask us", body: "Send a question to the team in Ghana.", href: "/contact?intent=service", label: "Write to us" },
];

export default function OwnershipPage() {
  const ownership = getOwnershipContent();

  return (
    <div className="bg-white">
      <InfoHero
        title="Support that stays with you"
        body="Clear help with charging, warranty and service, from the first day to the years ahead."
        media={{ image: "/models/g7/camp" }}
        actions={[
          { href: "/contact?intent=service", label: "Get help" },
          { href: "#questions", label: "Common questions" },
        ]}
      />

      <Section>
        <SectionIntro title="Your first year" body="What to expect, step by step." className="mb-7" />
        <Steps
          items={[
            { title: "Before delivery", body: "We help you plan charging at home and prepare the papers." },
            { title: "Delivery day", body: "We walk you through the car, the screens and the app." },
            { title: "Every day", body: "Charge overnight, drive, and let new features arrive over the air." },
            { title: "Regular checks", body: "Bring the car in for its scheduled service." },
          ]}
        />
      </Section>

      <Section tone="soft">
        <SectionIntro title="Everything you need" />
        <div className="mt-7">
          <PhotoCards
            items={[
              { title: "Charging", body: ownership.charging, image: "/models/p7-plus/charging", action: { href: "/charging-points", label: "Charging guide" } },
              { title: "Warranty", body: ownership.warranty, image: "/models/g7/battery", action: { href: "/services", label: "See the cover" } },
              { title: "Service", body: ownership.service, image: "/models/g7/chassis", action: { href: "/services", label: "Our services" } },
            ]}
          />
        </div>
      </Section>

      <Blocks
        blocks={[
          {
            type: "tabs",
            title: "Get more from your car",
            items: [
              { title: "Updates over the air", body: "Connect to Wi-Fi, park and let the car install new features.", image: "/models/g6/ota" },
              { title: "Set up your seat", body: "Save your position, heat and massage, so it is ready each time.", image: "/models/g9/film-seats", video: "/models/g9/film-seats.mp4" },
              { title: "Use your voice", body: "Ask for air, music or directions and keep your hands on the wheel.", image: "/models/g9/drive" },
            ],
          },
        ]}
      />

      <Section tone="soft">
        <SectionIntro title="Manuals and links" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {documents.map((item, index) => (
            <SlideIn key={item.title} from={sideFor(index, 4)} className="h-full">
              <div className="flex h-full flex-col rounded-[2px] border border-black/10 bg-white p-5">
                <h3 className="text-lg font-semibold text-mist">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#0e0e0c]/65">{item.body}</p>
                <ActionLink href={item.href} label={`${item.label} →`} className="mt-auto pt-4 text-[13px] font-semibold text-mist transition-colors hover:text-[#6d9427]" />
              </div>
            </SlideIn>
          ))}
        </div>
      </Section>

      <Section id="questions">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SlideIn from="left">
            <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-[1.1]">Common questions</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#0e0e0c]/65">Did we miss yours? Send us a message and we will answer.</p>
          </SlideIn>
          <SlideIn from="right">
            <Accordion items={ownership.faq} />
          </SlideIn>
        </div>
      </Section>

      <CtaBand
        title="Thinking of your first XPENG?"
        body="Drive one, ask about charging and see what owning it would be like."
        image="/models/g7/lake"
        actions={[
          { href: "/test-drive", label: "Book a Test Drive" },
          { href: "/models", label: "See the models" },
        ]}
      />
    </div>
  );
}
