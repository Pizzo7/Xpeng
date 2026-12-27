import type { MetadataRoute } from "next";
import { site } from "@/lib/data";
import { isEnabled } from "@/lib/features";
import { getModelPageSlugs } from "@/lib/pages";
import { technologyPages } from "@/lib/technology";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    "",
    "/models",
    "/charging-points",
    "/services",
    ...technologyPages.map(({ slug }) => `/technology/${slug}`),
    "/test-drive",
    "/showrooms",
    "/ownership",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].filter((path) => path === "" || isEnabled(path));
  const modelRoutes = getModelPageSlugs().map((slug) => `/models/${slug}`);

  return [...routes, ...modelRoutes].map((path) => ({
    url: `${site.siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === "" || path === "/models" || path.startsWith("/models/")
        ? 1
        : 0.7,
  }));
}
