import { notFound } from "next/navigation";
import { site } from "@/lib/data";
import type { PageKey } from "@/lib/types";

const paths: [string, PageKey][] = [
  ["/about", "about"],
  ["/charging-points", "charging"],
  ["/news", "news"],
  ["/ownership", "ownership"],
  ["/services", "services"],
  ["/showrooms", "showrooms"],
  ["/technology", "technology"],
];

/** False for links that are hidden or switched off in site/config.json. */
export function isEnabled(href: string): boolean {
  if (!href || site.hidden?.includes(href)) return false;
  if (site.links.news && href.startsWith(site.links.news)) return site.pages.news;
  if (!href.startsWith("/")) return true;
  if (href.endsWith("#app") && !site.pages.app) return false;
  const path = href.split(/[?#]/)[0] ?? "";
  const match = paths.find(([base]) => path === base || path.startsWith(`${base}/`));
  return match ? site.pages[match[1]] : true;
}

/** Call at the top of a page. Shows "Page not found" when the page is switched off. */
export function requirePage(key: PageKey): void {
  if (!site.pages[key]) notFound();
}
