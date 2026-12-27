import { Hero } from "@/components/home/Hero";
import { WhyXpeng } from "@/components/home/WhyXpeng";
import { FilmShowcase } from "@/components/home/FilmShowcase";
import { ModelFinder } from "@/components/home/ModelFinder";
import { InteriorShowcase } from "@/components/home/InteriorShowcase";
import { MovingWorld } from "@/components/home/MovingWorld";
import { ExperienceBand } from "@/components/home/ExperienceBand";
import { NewsStrip } from "@/components/home/NewsStrip";
import { AppSection } from "@/components/home/AppSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Electric cars in Ghana",
  description:
    "Quiet power. Long range. Explore XPENG electric cars and book a test drive in Ghana.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ModelFinder />
      <FilmShowcase />
      <WhyXpeng />
      <InteriorShowcase />
      <ExperienceBand />
      <MovingWorld />
      <NewsStrip />
      <AppSection />
    </>
  );
}
