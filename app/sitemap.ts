import type { MetadataRoute } from "next";
import { site } from "@/lib/data";
import { getModelPageSlugs } from "@/lib/pages";

const staticRoutes = [
  "",
  "/models",
  "/charging-points",
  "/services",
  "/technology/ai-car",
  "/technology/ai-robot",
  "/technology/turing-ai-chip",
  "/technology/ai-engineering",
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
  const modelRoutes = getModelPageSlugs().map((slug) => `/models/${slug}`);
  return [...staticRoutes, ...modelRoutes].map((path) => ({
    url: `${site.siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === "" || path === "/models" || path.startsWith("/models/")
        ? 1
        : 0.7,
  }));
}
