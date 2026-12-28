"use client";

import Photo from "@/components/ui/Photo";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { externalProps } from "@/lib/nav";
import { models } from "@/lib/data";
import type { Action } from "@/lib/types";

/** How long the picture menu takes to slide, in milliseconds. */
const SLIDE_MS = 500;
/** Small grace period so a slightly off mouse move doesn't close the menu. */
const CLOSE_DELAY_MS = 120;

interface NavDropdownProps {
  label: string;
  items: Action[];
  active: boolean;
  pathname: string;
  light?: boolean;
  /** Full-width picture menu (used for Models) */
  mega?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Header nav menu. The panels stay in the page and move with CSS transitions,
 * so opening, closing or changing your mind halfway is always smooth.
 */
export function NavDropdown({
  label,
  items,
  active,
  pathname,
  light = false,
  mega = false,
  onOpenChange,
}: NavDropdownProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!onOpenChange) return;
    if (open) {
      onOpenChange(true);
      return;
    }
    // Keep the header solid until the panel has slid back up behind it.
    const timer = setTimeout(() => onOpenChange(false), mega ? SLIDE_MS : 0);
    return () => clearTimeout(timer);
  }, [open, mega, onOpenChange]);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  useEffect(() => cancelClose, []);

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative flex h-full items-center"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={() => {
        cancelClose();
        closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
      }}
    >
      <button
        type="button"
        className={[
          "group relative inline-flex cursor-pointer h-full items-center text-sm transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist",
          light
            ? "text-white"
            : active || open
              ? "text-mist"
              : "text-mist hover:text-mist",
        ].join(" ")}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <span
          aria-hidden
          className={[
            "pointer-events-none absolute inset-x-0 top-1/2 mt-[15px] h-[2px] origin-center bg-accent-bright transition-transform duration-300 ease-out",
            open
              ? "scale-x-100"
              : active
                // Only one line at a time: it makes way while another menu is in use.
                ? "scale-x-100 group-hover/nav:scale-x-0"
                : "scale-x-0 group-hover:scale-x-100",
          ].join(" ")}
        />
      </button>

      {mega && open ? (
        <div aria-hidden className="absolute left-0 top-full h-3 w-full" />
      ) : null}

      {mega ? (
        // Window under the header: the panel slides down into it from behind.
        <div
          inert={!open}
          className={[
            "pointer-events-none fixed inset-x-0 top-14 z-40 overflow-hidden pb-12 transition-[visibility] duration-500 motion-reduce:transition-none",
            open ? "visible" : "invisible",
          ].join(" ")}
        >
          <div
            className={[
              "bg-white text-mist shadow-[0_24px_40px_-28px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-in-out will-change-transform motion-reduce:transition-none",
              open
                ? "pointer-events-auto translate-y-0"
                : "translate-y-[calc(-100%-3rem)]",
            ].join(" ")}
          >
            <div className="mx-auto grid max-w-[1112px] grid-cols-4 gap-y-3 pb-5 pt-4">
              {models.models.map((model) => (
                <Link
                  key={model.id}
                  href={model.href}
                  onClick={() => setOpen(false)}
                  className={[
                    "group flex flex-col items-center transition-[opacity,transform] duration-[400ms] ease-in-out motion-reduce:transition-none",
                    open
                      ? "translate-y-0 opacity-100 delay-100"
                      : "translate-y-4 opacity-0",
                  ].join(" ")}
                >
                  <Photo
                    src={`/models/menu/${model.id}.webp`}
                    alt=""
                    width={190}
                    height={72}
                    unoptimized
                    className="h-auto w-[190px] max-w-full transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="mt-1 text-base leading-6 font-semibold">
                    {model.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          inert={!open}
          className={[
            "absolute left-1/2 top-full z-50 w-max min-w-[9rem] -translate-x-1/2 pt-1 transition-[clip-path,opacity,visibility] duration-[400ms] ease-in-out motion-reduce:transition-none",
            open
              ? "visible opacity-100 [clip-path:inset(0_-3rem_-4rem_-3rem)]"
              : "invisible opacity-0 [clip-path:inset(0_-3rem_100%_-3rem)]",
          ].join(" ")}
        >
            <div className="overflow-hidden rounded-[3px] border border-black/10 bg-white py-1.5 text-mist shadow-[0_20px_50px_-24px_rgba(0,0,0,0.45)]">
              {items.map((item) => {
                const itemActive =
                  pathname === item.href ||
                  (item.href !== "/models" &&
                    pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={`${item.href}-${item.label}`}
                    href={item.href}
                    {...externalProps(item.href)}
                    className={[
                      "block cursor-pointer whitespace-nowrap px-4 py-2 text-sm transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-mist",
                      itemActive
                        ? "bg-mist/10 text-mist"
                        : "text-mist-dim hover:bg-surface-hover hover:text-mist",
                    ].join(" ")}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
        </div>
      )}
    </div>
  );
}
