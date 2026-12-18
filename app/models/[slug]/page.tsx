import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion";
import { ModelShowcase } from "@/components/vehicle/ModelShowcase";
import { SpecsTable } from "@/components/vehicle/SpecsTable";
import { FeatureHighlights } from "@/components/vehicle/FeatureHighlights";
import { Button } from "@/components/ui/Button";
import { getModelDetail, getModelSlugs } from "@/lib/data";
import { formatGhs } from "@/lib/format";
import { getModelSpinVideo } from "@/lib/modelMedia";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getModelSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = getModelDetail(slug);
  if (!model) return { title: "Model" };
  const title = model.name.startsWith("XPENG")
    ? model.name
    : `XPENG ${model.name}`;
  return pageMetadata({
    title,
    description: model.subheadline,
    path: `/models/${slug}`,
  }) satisfies Metadata;
}

export default async function ModelDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const model = getModelDetail(slug);
  if (!model) notFound();

  const hasVisual =
    Boolean(getModelSpinVideo(model.id)) ||
    model.colors.length > 0 ||
    model.gallery.length > 0;

  return (
    <div className="pb-28 sm:pb-section md:pb-section">
      <section className="bg-ink-soft pt-8 pb-5 sm:pt-10 sm:pb-6">
        <Container>
          <Reveal>
            <SectionHeading
              title={model.name}
              description={model.subheadline}
            />
          </Reveal>
        </Container>
      </section>

      <Container className="mt-6 space-y-12 sm:mt-8 sm:space-y-14">
        {hasVisual ? (
          <Reveal>
            <ModelShowcase
              modelId={model.id}
              colors={model.colors}
              gallery={model.gallery}
              modelName={model.name}
              priceGhs={model.priceGhs}
              priceNote={model.priceNote}
            />
          </Reveal>
        ) : null}

        {model.detailGroups && model.detailGroups.length > 0 ? (
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 bg-ink-soft px-4 py-5 shadow-card sm:px-6">
              <p className="max-w-xl text-sm leading-relaxed text-mist-dim">
                See the full specification, technology and cabin details for
                the {model.name}.
              </p>
              <Button
                href={`/models/${model.id}/features`}
                variant="gold"
                size="sm"
              >
                Features and details
              </Button>
            </div>
          </Reveal>
        ) : null}

        <div>
          <Reveal>
            <h2 className="mb-5 font-display text-2xl text-mist sm:text-3xl">
              Specifications
            </h2>
          </Reveal>
          <div className="border border-transparent bg-ink-soft px-4 shadow-card sm:px-6 lg:px-8">
            <SpecsTable rows={model.specRows} />
          </div>
        </div>

        {model.features.length > 0 ? (
          <div>
            <Reveal>
              <h2 className="mb-5 font-display text-2xl text-mist sm:text-3xl">
                Features
              </h2>
            </Reveal>
            <FeatureHighlights features={model.features} />
          </div>
        ) : null}
      </Container>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-transparent bg-white px-4 py-3 shadow-card md:hidden">
        <div className="mx-auto flex max-w-content items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-brand text-mist-dim">
              From
            </p>
            <p className="font-display text-lg text-mist">
              {model.priceGhs > 0 ? formatGhs(model.priceGhs) : "Ask for pricing"}
            </p>
          </div>
          <Button
            href={`/test-drive?model=${model.id}`}
            variant="gold"
            size="sm"
          >
            Book a Test Drive
          </Button>
        </div>
      </div>
    </div>
  );
}
