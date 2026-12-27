"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { m, useScroll, useMotionValueEvent } from "framer-motion";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { MobileNav } from "@/components/layout/MobileNav";
import { site } from "@/lib/data";
import {
  isActivePath,
  isGroupActive,
  primaryNav,
} from "@/lib/nav";
import { pressPresets, transitions } from "@/lib/motion";

/**
 * Three-zone header: logo | centered nav (with dropdowns) | Test Drive
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  /** On model pages the page menu replaces this header, so only one bar shows. */
  const [replaced, setReplaced] = useState(false);
  const isModel = /^\/models\/[^/]+$/.test(pathname);
  const { scrollY } = useScroll();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const update = useCallback((latest: number) => {
    setScrolled(latest > 12);
    const bar = document.querySelector("[data-model-bar]");
    // The height check skips the moment before the page is shown.
    const box = bar?.getBoundingClientRect();
    setReplaced(box !== undefined && box.height > 0 && box.top <= 72);
  }, []);
  useMotionValueEvent(scrollY, "change", update);
  useEffect(() => update(window.scrollY), [pathname, update]);

  const isHome = pathname === "/" || isModel;
  const [menuOpen, setMenuOpen] = useState(false);
  const light = isHome && !scrolled && !open && !menuOpen;

  return (
    <header
      inert={isModel && replaced}
      className={[
        "top-0 z-50 w-full transition-[transform,color,background-color,border-color] duration-200",
        isModel && replaced ? "-translate-y-full" : "",
        isHome ? "fixed inset-x-0" : "sticky",
        light
          ? "border-b border-transparent bg-transparent text-white"
          : "border-b border-black/10 bg-white text-mist",
      ].join(" ")}
    >
      <div className="relative mx-auto flex h-[63px] w-full max-w-none items-center gap-2 px-4 sm:gap-3 sm:px-8 lg:gap-4 lg:px-10">
        <Link
          href="/"
          className="relative z-10 block min-w-0 shrink-0"
          aria-label={`${site.companyName} home`}
        >
          <BrandLogo tone={light ? "light" : "dark"} className="relative h-6 w-[110px] sm:h-7 sm:w-[132px]" />
        </Link>

        <nav
          className="ml-14 hidden items-center gap-10 self-stretch lg:flex xl:ml-20 xl:gap-11"
          aria-label="Main navigation"
        >
          {primaryNav.map((item) => {
            if (item.type === "group") {
              return (
                <NavDropdown
                  key={item.group.id}
                  label={item.group.label}
                  items={item.group.children}
                  active={isGroupActive(pathname, item.group.id)}
                  pathname={pathname}
                  light={light}
                  mega={item.group.id === "models"}
                  onOpenChange={item.group.id === "models" ? setMenuOpen : undefined}
                />
              );
            }

            const active = isActivePath(pathname, item.link.href);
            return (
              <Link
                key={item.link.href}
                href={item.link.href}
                className={[
                  "group pointer-events-auto relative cursor-pointer rounded-sm py-1 text-sm transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist",
                  light ? "text-white" : "text-mist",
                ].join(" ")}
                aria-current={active ? "page" : undefined}
              >
                {item.link.label}
                <span
                  aria-hidden
                  className={[
                    "pointer-events-none absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left bg-mist transition-transform duration-200 ease-out",
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  ].join(" ")}
                />
              </Link>
            );
          })}
        </nav>

        <div className="relative z-10 ml-auto flex shrink-0 items-center gap-2 sm:gap-2.5">
          <Link
            href="/test-drive"
            className={[
              "hidden h-[31px] items-center rounded-[3px] border px-5 text-xs font-semibold tracking-[0.04em] transition-colors md:inline-flex",
              light
                ? "border-white text-white hover:bg-white hover:text-mist"
                : "border-mist text-mist hover:bg-mist hover:text-white",
            ].join(" ")}
          >
            Book a Test Drive
          </Link>
          <m.button
            type="button"
            className="relative z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-transparent sm:h-10 sm:w-10 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            whileHover={pressPresets.icon.whileHover}
            whileTap={pressPresets.icon.whileTap}
            transition={transitions.button}
          >
            <span aria-hidden className="text-lg">
              {open ? "✕" : "☰"}
            </span>
          </m.button>
        </div>
      </div>

      <MobileNav open={open} onClose={() => setOpen(false)} pathname={pathname} />
    </header>
  );
}
