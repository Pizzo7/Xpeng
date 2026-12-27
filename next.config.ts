import type { NextConfig } from "next";
import fs from "node:fs";
import imageSizes from "./lib/image-sizes.json";
import siteConfig from "./site/config.json";

interface SiteRedirects {
  links: Record<string, string>;
  pages: { news: boolean };
  redirects: { from: string; to: string }[];
}

/** Changes when a picture changes, so browsers never keep an old one. */
function imagesVersion(): string {
  if (process.env.NODE_ENV !== "production") return "";
  try {
    return JSON.parse(fs.readFileSync("public/_img/manifest.json", "utf8")).version;
  } catch {
    throw new Error("The picture sizes are missing. Build with: npm run build");
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  env: { IMAGES_VERSION: imagesVersion() },
  images: {
    // Sizes are made before the build, not while a visitor waits.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: imageSizes.small,
    deviceSizes: imageSizes.large,
  },
  async redirects() {
    const { links, pages, redirects: extra } = siteConfig as SiteRedirects;
    const redirects = [
      ...extra,
      // Old address of the model details, now part of the model page.
      { from: "/models/:slug/features", to: "/models/:slug" },
      // News lives on the brand's own site.
      ...(pages.news && links.news ? [{ from: "/news", to: links.news }] : []),
    ];
    return redirects.map(({ from, to }) => ({ source: from, destination: to, permanent: false }));
  },
  async headers() {
    const longCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=2592000, stale-while-revalidate=86400",
      },
    ];
    return [
      { source: "/_img/:path*", headers: longCache },
      { source: "/videos/:path*", headers: longCache },
      { source: "/brand/:path*", headers: longCache },
      { source: "/images/:path*", headers: longCache },
      { source: "/models/:dir/:file*", headers: longCache },
      { source: "/home/:path*", headers: longCache },
      { source: "/technology/:file(.*\\.webp)", headers: longCache },
    ];
  },
};

export default nextConfig;
