"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { MobileNav } from "@/components/layout/MobileNav";
import { site } from "@/lib/data";
import { isGroupActive, primaryNav } from "@/lib/nav";
import { useOnScroll } from "@/lib/motion";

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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const update = useCallback(() => {
    setScrolled(window.scrollY > 12);
    const bar = document.querySelector("[data-model-bar]");
    // The height check skips the moment before the page is shown.
    const box = bar?.getBoundingClientRect();
    setReplaced(box !== undefined && box.height > 0 && box.top <= 72);
  }, []);
  useOnScroll(update);
  useEffect(update, [pathname, update]);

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
          aria-label={`${site.siteName} home`}
        >
          <BrandLogo tone={light ? "light" : "dark"} className="relative h-6 w-[110px] sm:h-7 sm:w-[132px]" />
        </Link>

        <nav
          className="ml-14 hidden items-center gap-10 self-stretch lg:flex xl:ml-20 xl:gap-11"
          aria-label="Main navigation"
        >
          {primaryNav.map((item) => (
            <NavDropdown
                key={item.id}
                label={item.label}
                items={item.children}
                active={isGroupActive(pathname, item.id)}
                pathname={pathname}
                light={light}
                mega={item.id === "models"}
                onOpenChange={item.id === "models" ? setMenuOpen : undefined}
              />
          ))}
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
          <button
            type="button"
            className="press relative z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-transparent sm:h-10 sm:w-10 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="text-lg">
              {open ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      <MobileNav open={open} onClose={() => setOpen(false)} pathname={pathname} />
    </header>
  );
}
