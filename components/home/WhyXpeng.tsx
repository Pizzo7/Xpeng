import Image from "next/image";
import Link from "next/link";
import { PinnedRail, RailCard } from "@/components/motion/PinnedRail";

const cards = [
  {
    title: "NGP",
    body: "Intelligent driving assistance – easy to drive, easy to park. (Subject to pending regulatory approval)",
    image: "/models/gx/drive.webp",
  },
  {
    title: "Xmart OS",
    body: "From driving cockpit to intelligent space.",
    image: "/home/xmart-os.webp",
  },
  {
    title: "OTA",
    body: "New experience brought to you with each upgrade.",
    image: "/home/ota.webp",
  },
  {
    title: "Safety",
    body: "Euro NCAP five-star safety – tested rigorously, trusted always.",
    image: "/models/g7/battery.webp",
  },
];

export function WhyXpeng() {
  return (
    <PinnedRail
      id="why-xpeng"
      intro={
        <>
          <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight lg:whitespace-nowrap">
            Why Choose XPENG
          </h2>
          <p className="mt-3 max-w-[390px] text-[15px] leading-[1.45] text-[#0e0e0c]/65">
            Drive smarter. Ride safer. NGP, Xmart OS and OTA keep evolving –
            backed by Euro NCAP five-star safety.
          </p>
          <Link
            href="/about"
            className="mt-5 inline-flex h-[34px] items-center rounded-[3px] border border-mist px-8 text-xs font-semibold text-mist transition-colors hover:bg-mist hover:text-white"
          >
            Discover XPENG
          </Link>
        </>
      }
    >
      {cards.map((card, i) => (
        <RailCard
          key={card.title}
          title={card.title}
          body={card.body}
          number={i + 1}
          media={
            <Image
              src={card.image}
              alt=""
              fill
              quality={85}
              sizes="(min-width: 1024px) 48vw, (min-width: 640px) 640px, 120vw"
              className="object-cover"
            />
          }
        />
      ))}
    </PinnedRail>
  );
}
