/* ------------------------------------------------------------------ */
/* Shared pieces                                                      */
/* ------------------------------------------------------------------ */

/** A link. Links to pages that are switched off are left out. */
export interface Action {
  /** A page ("/about"), an outside address, "tel:…", or "whatsapp:Your message" */
  href: string;
  label: string;
}

/** A picture, or a film with that picture as its still. */
export interface Media {
  /** A name in public/models/<id>/, or a full path that starts with "/" */
  image: string;
  video?: string;
}

export interface TextBlock {
  title: string;
  body: string;
}

export interface PageStat {
  value: string;
  label: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface FeatureItem extends Media, TextBlock {}

export interface Swatch {
  name: string;
  image: string;
  /** Dot colour. Two values draw a two-tone dot. */
  hex: string[];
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
  | { type: "facts"; title: string; items: TextBlock[] };

export interface PhotoItem extends TextBlock {
  image: string;
  action?: Action;
}

export interface HeroContent extends TextBlock {
  media: Media;
  stats?: PageStat[];
  actions?: Action[];
  imageClassName?: string;
}

export interface CtaContent extends TextBlock {
  image: string;
  actions: Action[];
}

export interface StepsContent {
  title: string;
  body?: string;
  items: TextBlock[];
}

/* ------------------------------------------------------------------ */
/* site/config.json                                                   */
/* ------------------------------------------------------------------ */

/** Pages and sections that can be switched off. */
export type PageKey =
  | "about"
  | "app"
  | "charging"
  | "news"
  | "ownership"
  | "services"
  | "showrooms"
  | "technology";

export interface Showroom {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
  /** Pin position for the mini map on the showroom card */
  lat?: number;
  lng?: number;
}

export interface MenuGroup {
  id: string;
  label: string;
  /** "models" lists the whole lineup */
  links: "models" | Action[];
}

export interface FooterColumn {
  title: string;
  /** "models" lists the lineup, "menu:<id>" repeats a menu group */
  links: string | Action[];
}

export interface SiteData {
  /** Short id used for browser storage */
  id: string;
  brand: string;
  brandWithArticle: string;
  siteName: string;
  company: string;
  distributor: string;
  country: string;
  locale: string;
  siteUrl: string;
  description: string;
  /** Text on the picture shown when a link is shared */
  share: { title: string; body: string; description: string };
  logo: {
    src: string;
    /** True for a one-colour logo: it is drawn black on white and white on dark */
    recolor: boolean;
    /** Second file for dark backgrounds, when recolor is false */
    srcOnDark?: string;
  };
  phone: string;
  phoneAlt?: string;
  whatsapp: string;
  email: string;
  socials: Record<string, string>;
  cities: string[];
  headOffice: {
    name: string;
    shortAddress: string;
    details: { label: string; value: string }[];
    mapEmbedUrl: string;
    mapUrl: string;
  };
  showrooms: Showroom[];
  warranty: { note: string; items: PageStat[] };
  pages: Record<PageKey, boolean>;
  /** Links that are hidden everywhere for now. */
  hidden?: string[];
  links: Record<string, string>;
  /** The brand's own sites. Links to them open in the same tab. */
  brandDomains: string[];
  app: { title: string; body: string; image: string; imageAlt: string };
  menu: MenuGroup[];
  footer: FooterColumn[];
}

/* ------------------------------------------------------------------ */
/* site/models                                                        */
/* ------------------------------------------------------------------ */

export interface ModelItem {
  id: string;
  name: string;
  fullName: string;
  category: string;
  tagline: string;
  /** Trim planned for this market */
  variant?: string;
  image: string;
  featured?: boolean;
  /** Added by the site: /models/<id> */
  href: string;
}

export interface ModelsData {
  meta: PageMeta;
  headline: string;
  subheadline: string;
  explorer: TextBlock & { note: string };
  categories: { id: string; label: string }[];
  models: ModelItem[];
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

/* ------------------------------------------------------------------ */
/* site/home.json                                                     */
/* ------------------------------------------------------------------ */

export type HomeSectionKey =
  | "hero"
  | "finder"
  | "films"
  | "why"
  | "interiors"
  | "experience"
  | "values"
  | "news"
  | "warranty"
  | "app";

export interface HeroSlide {
  model: string;
  tagline: string;
  image: string;
  video?: string;
}

export interface Film extends TextBlock {
  model: string;
  /** Name of the .mp4 and .webp in public/models/<model>/ */
  file: string;
}

export interface Shot {
  image: string;
  label: string;
}

export interface Interior {
  model: string;
  line: string;
  shots: [Shot, Shot, Shot];
}

export interface PictureTile {
  image: string;
  title: string;
  text: string;
}

export interface HomeContent {
  meta: PageMeta;
  sections: HomeSectionKey[];
  hero: { slides: HeroSlide[] };
  finder: TextBlock;
  films: TextBlock & { items: Film[] };
  why: TextBlock & { action: Action; cards: PhotoItem[] };
  interiors: TextBlock & { items: Interior[] };
  experience: TextBlock & { image: string; cards: (PhotoItem & { action: Action })[] };
  values: TextBlock & { lead: PictureTile; tiles: PictureTile[] };
  news: TextBlock & { stories: { title: string; image: string; href: string }[] };
}

/* ------------------------------------------------------------------ */
/* site/pages                                                         */
/* ------------------------------------------------------------------ */

interface Page {
  meta: PageMeta;
}

export interface AboutContent extends Page {
  hero: HeroContent;
  /** closing: a short sign-off, the first line in bold */
  story: { title: string; image: string; paragraphs: string[]; closing?: string[] }[];
  /** Facts about the maker. Leave it out to hide the dark band. */
  company?: TextBlock & { stats: PageStat[]; milestones: { year: string; text: string }[] };
  lineup: TextBlock;
  support: TextBlock & { cards: PhotoItem[] };
  cta: CtaContent;
  notes?: string[];
}

export interface ChargingPoint {
  id: string;
  name: string;
  city: string;
  address: string;
  type: string;
  access: string;
  hours: string;
  note: string;
}

export interface ChargingContent extends Page {
  hero: HeroContent;
  home: { title: string; image: string; paragraphs: string[]; list: string[] };
  road: { title: string; image: string; paragraphs: string[] };
  times: TextBlock & { rows: { model: string; time: string; system: string }[]; note?: string };
  points: TextBlock & { items: ChargingPoint[] };
  blocks: PageBlock[];
  steps: StepsContent;
  cta: CtaContent;
  notes: string[];
}

export interface ContactContent extends Page {
  image: string;
  intro: TextBlock;
  /** Shown when the page is opened with ?intent=quote */
  quoteIntro: TextBlock;
  showrooms: { title: string };
  closing: TextBlock;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface OwnershipContent extends Page {
  hero: HeroContent;
  steps: StepsContent;
  support: { title: string; cards: PhotoItem[] };
  blocks: PageBlock[];
  documents: { title: string; items: (TextBlock & { action: Action })[] };
  faq: TextBlock & { items: FaqItem[] };
  cta: CtaContent;
}

export interface ServicesContent extends Page {
  hero: HeroContent;
  services: TextBlock & { cards: PhotoItem[] };
  warranty: TextBlock;
  steps: StepsContent;
  cta: CtaContent;
  notes: string[];
}

export interface ShowroomsContent extends Page {
  hero: HeroContent;
  finder: TextBlock;
  visit: TextBlock & { cards: PhotoItem[] };
  steps: StepsContent;
  cta: CtaContent;
}

export interface TestDriveContent extends Page, TextBlock {
  /** What happens after sending, in order */
  steps: string[];
  /** Above the phone and WhatsApp links */
  help: string;
  /** The automatic email to the customer */
  confirmation: { subject: string; title: string; body: string; next: string; ignore: string };
}

export interface TechnologyPage {
  slug: string;
  name: string;
  description: string;
  hero: HeroContent;
  intro: TextBlock;
  blocks: PageBlock[];
  cta: CtaContent;
  notes: string[];
}

export interface LegalSection {
  /** Address of the section, e.g. /privacy#rights */
  id: string;
  title: string;
  /** Paragraphs. A list inside it is shown as bullet points. */
  body: (string | string[])[];
}

export interface LegalPage extends Page {
  headline: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  /** Related documents, shown at the end */
  links: (Action & { body: string })[];
}
