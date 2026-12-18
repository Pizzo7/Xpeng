import type { MetadataRoute } from "next";
import { getModelDetail, getModelSlugs, site } from "@/lib/data";

const staticRoutes = [
  "",
  "/models",
  "/charging-points",
  "/news",
  "/services",
  "/test-drive",
  "/showrooms",
  "/ownership",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const modelRoutes = getModelSlugs().map((slug) => `/models/${slug}`);
  const featureRoutes = getModelSlugs()
    .filter((slug) => (getModelDetail(slug)?.detailGroups?.length ?? 0) > 0)
    .map((slug) => `/models/${slug}/features`);
  return [...staticRoutes, ...modelRoutes, ...featureRoutes].map((path) => ({
    url: `${site.siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === "" || path === "/models" || path.startsWith("/models/")
        ? 1
        : 0.7,
  }));
}
