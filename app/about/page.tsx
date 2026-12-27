import Image from "next/image";
import Link from "next/link";
import { Stats } from "@/components/info/Blocks";
import { CtaBand, InfoHero, Notes, PhotoCards, Section, SectionIntro, Split } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { models, site } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { sideFor } from "@/lib/slide";

export const metadata = pageMetadata({
  title: "About",
  description: `${site.companyName}. ${site.distributorWording}`,
  path: "/about",
});

/** XPENG company facts from xpeng.com/brand, checked 27 December 2026. */
const milestones = [
  ["2014", "XPENG is founded on the belief that technology can change how we move."],
  ["2018", "The first production car, the G3, reaches customers."],
  ["2020", "XPENG lists in New York and sends its first cars to Europe."],
  ["2023", "A long-term partnership with Volkswagen Group begins."],
  ["2025", "The one-millionth XPENG leaves the production line."],
  ["2026", "Global sales pass 1.2 million cars."],
] as const;

export default function AboutPage() {
  const [first, ...rest] = site.about.body.split("\n\n");

  return (
    <div className="bg-white">
      <InfoHero
        title={site.about.headline}
        body={`${site.distributorWording}.`}
        media={{ image: "/models/gx/range" }}
        actions={[
          { href: "/models", label: "Explore models" },
          { href: "/showrooms", label: "Visit a showroom" },
        ]}
      />

      <Section>
        <Split image="/models/g9/arrival" title="A local team you can rely on">
          <p>{first}</p>
        </Split>
      </Section>
      <Section joined>
        <Split image="/models/gx/adventure" title="Close to home, across Ghana" flip>
          {rest.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </Split>
      </Section>

      <section className="section-gap overflow-hidden bg-[#0e0e0c] text-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <SlideIn from="left" className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl sm:text-[42px] sm:leading-tight">Part of a global company</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70">
              XPENG designs its own cars, chips and software, and wants to be a technology company people trust.
            </p>
          </SlideIn>
          <Stats
            className="mx-auto mt-8 max-w-4xl"
            items={[
              { value: "79", label: "Countries and regions" },
              { value: "1,200+", label: "Stores" },
              { value: "8", label: "Research centres" },
              { value: "6", label: "Factories" },
            ]}
          />
          <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-6">
            {milestones.map(([year, text], index) => (
              <SlideIn as="li" key={year} from={sideFor(index, 6)} delay={index * 0.05}>
                <div className="relative border-t border-white/25 pt-4">
                  <span aria-hidden className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-[#9cc83c]" />
                  <h3 className="font-display text-2xl font-semibold">{year}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/70">{text}</p>
                </div>
              </SlideIn>
            ))}
          </ol>
        </div>
      </section>

      <Section>
        <SectionIntro title="Find the right XPENG" body="SUVs, a sedan and a seven-seat family car. Our team confirms equipment and availability for Ghana." />
        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 lg:gap-x-8">
          {models.models.map((model, index) => (
            <SlideIn key={model.id} from={sideFor(index, 3)}>
              <Link href={model.href} className="group block text-center">
                <Image src={`/models/finder/${model.id}.webp`} alt="" width={1800} height={605} quality={85} sizes="(min-width: 1024px) 420px, 50vw" className="h-auto w-full transition-transform duration-500 group-hover:scale-105" />
                <span className="mt-3 block text-lg font-semibold text-mist">{model.name}</span>
                <span className="mt-0.5 block text-[13px] text-[#0e0e0c]/65">{model.tagline}</span>
              </Link>
            </SlideIn>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <SectionIntro title="How we look after you" body={`${site.ghanaNotes.roads} ${site.ghanaNotes.charging}`} />
        <div className="mt-7">
          <PhotoCards
            columns={4}
            items={[
              { title: "Test drives", body: "Drive an XPENG on Ghana's roads before you decide.", image: "/models/g9/drive", action: { href: "/test-drive", label: "Book" } },
              { title: "Showrooms", body: "See the cars and ask your questions in person.", image: "/models/g9/design-5", action: { href: "/showrooms", label: "Find one" } },
              { title: "Charging", body: "Help to choose the right setup for your home.", image: "/models/gx/kunpeng-1", action: { href: "/charging-points", label: "Learn more" } },
              { title: "Ownership", body: "Warranty, service and advice after delivery.", image: "/models/g7/family", action: { href: "/ownership", label: "Learn more" } },
            ]}
          />
        </div>
      </Section>

      <CtaBand
        title="Come and meet us"
        body={`Visit the team in ${site.cities.slice(0, -1).join(", ")} or ${site.cities.at(-1)}.`}
        image="/models/gx/rear"
        actions={[
          { href: "/test-drive", label: "Book a Test Drive" },
          { href: "/contact", label: "Contact us" },
        ]}
      />
      <Notes items={["Company figures: xpeng.com, December 2026."]} />
    </div>
  );
}
