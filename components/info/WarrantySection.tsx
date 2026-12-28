import { Section } from "@/components/info/Parts";
import { SlideIn } from "@/components/motion/SlideIn";
import { servicesContent } from "@/lib/content";
import { site } from "@/lib/data";

/** Warranty years beside a short text. Used on the homepage and the services page. */
export function WarrantySection({ joined = false }: { joined?: boolean }) {
  const { title, body } = servicesContent.warranty;
  const { items, note } = site.warranty;
  if (items.length === 0) return null;

  return (
    <Section joined={joined}>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <SlideIn from="left">
          <h2 className="title-section text-mist">{title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-mist/65">{body}</p>
          <p className="mt-3 text-[13px] text-mist/65">{note}.</p>
        </SlideIn>
        <SlideIn from="right" className="grid grid-cols-2 gap-px overflow-hidden rounded-[2px] bg-white">
          {items.map(({ value, label }) => (
            <div key={label} className="bg-mist px-4 py-10 text-center text-white">
              <p className="font-display text-4xl sm:text-5xl">{value}</p>
              <p className="mt-2 text-sm text-white/75">{label}</p>
            </div>
          ))}
        </SlideIn>
      </div>
    </Section>
  );
}
