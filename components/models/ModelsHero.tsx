import Photo from "@/components/ui/Photo";
import { models } from "@/lib/data";
import { imageUrl } from "@/lib/media";

/** Models page hero: the featured model photo with the page title. */
export function ModelsHero() {
  const featured = models.models.find((model) => model.featured) ?? models.models[0];
  return (
    <section className="relative flex min-h-[56svh] items-end overflow-hidden bg-mist">
      {featured ? (
        <Photo
          src={imageUrl(featured.image)}
          alt={`${featured.fullName} exterior`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : null}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/30"
      />
      <div className="relative z-10 w-full px-5 pb-9 sm:px-8 sm:pb-11 lg:px-10">
        <h1 className="font-display text-[clamp(2rem,5vw,4.5rem)] font-semibold uppercase leading-[0.95] text-white">
          {models.headline}
        </h1>
        <p className="mt-4 max-w-xl text-base text-white sm:text-lg">
          {models.subheadline}
        </p>
      </div>
    </section>
  );
}
