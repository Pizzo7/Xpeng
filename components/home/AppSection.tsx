import Image from "next/image";
import { FadeIn } from "@/components/model/Motion";

const APP_STORE_URL = "https://apps.apple.com/app/xpeng/id1538089870";
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.xiaopeng.globalcarinfo";

/** XPENG App promo at the bottom of the home page, like xpeng.com. */
export function AppSection() {
  return (
    <section id="xpeng-app" className="scroll-mt-16 section-gap bg-[#fbfbf8] px-5 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-2 md:gap-16">
        <FadeIn x={-24} y={0}>
          <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-[#e9e9e7] to-[#f6f6f3]">
            <Image
              src="/app/xpeng-app-screens.webp"
              alt="The XPENG App on three phones"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain object-bottom px-6 pt-8"
            />
          </div>
        </FadeIn>
        <FadeIn x={24} y={0}>
          <h2 className="font-display text-2xl text-mist sm:text-3xl">XPENG App</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-mist/70">
            The XPENG App allows you to schedule maintenance and other services
            at times and dealerships that suit you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-80"
            >
              <Image src="/app/appstore.png" alt="Download on the App Store" width={600} height={200} sizes="150px" className="h-11 w-auto" />
            </a>
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-80"
            >
              <Image src="/app/google-play.png" alt="Get it on Google Play" width={600} height={200} sizes="150px" className="h-11 w-auto" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
