"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MenuIcon } from "@/components/ui/MenuIcon";
import { MobileNav } from "@/components/layout/MobileNav";
import { site } from "@/lib/data";

interface Item {
  id: string;
  label: string;
}

/** Links to each part of the page. Takes over from the main header on scroll. */
export function ModelNav({
  name,
  shortName,
  items,
  testDriveHref,
}: {
  name: string;
  /** Shown beside the logo, e.g. "S1" */
  shortName: string;
  items: Item[];
  testDriveHref: string;
}) {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  /** Phones: the booking bar shows between the first screen and the footer. */
  const [booking, setBooking] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);
    // The current part is the last one whose top has passed the bar.
    const update = () => {
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 130) current = section.id;
      }
      setActive(current);
      const footer = document.querySelector("footer");
      setBooking(
        (navRef.current?.getBoundingClientRect().top ?? 1) <= 0 &&
          (footer?.getBoundingClientRect().top ?? Infinity) > window.innerHeight,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  // On phones, keep the current link in view inside the bar.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !link) return;
    list.scrollTo({
      left: link.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <nav
      ref={navRef}
      aria-label={`${name} page`}
      className="sticky top-0 z-40 border-b border-black/10 bg-white"
      data-model-bar
    >
      <div className="mx-auto flex h-[55px] items-center gap-4 px-4 sm:gap-6 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label={`${site.siteName} home`}
          className="hidden shrink-0 lg:block"
        >
          <BrandLogo tone="dark" className="relative top-[3px] -ml-1 h-12 w-36" />
        </Link>
        <a
          href="#main-content"
          title="Back to top"
          className="hidden shrink-0 text-[15px] font-semibold text-mist sm:block lg:border-l lg:border-black/15 lg:pl-6"
        >
          {shortName}
        </a>
        <div
          ref={listRef}
          className="no-scrollbar relative flex h-full min-w-0 flex-1 items-center gap-6 overflow-x-auto sm:justify-center sm:gap-8"
        >
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id}
              className={[
                "relative flex h-full shrink-0 items-center text-[13px] transition-colors sm:text-sm",
                active === item.id
                  ? "text-mist"
                  : "text-mist/60 hover:text-mist",
              ].join(" ")}
            >
              {item.label}
              <span
                aria-hidden
                className={[
                  "absolute inset-x-0 top-1/2 mt-[15px] h-[2px] bg-accent-bright transition-transform duration-300",
                  active === item.id ? "scale-x-100" : "scale-x-0",
                ].join(" ")}
              />
            </a>
          ))}
        </div>
        <Link
          href={testDriveHref}
          className="btn btn-dark btn-sm hidden shrink-0 sm:inline-flex"
        >
          Book a Test Drive
        </Link>
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="press -mr-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center text-mist lg:hidden"
        >
          <MenuIcon />
        </button>
      </div>
      {/* The right side stays free for the WhatsApp button. */}
      <div
        inert={!booking}
        className={`fixed inset-x-0 bottom-0 border-t border-black/10 bg-white pb-[max(1.25rem,env(safe-area-inset-bottom))] pl-5 pr-20 pt-3 transition-transform duration-300 sm:hidden ${booking ? "" : "translate-y-full"}`}
      >
        <Link href={testDriveHref} className="btn btn-dark w-full">
          Book a Test Drive
        </Link>
      </div>
      <MobileNav open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </nav>
  );
}
