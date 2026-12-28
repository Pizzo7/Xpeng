import technology from "@/site/pages/technology.json";
import { fill } from "@/lib/fill";
import { site } from "@/lib/data";
import { isEnabled } from "@/lib/features";
import type { TechnologyPage } from "@/lib/types";

export const technologyPages: TechnologyPage[] = site.pages.technology
  ? (fill(technology.pages) as unknown as TechnologyPage[]).filter(({ slug }) => isEnabled(`/technology/${slug}`))
  : [];

export function getTechnologyPage(slug: string): TechnologyPage | undefined {
  return technologyPages.find((page) => page.slug === slug);
}
