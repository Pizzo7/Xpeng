import Photo from "@/components/ui/Photo";
import { SlideIn } from "@/components/motion/SlideIn";
import { site } from "@/lib/data";
import { imageUrl } from "@/lib/media";

/** Promo for the brand's phone app. Hidden when the app is switched off in site/config.json. */
export function AppSection() {
  const { title, body, image, imageAlt } = site.app;
  if (!site.pages.app) return null;

  return (
    <section id="app" className="scroll-mt-16 section-gap bg-panel-light px-5 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-2 md:gap-16">
        <SlideIn from="left">
          <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-panel-cool to-ink-soft">
            <Photo
              src={imageUrl(image)}
              alt={imageAlt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain object-bottom px-6 pt-8"
            />
          </div>
        </SlideIn>
        <SlideIn from="right">
          <h2 className="font-display text-2xl text-mist sm:text-3xl">{title}</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-mist/70">
            {body}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {site.links.appStore ? (
              <a
                href={site.links.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
              >
                <Photo src="/app/appstore.png" alt="Download on the App Store" width={600} height={200} sizes="150px" className="h-11 w-auto" />
              </a>
            ) : null}
            {site.links.googlePlay ? (
              <a
                href={site.links.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
              >
                <Photo src="/app/google-play.png" alt="Get it on Google Play" width={600} height={200} sizes="150px" className="h-11 w-auto" />
              </a>
            ) : null}
          </div>
        </SlideIn>
      </div>
    </section>
  );
}
