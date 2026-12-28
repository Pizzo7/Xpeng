import type { ReactNode } from "react";
import { AppSection } from "@/components/home/AppSection";
import { ExperienceBand } from "@/components/home/ExperienceBand";
import { FilmShowcase } from "@/components/home/FilmShowcase";
import { Hero } from "@/components/home/Hero";
import { InteriorShowcase } from "@/components/home/InteriorShowcase";
import { ModelFinder } from "@/components/home/ModelFinder";
import { NewsStrip } from "@/components/home/NewsStrip";
import { ValuesGrid } from "@/components/home/ValuesGrid";
import { WhyBrand } from "@/components/home/WhyBrand";
import { WarrantySection } from "@/components/info/WarrantySection";
import { homeContent as home } from "@/lib/content";
import { site } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import type { HomeSectionKey } from "@/lib/types";

export const metadata = pageMetadata({ ...home.meta, path: "/" });

interface HomeSection {
  render: (joined: boolean) => ReactNode;
  /** White at the top or bottom edge: two white edges that meet share one gap. */
  whiteTop?: boolean;
  whiteBottom?: boolean;
}

/** Every section the homepage can show. Order and choice: "sections" in site/home.json. */
const registry: Record<HomeSectionKey, HomeSection> = {
  hero: { render: () => <Hero {...home.hero} /> },
  finder: { render: () => <ModelFinder {...home.finder} /> },
  films: { render: () => <FilmShowcase {...home.films} /> },
  why: {
    render: (joined) =>
      joined ? <div className="join-gap"><WhyBrand {...home.why} /></div> : <WhyBrand {...home.why} />,
    whiteTop: true,
    whiteBottom: true,
  },
  interiors: { render: () => <InteriorShowcase {...home.interiors} /> },
  experience: { render: () => <ExperienceBand {...home.experience} />, whiteBottom: true },
  values: { render: (joined) => <ValuesGrid {...home.values} joined={joined} />, whiteTop: true, whiteBottom: true },
  news: { render: (joined) => <NewsStrip {...home.news} joined={joined} />, whiteTop: true, whiteBottom: true },
  warranty: { render: (joined) => <WarrantySection joined={joined} />, whiteTop: true, whiteBottom: true },
  app: { render: () => <AppSection /> },
};

const shown = home.sections.filter(
  (key) => !((key === "news" && !site.pages.news) || (key === "app" && !site.pages.app) || (key === "warranty" && !site.warranty.items.length)),
);

export default function HomePage() {
  return shown.map((key, index) => {
    const section = registry[key];
    if (!section) throw new Error(`Unknown homepage section "${key}" in site/home.json`);
    const above = index > 0 ? registry[shown[index - 1]] : undefined;
    return <Section key={key}>{section.render(Boolean(section.whiteTop && above?.whiteBottom))}</Section>;
  });
}

function Section({ children }: { children: ReactNode }) {
  return children;
}
