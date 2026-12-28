import { LegalPage } from "@/components/info/LegalPage";
import { legalContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const content = legalContent.terms;

export const metadata = pageMetadata({ ...content.meta, path: "/terms" });

export default function TermsPage() {
  return <LegalPage {...content} />;
}
