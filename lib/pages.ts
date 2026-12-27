import { modelPages } from "@/site/models";
import { models } from "@/lib/data";
import { fill } from "@/lib/fill";
import type { ModelPageData } from "@/lib/types";

/** Full page content of a model. Only for pages: these files are large. */
export function getModelPage(slug: string): ModelPageData | null {
  const page = modelPages[slug];
  return page ? fill(page) : null;
}

/** Models that are in the lineup and have a page, in lineup order. */
export function getModelPageSlugs(): string[] {
  return models.models.map((model) => model.id).filter((id) => id in modelPages);
}
