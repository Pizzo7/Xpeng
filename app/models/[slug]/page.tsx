import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModelPage } from "@/components/model/ModelPage";
import { getModelPage, getModelPageSlugs } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getModelPageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getModelPage(slug);
  if (!page) return { title: "Model" };
  return pageMetadata({
    title: page.fullName,
    description: `${page.fullName}: ${page.tagline}. ${page.studio.body}`,
    path: `/models/${slug}`,
  }) satisfies Metadata;
}

export default async function ModelDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getModelPage(slug);
  if (!page) notFound();
  return <ModelPage page={page} />;
}
