import { models } from "@/lib/data";

export interface NavLink {
  href: string;
  label: string;
}

export interface NavGroup {
  id: string;
  label: string;
  children: NavLink[];
}

export type NavItem =
  | { type: "link"; link: NavLink }
  | { type: "group"; group: NavGroup };

export const modelLinks: NavLink[] = [
  ...models.models.map((model) => ({
    href: model.href,
    label: model.name,
  })),
  { href: "/models", label: "View all models" },
];

/** Technology pages on this site. */
export const technologyLinks: NavLink[] = [
  { href: "/technology/ai-car", label: "AI Car" },
  { href: "/technology/ai-robot", label: "AI Robot" },
  {
    href: "/technology/turing-ai-chip",
    label: "Turing AI Chip",
  },
  { href: "/technology/ai-engineering", label: "AI Engineering" },
];

/** XPENG's own pages open in the same tab. Any other outside link opens a new one. */
export function externalProps(href: string) {
  const own = /^https:\/\/([a-z]+\.)?(xpeng|xiaopeng)\.com/.test(href);
  return href.startsWith("http") && !own
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

export const discoverLinks: NavLink[] = [
  { href: "/about", label: "About" },
  { href: "https://www.xpeng.com/news", label: "News" },
  { href: "/showrooms", label: "Showrooms" },
];

export const supportLinks: NavLink[] = [
  { href: "/charging-points", label: "Charging" },
  { href: "/services", label: "Services" },
  { href: "/ownership", label: "Ownership" },
  { href: "/contact", label: "Contact" },
];

/** Desktop / mobile primary navigation structure */
export const primaryNav: NavItem[] = [
  {
    type: "group",
    group: { id: "models", label: "Models", children: modelLinks },
  },
  {
    type: "group",
    group: {
      id: "technology",
      label: "Technology",
      children: technologyLinks,
    },
  },
  {
    type: "group",
    group: { id: "discover", label: "Discover", children: discoverLinks },
  },
  {
    type: "group",
    group: { id: "support", label: "Support", children: supportLinks },
  },
];

export function isActivePath(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  if (href === "/models") {
    return pathname === "/models" || pathname.startsWith("/models/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isGroupActive(pathname: string, groupId: string): boolean {
  const item = primaryNav.find(
    (entry) => entry.type === "group" && entry.group.id === groupId,
  );
  if (!item || item.type !== "group") return false;
  return item.group.children.some((link) => isActivePath(pathname, link.href));
}
