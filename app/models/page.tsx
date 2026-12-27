import Link from "next/link";
import { Suspense } from "react";
import { ModelsExplorer } from "@/components/models/ModelsExplorer";
import { ModelsHero } from "@/components/models/ModelsHero";
import { SlideIn } from "@/components/motion";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Models",
  description:
    "Explore the XPENG lineup in Ghana. SUV, sedan, and MPV. Specs and availability are confirmed model by model.",
  path: "/models",
});

const wrap = "mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10";

export default function ModelsPage() {
  return (
    <>
      <ModelsHero />

      <section className="section-gap overflow-hidden bg-[#f6f6f3]">
        <div className={wrap}>
          <Suspense fallback={<div className="min-h-[60rem]" />}>
            <ModelsExplorer />
          </Suspense>
          <p className="mt-6 text-xs leading-relaxed text-[#0e0e0c]/65">
            Figures are published by the manufacturer and are not yet confirmed for Ghana. NEDC, CLTC and WLTP are
            different range tests, so compare them with care. See each model page for details.
          </p>
        </div>
      </section>

      <section className="section-gap overflow-hidden bg-[#0e0e0c] text-white">
        <div className={`${wrap} flex flex-col gap-7 md:flex-row md:items-center md:justify-between`}>
          <SlideIn from="left">
            <h2 className="font-display text-3xl sm:text-[42px] sm:leading-tight">Not sure which one fits?</h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/75">
              Tell us how you drive and who comes along. We will suggest a model and arrange a visit.
            </p>
          </SlideIn>
          <SlideIn from="right" className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex h-11 items-center rounded-[3px] bg-white px-7 text-[13px] font-semibold text-[#0e0e0c] transition-colors hover:bg-[#b7dc68]">
              Ask our team
            </Link>
            <Link href="/test-drive" className="inline-flex h-11 items-center rounded-[3px] border border-white px-7 text-[13px] font-semibold text-white transition-colors hover:bg-white hover:text-[#0e0e0c]">
              Book a Test Drive
            </Link>
          </SlideIn>
        </div>
      </section>
    </>
  );
}
