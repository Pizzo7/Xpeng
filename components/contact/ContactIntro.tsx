"use client";

import { useSearchParams } from "next/navigation";
import type { TextBlock } from "@/lib/types";

/** Page title. Switches to the quote text when opened with ?intent=quote. */
export function ContactIntro({ intro, quoteIntro }: { intro: TextBlock; quoteIntro: TextBlock }) {
  const wantsQuote = useSearchParams().get("intent") === "quote";
  return <ContactTitle {...(wantsQuote ? quoteIntro : intro)} />;
}

export function ContactTitle({ title, body }: TextBlock) {
  return (
    <>
      <h1 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02]">{title}</h1>
      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/85 sm:text-lg">{body}</p>
    </>
  );
}
