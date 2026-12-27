import gx from "@/data/pages/gx.json";
import g9 from "@/data/pages/g9.json";
import g7 from "@/data/pages/g7.json";
import g6 from "@/data/pages/g6.json";
import x9 from "@/data/pages/x9.json";
import p7Plus from "@/data/pages/p7-plus.json";

export interface PageStat {
  value: string;
  label: string;
}

/** A picture, or a film with that picture as its still. */
export interface Media {
  image: string;
  /** File name in public/models/<id>/ */
  video?: string;
}

export interface FeatureItem extends Media {
  title: string;
  body: string;
}

export type PageBlock =
  | ({
      type: "film";
      title: string;
      body: string;
      /** Text colour over the picture. Use "dark" on pale pictures. */
      tone?: "light" | "dark";
      stats?: PageStat[];
    } & Media)
  | { type: "slider"; title: string; body?: string; items: FeatureItem[] }
  | { type: "rail"; title: string; body: string; items: FeatureItem[] }
  | { type: "accordion"; title: string; body?: string; items: (FeatureItem & { label: string })[] }
  | { type: "tabs"; title: string; body?: string; items: FeatureItem[] }
  | { type: "interior"; title: string; body?: string; options: Swatch[] }
  | { type: "facts"; title: string; items: { title: string; body: string }[] };

export interface Swatch {
  name: string;
  image: string;
  /** Dot colour. Two values draw a two-tone dot. */
  hex: string[];
}

export interface PageChapter {
  id: string;
  /** Short name for the page menu */
  nav: string;
  title: string;
  body: string;
  blocks: PageBlock[];
}

export interface ModelPageData {
  id: string;
  name: string;
  fullName: string;
  trim: string;
  tagline: string;
  hero: Media;
  stats: PageStat[];
  studio: {
    title: string;
    body: string;
    colors: Swatch[];
    /** Published measurements, drawn around the car. carTop is a % of the picture height. */
    size?: { length: string; height: string; wheelbase: string; carTop: number };
  };
  chapters: PageChapter[];
  specs: { title: string; rows: { label: string; value: string }[] }[];
  warranty?: boolean;
  cta: { image: string };
  footnotes: string[];
}

const pages: Record<string, ModelPageData> = {
  gx: gx as unknown as ModelPageData,
  g9: g9 as unknown as ModelPageData,
  g7: g7 as unknown as ModelPageData,
  g6: g6 as unknown as ModelPageData,
  x9: x9 as unknown as ModelPageData,
  "p7-plus": p7Plus as unknown as ModelPageData,
};

export function getModelPage(slug: string): ModelPageData | null {
  return pages[slug] ?? null;
}

export function getModelPageSlugs(): string[] {
  return Object.keys(pages);
}

/** Public URL of a picture in a model's folder. A name that starts with "/" is already a full path. */
export function modelImage(id: string, name: string): string {
  return name.startsWith("/") ? `${name}.webp` : `/models/${id}/${name}.webp`;
}
