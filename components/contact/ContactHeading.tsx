"use client";

import { useSearchParams } from "next/navigation";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Heading that switches to "Request a quote" when opened with ?intent=quote */
export function ContactHeading() {
  const wantsQuote = useSearchParams().get("intent") === "quote";
  return (
    <SectionHeading
      title={wantsQuote ? "Request a quote" : "Visit us in Accra"}
      description={
        wantsQuote
          ? "Call, WhatsApp, or email the team below with the model you are interested in. We will reply with a written offer."
          : undefined
      }
      align="center"
    />
  );
}
