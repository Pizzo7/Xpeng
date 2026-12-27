import { redirect } from "next/navigation";
import { getModelPageSlugs } from "@/lib/pages";

export function generateStaticParams() {
  return getModelPageSlugs().map((slug) => ({ slug }));
}

/** Old features URL. The full model page now holds everything. */
export default async function FeaturesRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/models/${slug}`);
}
