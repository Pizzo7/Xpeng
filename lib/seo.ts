import type { Metadata } from "next";

const SITE = "XPENG Ghana";

/** Per-page title, description, Open Graph, and Twitter card. */
export function pageMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE}`;
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "XPENG Ghana — electric cars in Ghana",
  };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      locale: "en_GH",
      type: "website",
      url: path,
      siteName: SITE,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
