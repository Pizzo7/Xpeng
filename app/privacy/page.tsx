import { LegalPage } from "@/components/info/LegalPage";
import { legalContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const content = legalContent.privacy;

export const metadata = pageMetadata({ ...content.meta, path: "/privacy" });

export default function PrivacyPage() {
  return <LegalPage {...content} />;
}
