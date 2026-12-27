import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    // WebP only: AVIF takes many seconds to create for large photos.
    formats: ["image/webp"],
    qualities: [75, 85],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [360, 640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    // News lives on XPENG's global site.
    return [{ source: "/news", destination: "https://www.xpeng.com/news", permanent: false }];
  },
  async headers() {
    const longCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=2592000, stale-while-revalidate=86400",
      },
    ];
    return [
      { source: "/videos/:path*", headers: longCache },
      { source: "/brand/:path*", headers: longCache },
      { source: "/images/:path*", headers: longCache },
      { source: "/models/:dir/:file*", headers: longCache },
      { source: "/home/:path*", headers: longCache },
      { source: "/technology/:file(.*\\.webp)", headers: longCache },
    ];
  },
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
};

export default nextConfig;
