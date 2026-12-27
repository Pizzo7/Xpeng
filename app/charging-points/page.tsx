import Link from "next/link";
import { Blocks } from "@/components/info/Blocks";
import { ChargingPoints } from "@/components/info/ChargingPoints";
import { CtaBand, InfoHero, Notes, Section, SectionIntro, Split, Steps } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { discover } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Charging",
  description: "How to charge an XPENG at home and on the road in Ghana.",
  path: "/charging-points",
});

/** 10 to 80% on a fast enough DC charger. Same figures as the model pages. */
const times = [
  ["gx", "XPENG GX", "11.4 min", "800V, 5C"],
  ["g9", "XPENG G9", "12 min", "800V silicon carbide"],
  ["g6", "XPENG G6", "12 min", "Up to 451 kW"],
  ["x9", "XPENG X9", "12 min", "800V, 5C"],
  ["p7-plus", "XPENG P7+", "12 min", "Up to 446 kW"],
] as const;

export default function ChargingPage() {
  const content = discover.chargingPoints;

  return (
    <div className="bg-white">
      <InfoHero
        title="Charging made simple"
        body="Charge while you sleep, and top up when you are out."
        media={{ image: "/models/p7-plus/hero-film", video: "/models/p7-plus/hero-film.mp4" }}
        actions={[
          { href: "/contact?intent=charging", label: "Ask about charging" },
          { href: "#points", label: "Charging points" },
        ]}
      />

      <Section>
        <Split image="/models/g7/villa" title="At home, overnight">
          <p>Plug in when you arrive and wake up to a charged car. For most people this covers daily driving.</p>
          <ul className="space-y-2.5">
            {["Set a time, so the car charges when it suits you.", "Lock the charger, so only your family can use it.", "Follow the charge from the XPENG app."].map((line) => (
              <li key={line} className="flex gap-3">
                <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9cc83c]" />
                {line}
              </li>
            ))}
          </ul>
        </Split>
      </Section>
      <Section joined>
        <Split image="/models/g6/charging" title="On the road, in minutes" flip>
          <p>{content.intro}</p>
          <p>XPENG batteries are built for very fast charging. On a strong enough DC charger, 10 to 80% takes about 12 minutes. On a slower charger it takes longer.</p>
        </Split>
      </Section>

      <Section tone="soft">
        <SectionIntro title="How fast is each model?" body="From 10 to 80% on a DC charger that is powerful enough." />
        <ul className="mt-6 border-t border-black/20">
          {times.map(([id, name, time, system], index) => (
            <SlideIn as="li" key={id} from={index % 2 === 0 ? "left" : "right"}>
              <Link href={`/models/${id}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 border-b border-black/10 py-4 sm:grid-cols-[1.2fr_1fr_auto]">
                <span className="text-lg font-semibold text-mist transition-colors group-hover:text-[#6d9427]">{name}</span>
                <span className="order-3 col-span-2 text-sm text-[#0e0e0c]/65 sm:order-none sm:col-span-1">{system}</span>
                <span className="font-display text-2xl font-semibold text-mist sm:text-3xl">{time}</span>
              </Link>
            </SlideIn>
          ))}
        </ul>
        <p className="mt-4 text-sm text-[#0e0e0c]/65">The G7 also uses an 800V, 5C system. Ask us for its charging time.</p>
      </Section>

      <Section id="points">
        <SectionIntro title={content.headline} body={content.subheadline} />
        <ChargingPoints points={content.points} />
      </Section>

      <Blocks
        blocks={[
          {
            type: "film",
            title: "No charger nearby? The GX carries on",
            body: "Its range extender makes electricity as you drive, so a long trip does not depend on a charger.",
            image: "/models/gx/hero-film",
            video: "/models/gx/hero-film.mp4",
          },
        ]}
      />

      <Section>
        <SectionIntro title="Getting a home charger" className="mb-7" />
        <Steps
          items={[
            { title: "Tell us how you drive", body: "Your daily distance, your model and where you park." },
            { title: "Check your power supply", body: "A qualified electrician checks what your home can handle." },
            { title: "Install safely", body: "The charger is fitted, earthed and tested." },
            { title: "Plug in", body: "Set your charging time and you are ready." },
          ]}
        />
      </Section>

      <CtaBand
        title="Not sure what you need?"
        body="Tell us where you live and how far you drive. We will suggest a setup."
        image="/models/x9/home"
        actions={[
          { href: "/contact?intent=charging", label: "Ask our team" },
          { href: "/ownership", label: "Ownership guide" },
        ]}
      />
      <Notes
        items={[
          "Charging times are the manufacturer's figures. For the G6 and P7+ they are for the electric version. Real times depend on the charger, the battery and the temperature.",
          "Always confirm a charging point before you travel. Hours, connectors and access can change.",
        ]}
      />
    </div>
  );
}
