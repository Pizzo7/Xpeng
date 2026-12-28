import { Suspense } from "react";
import { TestDriveFormWithParams } from "@/components/forms/TestDriveFormWithParams";
import { LoadIn } from "@/components/motion/LoadIn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testDriveContent as content } from "@/lib/content";
import { site, whatsappLink } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { confirmsByEmail } from "@/lib/test-drive-email";

export const metadata = pageMetadata({ ...content.meta, path: "/test-drive" });

export default function TestDrivePage() {
  const link = "block py-1.5 font-semibold text-mist underline-offset-4 hover:underline";
  const help = (
    <>
      <ol className="mt-6 space-y-3.5">
        {content.steps.map((step, index) => (
          <li key={step} className="flex items-center gap-3.5 text-[15px] text-mist">
            <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-mist/25 text-[13px] font-semibold">{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      <div className="mt-7 border-t border-black/10 pt-5 text-sm">
        <p className="mb-1.5 text-mist-dim">{content.help}</p>
        <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className={link}>Call {site.phone}</a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp {site.whatsapp}</a>
        <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
      </div>
    </>
  );

  return (
    <div className="pt-6 pb-10 sm:pt-8 sm:pb-11">
      <Container>
        <div className="grid gap-6 lg:gap-12 lg:grid-cols-[1fr_1.1fr]">
          <LoadIn>
            <div>
              <SectionHeading as="h1" title={content.title} description={content.body} />
              <div className="hidden lg:block">{help}</div>
            </div>
          </LoadIn>
          <Suspense fallback={<div className="min-h-[40rem]" />}>
            <TestDriveFormWithParams confirmsByEmail={confirmsByEmail} />
          </Suspense>
          <div className="lg:hidden">{help}</div>
        </div>
      </Container>
    </div>
  );
}
