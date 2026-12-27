import { models, site } from "@/lib/data";
import { isEnabled } from "@/lib/features";
import type { Action } from "@/lib/types";

export interface NavGroup {
  id: string;
  label: string;
  children: Action[];
}

const lineupLinks: Action[] = models.models.map(({ href, name }) => ({ href, label: name }));

/** Header and mobile menu. Links to pages that are off, and empty groups, are left out. */
export const primaryNav: NavGroup[] = site.menu
  .map(({ id, label, links }) => ({
    id,
    label,
    children:
      links === "models"
        ? [...lineupLinks, { href: "/models", label: "View all models" }]
        : links.filter((link) => isEnabled(link.href)),
  }))
  .filter((group) => group.children.length > 0);

export const footerColumns: { title: string; links: Action[] }[] = site.footer
  .map(({ title, links }) => {
    if (links === "models") return { title, links: lineupLinks };
    if (typeof links === "string") {
      const id = links.replace("menu:", "");
      return { title, links: primaryNav.find((group) => group.id === id)?.children ?? [] };
    }
    return { title, links: links.filter((link) => isEnabled(link.href)) };
  })
  .filter((column) => column.links.length > 0);

/** The brand's own pages open in the same tab. Any other outside link opens a new one. */
export function externalProps(href: string) {
  if (!href.startsWith("http")) return {};
  const host = new URL(href).hostname;
  const own = site.brandDomains.some((domain) => host === domain || host.endsWith(`.${domain}`));
  return own ? {} : { target: "_blank", rel: "noopener noreferrer" };
}

export function isActivePath(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isGroupActive(pathname: string, groupId: string): boolean {
  return Boolean(
    primaryNav
      .find((group) => group.id === groupId)
      ?.children.some((link) => isActivePath(pathname, link.href)),
  );
}
