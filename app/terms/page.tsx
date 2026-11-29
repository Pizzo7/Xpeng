import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/data";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms of use for the XPENG Ghana website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="pt-8 pb-12 sm:pt-10 sm:pb-16">
      <Container narrow>
        <SectionHeading title={site.terms.headline} />
        <p className="mt-6 text-mist-dim leading-relaxed whitespace-pre-line">
          {site.terms.body}
        </p>
      </Container>
    </div>
  );
}
