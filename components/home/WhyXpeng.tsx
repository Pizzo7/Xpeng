import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion";

const topics = [
  {
    id: "ngp",
    title: "NGP",
    body: "Navigation Guided Pilot assists on suitable roads. Availability in Ghana is subject to regulatory approval.",
  },
  {
    id: "xmart-os",
    title: "Xmart OS",
    body: "The in-car system for maps, media, and vehicle controls, laid out so the drive stays the focus.",
  },
  {
    id: "ota",
    title: "OTA updates",
    body: "Over-the-air software updates can refine the car after delivery, without a workshop visit for every change.",
  },
  {
    id: "safety",
    title: "Euro NCAP",
    body: "Euro NCAP five-star safety on awarded XPENG models.",
  },
];

/** Home technology cards — same divided white panel as the featured specs. */
export function WhyXpeng() {
  return (
    <section id="why-xpeng" className="scroll-mt-24 bg-ink py-section-sm sm:py-section">
      <Container>
        <Reveal>
          <SectionHeading
            title="Why XPENG"
            description="Intelligent driving, a clear cabin system, updates after delivery, and awarded safety."
          />
        </Reveal>
        <div className="mt-6 grid gap-px overflow-hidden rounded-sm bg-[color:var(--ink-muted)] shadow-card sm:grid-cols-2">
          {topics.map((topic) => (
            <article
              key={topic.id}
              id={topic.id}
              className="scroll-mt-24 bg-white px-5 py-5 sm:px-6 sm:py-6"
            >
              <h3 className="font-display text-lg text-mist">{topic.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-dim">
                {topic.body}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
