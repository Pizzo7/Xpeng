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

export const technologyLinks: NavLink[] = [
  { href: "/#why-xpeng", label: "Why XPENG" },
  { href: "/#ngp", label: "NGP" },
  { href: "/#xmart-os", label: "Xmart OS" },
  { href: "/#ota", label: "OTA updates" },
  { href: "/#safety", label: "Safety" },
];

export const discoverLinks: NavLink[] = [
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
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

/** @deprecated Prefer primaryNav — kept for any leftover imports */
export const mainNavLinks: NavLink[] = [
  { href: "/models", label: "Models" },
  ...supportLinks,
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
