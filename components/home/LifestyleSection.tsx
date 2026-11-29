"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem, TiltCard } from "@/components/motion";
import { LifestyleParallaxMedia } from "@/components/home/LifestyleParallaxMedia";
import { SkeletonImage } from "@/components/media/SkeletonImage";
import { getFeaturedModel } from "@/lib/data";

export function LifestyleSection() {
  const lifestyle = getFeaturedModel().lifestyle;

  if (lifestyle.length === 0) return null;

  return (
    <section className="py-section-sm sm:py-section bg-ink-soft">
      <Container>
        <Reveal direction="left">
          <SectionHeading
            title="Made for the road — and the people in it"
            description="Coastal weekends, city evenings, and family days across Ghana."
          />
        </Reveal>

        <Stagger className="mt-6 grid gap-4 lg:grid-cols-2">
          {lifestyle.map((item, index) => (
            <StaggerItem
              key={item.id}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <TiltCard
                as="article"
                className="overflow-hidden border border-transparent bg-ink transition-colors hover:border-mist"
              >
                {item.id === "interior-lux" ? (
                  <div className="relative aspect-video bg-ink-muted">
                    <SkeletonImage
                      src="/images/pic_20260519165228_02157.jpg.jpeg"
                      alt="XPENG electric SUV beside a reflecting pool"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <LifestyleParallaxMedia
                    video={item.video}
                    poster={item.poster}
                    alt={item.title}
                  />
                )}
                <div className="space-y-3 p-6">
                  <h3 className="font-display text-2xl text-mist">{item.title}</h3>
                  <p className="leading-relaxed text-mist-dim">
                    {item.description}
                  </p>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
