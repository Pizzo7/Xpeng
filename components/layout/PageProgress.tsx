"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Quick page changes never show the bar. globals.css waits the same time. */
const SHOW_AFTER_MS = 150;
const SLOW_AFTER_MS = 8000;
/** Stop if the page never comes, e.g. the visitor pressed Stop. */
const GIVE_UP_MS = 60000;
const FINISH_MS = 350;

/** True when a click on this link replaces the current page in this tab. */
function leavesPage(event: MouseEvent): boolean {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link?.href || link.hasAttribute("download")) return false;
  if (link.target && link.target !== "_self") return false;
  const url = new URL(link.href);
  if (!url.protocol.startsWith("http")) return false;
  return url.origin !== window.location.origin || url.pathname !== window.location.pathname;
}

/** Thin bar at the top while the next page loads, with a note if it takes long. */
export function PageProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  /** Counts clicks, so a new click restarts the bar and the timers. */
  const [run, setRun] = useState(0);
  const [slow, setSlow] = useState(false);
  const startedAt = useRef(0);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!leavesPage(event)) return;
      startedAt.current = performance.now();
      setSlow(false);
      setState("loading");
      setRun((value) => value + 1);
    };
    // The browser can bring this page back exactly as it was left.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setState("idle");
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  // The new page is here.
  useEffect(() => {
    const seen = performance.now() - startedAt.current > SHOW_AFTER_MS;
    setState((current) => (current === "loading" && seen ? "done" : "idle"));
  }, [pathname]);

  useEffect(() => {
    if (state === "idle") return;
    if (state === "done") {
      const timer = setTimeout(() => setState("idle"), FINISH_MS);
      return () => clearTimeout(timer);
    }
    const slowTimer = setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    const stopTimer = setTimeout(() => setState("idle"), GIVE_UP_MS);
    return () => {
      clearTimeout(slowTimer);
      clearTimeout(stopTimer);
    };
  }, [state, run]);

  return (
    <>
      {state !== "idle" ? (
        <div key={run} aria-hidden className="page-progress" data-state={state} />
      ) : null}
      <div role="status" className="pointer-events-none fixed inset-x-4 top-20 z-[100] flex justify-center">
        {state === "loading" && slow ? (
          <p className="fade-rise rounded-[3px] bg-mist px-4 py-2.5 text-center text-[13px] font-medium text-white shadow-2xl">
            Still loading. Your network looks slow.
          </p>
        ) : null}
      </div>
    </>
  );
}
