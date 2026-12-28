import Link from "next/link";
import { Suspense } from "react";
import { ModelsExplorer } from "@/components/models/ModelsExplorer";
import { ModelsHero } from "@/components/models/ModelsHero";
import { SlideIn } from "@/components/motion/SlideIn";
import { models } from "@/lib/data";
import { getModelPage } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...models.meta, path: "/models" });

/** Cards show the headline and key figures of each model's own page. */
const cards = models.models.map((model) => {
  const page = getModelPage(model.id);
  return { ...model, tagline: page?.tagline ?? model.tagline, stats: page?.stats ?? [] };
});

const wrap = "mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10";

export default function ModelsPage() {
  return (
    <>
      <ModelsHero />

      <section className="section-gap overflow-hidden bg-ink-soft">
        <div className={wrap}>
          <Suspense fallback={<div className="min-h-[60rem]" />}>
            <ModelsExplorer cards={cards} />
          </Suspense>
          <p className="mt-6 text-xs leading-relaxed text-mist/65">
            {models.explorer.note}
          </p>
        </div>
      </section>

      <section className="section-gap overflow-hidden bg-mist text-white">
        <div className={`${wrap} flex flex-col gap-7 md:flex-row md:items-center md:justify-between`}>
          <SlideIn from="left">
            <h2 className="title-section">Not sure which one fits?</h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/75">
              Tell us how you drive and who comes along. We will suggest a model and arrange a visit.
            </p>
          </SlideIn>
          <SlideIn from="right" className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-light">
              Ask our team
            </Link>
            <Link href="/test-drive" className="btn btn-line-light">
              Book a Test Drive
            </Link>
          </SlideIn>
        </div>
      </section>
    </>
  );
}
