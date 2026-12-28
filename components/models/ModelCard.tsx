import Photo from "@/components/ui/Photo";
import Link from "next/link";
import { models } from "@/lib/data";
import { imageUrl } from "@/lib/media";
import type { ModelItem, PageStat } from "@/lib/types";

const primary =
  "inline-flex h-10 items-center rounded-[3px] bg-mist px-5 text-xs font-semibold text-white transition-colors hover:bg-accent";
const secondary =
  "inline-flex h-10 items-center rounded-[3px] border border-black/25 px-5 text-xs font-semibold text-mist transition-colors hover:border-mist";

export type CardModel = ModelItem & { stats: PageStat[] };

const categoryName = (id: string) => models.categories.find((category) => category.id === id)?.label ?? id;

/** One model: photo, key figures and what to do next. `wide` is the lead card. */
export function ModelCard({ model, wide = false }: { model: CardModel; wide?: boolean }) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[2px] border border-black/10 bg-white ${wide ? "lg:grid lg:grid-cols-[1.55fr_1fr]" : ""}`}
    >
      <Link
        href={model.href}
        tabIndex={-1}
        aria-hidden
        className={`relative block overflow-hidden bg-panel ${wide ? "aspect-[16/10] lg:aspect-auto lg:min-h-[480px]" : "aspect-[16/10]"}`}
      >
        <Photo
          src={imageUrl(model.image)}
          alt=""
          fill
          sizes={wide ? "(min-width: 1024px) 1100px, 130vw" : "(min-width: 1024px) 760px, 130vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>
      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className={`font-display font-semibold text-mist ${wide ? "text-3xl lg:text-5xl" : "text-2xl"}`}>
            <Link href={model.href} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist">
              {model.fullName}
            </Link>
          </h3>
          <span className="shrink-0 text-[13px] text-mist/65">{categoryName(model.category)}</span>
        </div>
        <p className={`mt-1.5 text-mist/65 ${wide ? "text-base" : "text-sm"}`}>{model.tagline}</p>
        {model.stats.length > 0 ? (
          <dl className={`mt-5 grid grid-cols-3 gap-3 border-t border-black/10 pt-4 ${wide ? "lg:mt-9 lg:pt-6" : ""}`}>
            {model.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[11px] leading-snug text-mist/65 sm:text-xs">{stat.label}</dt>
                <dd className={`font-semibold leading-tight text-mist ${wide ? "text-lg lg:text-2xl" : "text-base sm:text-lg"}`}>{stat.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className={`mt-auto flex flex-wrap gap-2.5 pt-6 ${wide ? "lg:mt-0 lg:pt-9" : ""}`}>
          <Link href={model.href} className={primary}>Explore {model.name}</Link>
          <Link href={`/test-drive?model=${model.id}`} className={secondary}>Test drive</Link>
        </div>
      </div>
    </article>
  );
}
