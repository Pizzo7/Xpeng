import { Suspense } from "react";
import { TestDriveFormWithParams } from "@/components/forms/TestDriveFormWithParams";
import { LoadIn } from "@/components/motion/LoadIn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testDriveContent as content } from "@/lib/content";
import { site } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...content.meta, path: "/test-drive" });

export default function TestDrivePage() {
  return (
    <div className="pt-6 pb-10 sm:pt-8 sm:pb-11">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <LoadIn>
            <div>
              <SectionHeading as="h1" title={content.title} description={content.body} />
              <div className="mt-6 space-y-2 text-sm text-mist-dim">
                <p>Phone: {site.phone}</p>
                <p>WhatsApp: {site.whatsapp}</p>
                <p>Email: {site.email}</p>
              </div>
            </div>
          </LoadIn>
          <Suspense fallback={<div className="min-h-[40rem]" />}>
            <TestDriveFormWithParams />
          </Suspense>
        </div>
      </Container>
    </div>
  );
}
