import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/data";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for XPENG Ghana customers and website visitors.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="pt-6 pb-10 sm:pt-8 sm:pb-11">
      <Container narrow>
        <SectionHeading title={site.privacy.headline} />
        <p className="mt-6 text-mist-dim leading-relaxed whitespace-pre-line">
          {site.privacy.body}
        </p>
      </Container>
    </div>
  );
}
