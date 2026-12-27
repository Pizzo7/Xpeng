import Image from "next/image";
import Link from "next/link";
import { AppSection } from "@/components/home/AppSection";
import { Blocks, Stats, wrap } from "@/components/info/Blocks";
import { ColorStudio } from "@/components/model/ColorStudio";
import { MediaFrame } from "@/components/model/MediaFrame";
import { ModelNav } from "@/components/model/ModelNav";
import { LoadIn } from "@/components/model/Motion";
import { SlideIn } from "@/components/motion/SlideIn";
import { models, site } from "@/lib/data";
import { telHref } from "@/lib/format";
import { sideFor } from "@/lib/slide";
import type { ModelPageData } from "@/lib/pages";

const solid =
  "inline-flex h-11 items-center justify-center rounded-[3px] border border-white bg-white px-7 text-[13px] font-semibold text-[#0e0e0c] transition-colors hover:bg-transparent hover:text-white";
const outline =
  "inline-flex h-11 items-center justify-center rounded-[3px] border border-white px-7 text-[13px] font-semibold text-white transition-colors hover:bg-white hover:text-[#0e0e0c]";

export function ModelPage({ page }: { page: ModelPageData }) {
  const others = models.models.filter((model) => model.id !== page.id);
  const testDriveHref = `/test-drive?model=${page.id}`;
  const whatsapp = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello, I would like to know more about the ${page.fullName}.`)}`;

  return (
    <div className="bg-white">
      <section className="relative flex h-[100svh] min-h-[600px] flex-col justify-between overflow-hidden bg-[#0e0e0c] text-white">
        <MediaFrame
          id={page.id}
          media={page.hero}
          alt={page.fullName}
          sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          priority
          className={page.hero.video ? "" : "hero-drift"}
          controlClassName="bottom-5 left-5 sm:left-8 lg:left-10"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/5 to-black/75" />
        <LoadIn delay={0.15} className="relative z-10 px-5 pt-[calc(64px+7vh)] text-center">
          <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-none">{page.fullName}</h1>
          <p className="mt-3 text-base sm:text-lg">{page.tagline}</p>
        </LoadIn>
        <LoadIn delay={0.4} className="relative z-10 px-3 pb-20 sm:pb-12">
          <Stats items={page.stats} className="mx-auto max-w-3xl" />
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href={testDriveHref} className={solid}>Book a Test Drive</Link>
            <Link href={`/contact?intent=quote&model=${page.id}`} className={outline}>Request a Quote</Link>
          </div>
        </LoadIn>
      </section>

      <ModelNav
        name={page.fullName}
        shortName={page.name}
        testDriveHref={testDriveHref}
        items={[
          { id: "colors", label: "Overview" },
          ...page.chapters.map((chapter) => ({ id: chapter.id, label: chapter.nav })),
          { id: "specs", label: "Specs" },
        ]}
      />

      <ColorStudio page={page} />

      {page.chapters.map((chapter) => (
        <section key={chapter.id} id={chapter.id} className="scroll-mt-[63px]">
          <div className={`section-gap bg-white ${chapter === page.chapters[0] ? "section-gap-joined" : ""}`}>
            <div className={`${wrap} grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16`}>
              <SlideIn from="left">
                <h2 className="text-balance font-display text-3xl text-mist sm:text-5xl sm:leading-[1.08]">{chapter.title}</h2>
              </SlideIn>
              <SlideIn from="right">
                <p className="text-[15px] leading-relaxed text-[#0e0e0c]/65 sm:text-base">{chapter.body}</p>
              </SlideIn>
            </div>
          </div>
          <Blocks id={page.id} name={page.name} blocks={chapter.blocks} joinFirst />
        </section>
      ))}

      <section id="specs" className="section-gap scroll-mt-[63px] bg-white">
        <div className={wrap}>
          <SlideIn from="left">
            <h2 className="font-display text-3xl text-mist sm:text-5xl">Specifications</h2>
            <p className="mt-3 text-[15px] text-[#0e0e0c]/65">Planned for Ghana: {page.trim}</p>
          </SlideIn>
          <div className="mt-6">
            {page.specs.map((group, index) => (
              <SlideIn key={group.title} from={sideFor(index, 2)}>
                <div className="grid gap-x-10 border-t border-black/20 py-5 md:grid-cols-[240px_1fr]">
                  <h3 className="pb-3 text-lg font-semibold text-mist">{group.title}</h3>
                  <dl>
                    {group.rows.map((row) => (
                      <div key={row.label} className="flex justify-between gap-6 border-b border-black/[0.07] py-2.5 text-sm last:border-0">
                        <dt className="text-[#0e0e0c]/65">{row.label}</dt>
                        <dd className="text-right font-medium text-mist">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </SlideIn>
            ))}
          </div>
          {page.warranty ? (
            <div className="mt-4 grid gap-px overflow-hidden rounded-[2px] bg-white/15 text-white sm:grid-cols-2">
              {[
                ["5 years", "Vehicle warranty"],
                ["8 years", "Battery and motors warranty"],
              ].map(([value, label], index) => (
                <div key={label} className="bg-[#0e0e0c] px-6 py-7 text-center">
                  <SlideIn from={index === 0 ? "left" : "right"}>
                    <p className="font-display text-4xl font-semibold">{value}</p>
                    <p className="mt-1.5 text-sm text-white/75">{label}</p>
                    <p className="mt-1 text-xs text-white/50">Terms and conditions apply</p>
                  </SlideIn>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-[#0e0e0c] text-white md:min-h-[60vh]">
        <MediaFrame id={page.id} media={page.cta} sizes="(min-width: 768px) 110vw, 220vw" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        <div className={`${wrap} relative z-10 w-full py-16`}>
          <SlideIn from="left" className="max-w-lg">
            <h2 className="text-balance font-display text-3xl sm:text-5xl sm:leading-[1.08]">See the {page.name} in person</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/85">
              Sit inside, ask your questions and take it for a drive in Accra, Takoradi or Kumasi.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={testDriveHref} className={solid}>Book a Test Drive</Link>
              <Link href="/showrooms" className={outline}>Find a Showroom</Link>
            </div>
            <p className="mt-6 text-sm text-white/85">
              Call{" "}
              <a href={telHref(site.phone)} className="font-semibold text-white underline-offset-4 hover:underline">{site.phone}</a>{" "}
              or{" "}
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline-offset-4 hover:underline">chat on WhatsApp</a>
            </p>
          </SlideIn>
        </div>
      </section>

      <section className="section-gap overflow-hidden bg-white">
        <div className={wrap}>
          <SlideIn className="text-center">
            <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">Explore other models</h2>
          </SlideIn>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {others.map((model, index) => (
              <SlideIn key={model.id} from={sideFor(index, 5)}>
                <Link href={model.href} className="group block text-center">
                  <Image
                    src={`/models/finder/${model.id}.webp`}
                    alt=""
                    width={1800}
                    height={605}
                    sizes="(min-width: 1024px) 260px, 50vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="mt-3 block text-base font-semibold text-mist">{model.name}</span>
                  <span className="mt-0.5 block text-[13px] text-[#0e0e0c]/65">{model.tagline}</span>
                </Link>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      <AppSection />

      <div className="bg-white py-8">
        <details className={`${wrap} group text-xs leading-relaxed text-[#0e0e0c]/65`}>
          <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-mist [&::-webkit-details-marker]:hidden">
            Notes and disclaimers
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M5 9l7 7 7-7" />
            </svg>
          </summary>
          <ol className="mt-3 max-w-4xl list-decimal space-y-1.5 pl-4">
            {page.footnotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ol>
        </details>
      </div>
    </div>
  );
}
