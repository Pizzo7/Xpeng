import siteJson from "@/data/site.json";
import modelsJson from "@/data/models.json";
import discoverJson from "@/data/discover.json";
import g7Detail from "@/data/models/g7.json";
import g9lDetail from "@/data/models/g9l.json";
import l03Detail from "@/data/models/l03.json";
import x9Detail from "@/data/models/x9.json";
import p7PlusDetail from "@/data/models/p7-plus.json";
import g9Detail from "@/data/models/g9.json";
import g6Detail from "@/data/models/g6.json";
import p7Detail from "@/data/models/p7.json";
import { catalogSpecRows, modelCatalog } from "@/data/models";
import type {
  DiscoverData,
  ModelDetail,
  ModelsData,
  SiteData,
} from "@/lib/types";

export const site: SiteData = siteJson as SiteData;
export const discover: DiscoverData = discoverJson as DiscoverData;

const modelsSource = modelsJson as ModelsData;
export const models: ModelsData = {
  ...modelsSource,
  models: modelsSource.models.map((model) => ({
    ...model,
    highlights: catalogSpecRows(modelCatalog[model.id]),
  })),
};

const modelDetails: Record<string, ModelDetail> = {
  g7: g7Detail as ModelDetail,
  g9l: g9lDetail as ModelDetail,
  l03: l03Detail as ModelDetail,
  x9: x9Detail as ModelDetail,
  "p7-plus": p7PlusDetail as ModelDetail,
  g9: g9Detail as ModelDetail,
  g6: g6Detail as ModelDetail,
  p7: p7Detail as ModelDetail,
};

export function getModelSlugs(): string[] {
  return Object.keys(modelDetails);
}

export function getModelDetail(slug: string): ModelDetail | null {
  const detail = modelDetails[slug];
  if (!detail) return null;
  const specRows = catalogSpecRows(modelCatalog[detail.id]);
  const range = specRows.find((row) => row.label === "Range")?.value ?? "";
  const charging =
    specRows.find((row) => row.label === "Charging")?.value ?? "";
  return {
    ...detail,
    specRows,
    specs: {
      ...detail.specs,
      range,
      charging,
    },
  };
}

export function getFeaturedModel(): ModelDetail {
  const featured = models.models.find((m) => m.featured);
  const slug = featured?.id ?? "g7";
  const detail = modelDetails[slug] ?? modelDetails.g7;
  if (!detail) {
    throw new Error("Missing featured model detail data");
  }
  return detail;
}

/** Brand-level ownership copy (from featured / primary model until site-level copy exists) */
export function getOwnershipContent() {
  return getFeaturedModel().ownership;
}
