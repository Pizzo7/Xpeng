import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { legalContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const content = legalContent.privacy;

export const metadata = pageMetadata({ ...content.meta, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <div className="pt-6 pb-10 sm:pt-8 sm:pb-11">
      <Container narrow>
        <SectionHeading title={content.headline} />
        <p className="mt-6 text-mist-dim leading-relaxed whitespace-pre-line">{content.body}</p>
      </Container>
    </div>
  );
}
