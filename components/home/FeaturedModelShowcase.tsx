"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { InViewVideo } from "@/components/media/InViewVideo";
import { SkeletonImage } from "@/components/media/SkeletonImage";
import { Reveal, TiltCard } from "@/components/motion";
import { getFeaturedModel, site } from "@/lib/data";

function CardVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  return (
    <InViewVideo
      src={src}
      poster={poster}
      label={label}
      className="aspect-[4/3]"
    />
  );
}

/** Home spotlight for the featured model — showroom-style stagger + tilt */
export function FeaturedModelShowcase() {
  const model = getFeaturedModel();

  const keySpecs = [
    { label: "Range", value: model.specs.range },
    { label: "Acceleration", value: model.specs.acceleration },
    { label: "Battery", value: model.specs.battery },
    { label: "Charging", value: model.specs.charging },
  ];

  return (
    <section className="bg-ink pb-section-sm pt-6 sm:pb-section sm:pt-8">
      <Container>
        <Reveal direction="left">
          <SectionHeading
            title={model.headline}
            description={model.subheadline}
          />
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Reveal direction="left">
            <TiltCard
              as="article"
              className="overflow-hidden border border-transparent bg-ink transition-colors hover:border-gold/40"
            >
              <CardVideo
                src="/videos/xpeng_x9_intelligent_parking.mp4"
                poster="/videos/posters/xpeng_x9_intelligent_parking.jpg"
                label="XPENG intelligent parking"
              />
              <div className="space-y-3 p-6">
                <h3 className="font-display text-2xl text-mist">
                  Intelligent Parking
                </h3>
                <p className="leading-relaxed text-mist-dim">
                  Park with precision in tight city spaces — cameras and sensors
                  guide every move so everyday manoeuvres feel effortless.
                </p>
              </div>
            </TiltCard>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <TiltCard
              as="article"
              className="overflow-hidden border border-transparent bg-ink transition-colors hover:border-gold/40"
            >
              <div className="relative aspect-[4/3] bg-ink-muted">
                <SkeletonImage
                  src="/images/pic_20260412172739_26767.jpg.jpeg"
                  alt="XPENG GX on a city terrace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 p-6">
                <h3 className="font-display text-2xl text-mist">
                  Road presence
                </h3>
                <p className="leading-relaxed text-mist-dim">
                  Composed electric power for Ghana’s roads — from city streets
                  to coastal stretches, with a planted stance and quiet
                  confidence.
                </p>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        <Reveal className="mt-6 grid gap-px overflow-hidden rounded-sm bg-[color:var(--ink-muted)] shadow-card">
          <dl className="grid grid-cols-2 gap-px md:grid-cols-4">
            {keySpecs.map((spec) => (
              <div key={spec.label} className="bg-white px-4 py-4 sm:px-5 sm:py-5">
                <dt className="text-xs font-medium uppercase tracking-brand text-mist-dim">
                  {spec.label}
                </dt>
                <dd className="mt-1 break-words font-display text-lg leading-tight text-mist sm:text-xl">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-px bg-[color:var(--ink-muted)] sm:grid-cols-2 lg:grid-cols-4">
            {model.features.map((feature) => (
              <article key={feature.id} className="bg-white px-4 py-4 sm:px-5 sm:py-5">
                <h3 className="font-display text-lg text-mist">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mist-dim">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-px bg-[color:var(--ink-muted)] md:grid-cols-2">
            <aside className="bg-white px-4 py-4 sm:px-5 sm:py-5">
              <p className="text-xs font-medium uppercase tracking-brand text-gold">
                Ghana roads
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-mist-dim">
                {site.ghanaNotes.roads}
              </p>
            </aside>
            <aside className="bg-white px-4 py-4 sm:px-5 sm:py-5">
              <p className="text-xs font-medium uppercase tracking-brand text-gold">
                Charging in Ghana
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-mist-dim">
                {site.ghanaNotes.charging}
              </p>
            </aside>
          </div>

          <div className="flex flex-wrap items-center gap-4 bg-white px-4 py-4 sm:px-5">
            <Button href="/models" variant="gold" size="sm">
              Explore models
            </Button>
            <Button href="/models" variant="ghost" size="sm">
              All models
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
