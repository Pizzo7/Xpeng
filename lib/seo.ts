import type { Metadata } from "next";
import { site } from "@/lib/data";

/** Open Graph wants en_GH, HTML wants en-GH. */
export const ogLocale = site.locale.replace("-", "_");

export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.siteName}, ${site.share.title.charAt(0).toLowerCase()}${site.share.title.slice(1)}`,
};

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
  const fullTitle = `${title} | ${site.siteName}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      locale: ogLocale,
      type: "website",
      url: path,
      siteName: site.siteName,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}
