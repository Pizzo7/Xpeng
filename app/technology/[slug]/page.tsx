import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks, wrap } from "@/components/info/Blocks";
import { CtaBand, InfoHero, Notes, Section, SectionIntro } from "@/components/info/Parts";
import { pageMetadata } from "@/lib/seo";
import { getTechnologyPage, technologyPages } from "@/lib/technology";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return technologyPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const page = getTechnologyPage((await params).slug);
  if (!page) return {};
  return pageMetadata({ title: page.name, description: page.description, path: `/technology/${page.slug}` });
}

export default async function TechnologyPage({ params }: PageProps) {
  const page = getTechnologyPage((await params).slug);
  if (!page) notFound();

  return (
    <div className="bg-white">
      <InfoHero {...page.hero} />
      <nav aria-label="Technology" className="border-b border-black/10">
        <div className={`${wrap} no-scrollbar flex gap-7 overflow-x-auto`}>
          {technologyPages.map(({ slug, name }) => (
            <Link
              key={slug}
              href={`/technology/${slug}`}
              aria-current={slug === page.slug ? "page" : undefined}
              className={`shrink-0 border-b-2 py-3.5 text-sm transition-colors ${slug === page.slug ? "border-[#9cc83c] font-semibold text-[#0e0e0c]" : "border-transparent text-[#0e0e0c]/65 hover:text-[#0e0e0c]"}`}
            >
              {name}
            </Link>
          ))}
        </div>
      </nav>
      <Section>
        <SectionIntro {...page.intro} />
      </Section>
      <Blocks blocks={page.blocks} joinFirst />
      <CtaBand {...page.cta} />
      <Notes items={page.notes} />
    </div>
  );
}
