import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion";
import { SkeletonImage } from "@/components/media/SkeletonImage";
import { FeatureHighlights } from "@/components/vehicle/FeatureHighlights";
import { SpecsTable } from "@/components/vehicle/SpecsTable";
import { getModelDetail, getModelSlugs } from "@/lib/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Every model has a features and details page. */
function getFeaturesModel(slug: string) {
  return getModelDetail(slug);
}

export function generateStaticParams() {
  return getModelSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = getFeaturesModel(slug);
  if (!model) return { title: "Model" };
  const name = model.name.startsWith("XPENG") ? model.name : `XPENG ${model.name}`;
  return pageMetadata({
    title: `${name} features and details`,
    description: model.overview ?? model.subheadline,
    path: `/models/${slug}/features`,
  }) satisfies Metadata;
}

export default async function ModelFeaturesPage({ params }: PageProps) {
  const { slug } = await params;
  const model = getFeaturesModel(slug);
  if (!model) notFound();

  const image = model.gallery[0];
  const groups =
    model.detailGroups && model.detailGroups.length > 0
      ? model.detailGroups
      : model.specRows.length > 0
        ? [{ title: "Key specifications", rows: model.specRows }]
        : [];

  return (
    <div className="pb-section-sm sm:pb-section">
      <section className="bg-ink-soft pt-8 pb-5 sm:pt-10 sm:pb-6">
        <Container>
          <Reveal>
            <SectionHeading
              title={`${model.name} features and details`}
              description={model.overview ?? model.subheadline}
            />
          </Reveal>
        </Container>
      </section>

      <Container className="mt-6 space-y-12 sm:mt-8 sm:space-y-14">
        {image ? (
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden bg-ink-muted shadow-card sm:aspect-[16/7]">
              <SkeletonImage
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-contain object-center p-4 sm:p-8"
              />
            </div>
          </Reveal>
        ) : null}

        <div>
          <Reveal>
            <h2 className="mb-5 font-display text-2xl text-mist sm:text-3xl">
              Key features
            </h2>
          </Reveal>
          <FeatureHighlights features={model.features} />
        </div>

        <div className="space-y-8">
          <Reveal>
            <h2 className="font-display text-2xl text-mist sm:text-3xl">
              Details
            </h2>
          </Reveal>
          {groups.map((group) => (
            <section key={group.title} aria-labelledby={`group-${group.title}`}>
              <h3
                id={`group-${group.title}`}
                className="mb-2 font-display text-xl text-mist"
              >
                {group.title}
              </h3>
              <div className="border border-transparent bg-ink-soft px-4 shadow-card sm:px-6 lg:px-8">
                <SpecsTable rows={group.rows} />
              </div>
            </section>
          ))}
          <p className="max-w-3xl text-sm leading-relaxed text-mist-dim">
            {model.detailNote ??
              "Specifications, equipment and availability for Ghana are confirmed by our team. Contact us for the full details of this model."}
          </p>
        </div>

        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <Button href={`/test-drive?model=${model.id}`} variant="gold">
              Book a Test Drive
            </Button>
            <Button href="/contact?intent=quote" variant="secondary">
              Request a Quote
            </Button>
            <Button href={`/models/${model.id}`} variant="ghost">
              Back to {model.name}
            </Button>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
