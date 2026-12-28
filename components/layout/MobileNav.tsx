"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MenuIcon } from "@/components/ui/MenuIcon";
import { Button } from "@/components/ui/Button";
import {
  externalProps,
  isGroupActive,
  primaryNav,
  type NavGroup,
} from "@/lib/nav";
import { useDelayed } from "@/lib/motion";

/** How long the drawer takes to slide, in milliseconds. */
const SLIDE_MS = 550;

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

function MobileAccordion({
  group,
  pathname,
  onClose,
}: {
  group: NavGroup;
  pathname: string;
  onClose: () => void;
}) {
  const active = isGroupActive(pathname, group.id);
  const [expanded, setExpanded] = useState(active);

  return (
    <div className="rounded">
      <button
        type="button"
        className={[
          "flex w-full cursor-pointer items-center justify-between rounded px-3 py-3 text-left text-base transition-colors duration-300",
          active
            ? "bg-surface-hover text-mist"
            : "text-mist-dim hover:bg-surface-hover hover:text-mist",
        ].join(" ")}
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
      >
        {group.label}
        <svg viewBox="0 0 24 24" className={`h-5 w-5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div className="fold" data-open={expanded} inert={!expanded}>
        <div>
          <div className="space-y-1 pb-2 pl-3">
              {group.children.map((link) => {
                const itemActive =
                  pathname === link.href ||
                  (link.href !== "/models" &&
                    pathname.startsWith(`${link.href}/`));
                return (
                  <Link
                    key={`${link.href}-${link.label}`}
                    href={link.href}
                    {...externalProps(link.href)}
                    onClick={onClose}
                    className={[
                      "block cursor-pointer rounded px-3 py-3 text-[15px] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist",
                      itemActive
                        ? "bg-mist/10 text-mist"
                        : "text-mist-dim hover:bg-surface-hover hover:text-mist",
                    ].join(" ")}
                  >
                    {link.label}
                  </Link>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mobile drawer — portaled to body so header transforms cannot trap it */
export function MobileNav({ open, onClose, pathname }: MobileNavProps) {
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Stays in the page until it has slid out.
  const closing = useDelayed(open, SLIDE_MS);
  if (!mounted || (!open && !closing)) return null;

  return createPortal(
    <>
          <button
            type="button"
            aria-label="Close menu"
            className={`fixed inset-0 z-[80] cursor-pointer bg-black/60 lg:hidden ${open ? "veil-in" : "veil-out"}`}
            onClick={onClose}
          />
          <aside
            id="mobile-nav"
            className={`fixed inset-y-0 right-0 z-[90] flex h-[100dvh] w-[min(100%,20rem)] flex-col border-l border-transparent bg-ink-soft lg:hidden ${open ? "drawer-in" : "drawer-out"}`}
            inert={!open}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between border-b border-transparent px-5 py-4">
              <p className="text-sm tracking-wide text-mist-dim">Menu</p>
              <button
                ref={closeRef}
                type="button"
                className="press -mr-1.5 inline-flex h-11 w-11 items-center justify-center text-mist"
                aria-label="Close menu"
                onClick={onClose}
              >
                <MenuIcon open />
              </button>
            </div>

            <nav
              className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-4"
              aria-label="Mobile navigation"
            >
              {primaryNav.map((group) => (
                <MobileAccordion
                  key={group.id}
                  group={group}
                  pathname={pathname}
                  onClose={onClose}
                />
              ))}

              <div className="pt-4" onClick={onClose}>
                <Button href="/test-drive" className="w-full">
                  Book a Test Drive
                </Button>
              </div>
            </nav>
          </aside>
    </>,
    document.body,
  );
}
