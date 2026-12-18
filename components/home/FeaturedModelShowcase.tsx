"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SkeletonImage } from "@/components/media/SkeletonImage";
import { Reveal, TiltCard } from "@/components/motion";
import { getFeaturedModel, site } from "@/lib/data";

/** Home spotlight for the featured model — showroom-style stagger + tilt */
export function FeaturedModelShowcase() {
  const model = getFeaturedModel();
  const keySpecs = model.specRows;
  const lead = model.features[0];
  // Pick a column count that fills every row, so no grey gaps show
  const featureCols =
    model.features.length % 4 === 0
      ? "lg:grid-cols-4"
      : model.features.length % 3 === 0
        ? "lg:grid-cols-3"
        : "lg:grid-cols-2";
  const leadImage = model.gallery[0];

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
              className="overflow-hidden border border-transparent bg-ink transition-colors hover:border-mist"
            >
              <div className="relative aspect-[4/3] bg-ink-muted">
                <SkeletonImage
                  src={leadImage?.src ?? "/brand/xpeng_models/Xpeng-G7-8.jpg"}
                  alt={leadImage?.alt ?? model.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain object-center p-6"
                />
              </div>
              <div className="space-y-3 p-6">
                <h3 className="font-display text-2xl text-mist">
                  {lead?.title ?? model.name}
                </h3>
                <p className="leading-relaxed text-mist-dim">
                  {lead?.description ?? model.subheadline}
                </p>
              </div>
            </TiltCard>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <TiltCard
              as="article"
              className="overflow-hidden border border-transparent bg-ink transition-colors hover:border-mist"
            >
              <div className="relative aspect-[4/3] bg-ink-muted">
                <SkeletonImage
                  src="/images/pic_20260412172739_26767.jpg.jpeg"
                  alt="XPENG electric SUV on a city terrace"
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
                  Composed electric power for Ghana’s roads, from city streets
                  to coastal stretches, with a planted stance and quiet
                  confidence.
                </p>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        <Reveal className="mt-6 grid gap-px overflow-hidden rounded-sm bg-[color:var(--ink-muted)] shadow-card">
          <dl
            className={[
              "grid grid-cols-2 gap-px",
              keySpecs.length > 3 ? "md:grid-cols-4" : "md:grid-cols-3",
            ].join(" ")}
          >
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

          <div
            className={[
              "grid gap-px bg-[color:var(--ink-muted)] sm:grid-cols-2",
              featureCols,
            ].join(" ")}
          >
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
              <p className="text-xs font-medium uppercase tracking-brand text-mist">
                Ghana roads
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-mist-dim">
                {site.ghanaNotes.roads}
              </p>
            </aside>
            <aside className="bg-white px-4 py-4 sm:px-5 sm:py-5">
              <p className="text-xs font-medium uppercase tracking-brand text-mist">
                Charging in Ghana
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-mist-dim">
                {site.ghanaNotes.charging}
              </p>
            </aside>
          </div>

          <div className="flex flex-wrap items-center gap-4 bg-white px-4 py-4 sm:px-5">
            <Button
              href={`/models/${model.id}/features`}
              variant="gold"
              size="sm"
            >
              Features and details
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
