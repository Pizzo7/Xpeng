"use client";

import { useSearchParams } from "next/navigation";

/** Page title. Switches to "Request a quote" when opened with ?intent=quote. */
export function ContactIntro() {
  const wantsQuote = useSearchParams().get("intent") === "quote";
  return <ContactTitle quote={wantsQuote} />;
}

export function ContactTitle({ quote = false }: { quote?: boolean }) {
  return (
    <>
      <h1 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02]">
        {quote ? "Request a quote" : "Contact us"}
      </h1>
      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/85 sm:text-lg">
        {quote
          ? "Tell us which XPENG you like and we will reply with a written offer."
          : "Questions about a model, a visit or your car? Our team in Ghana is ready to help."}
      </p>
    </>
  );
}
