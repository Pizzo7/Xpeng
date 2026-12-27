import Link from "next/link";
import { CountUp, FadeIn, ParallaxImage } from "@/components/model/Motion";

const stats = [
  { value: "1,200+ km", label: "NEDC combined range" },
  { value: "5.1 s", label: "0 to 100 km/h" },
  { value: "11.4 min", label: "Ultra-fast charge" },
  { value: "6", label: "Seats" },
];

/** Dark spotlight on the focus model, like the Physical AI band on xpeng.com. */
export function GxSpotlight() {
  return (
    <section className="relative overflow-hidden bg-[#0e0e0c] py-20 text-white sm:py-28">
      <div className="absolute inset-0 opacity-45">
        <ParallaxImage src="/models/gx/cabin.webp" />
      </div>
      <FadeIn className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a9cc63]">
          XPENG GX
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-5xl">
          Luxurious technology, a unique layout
        </h2>
        <p className="mt-3 max-w-xl text-sm text-white/85 sm:text-base">
          A full-size six-seat flagship with a Kunpeng super range-extender, a
          first-class cabin and aviation-grade safety.
        </p>
        <dl className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-3xl sm:text-4xl"><CountUp value={stat.value} /></dt>
              <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/70">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
        <Link
          href="/models/gx"
          className="mt-10 inline-flex text-xs font-semibold uppercase tracking-[0.14em] text-[#a9cc63] hover:underline"
        >
          Learn more about the GX
        </Link>
      </FadeIn>
    </section>
  );
}
