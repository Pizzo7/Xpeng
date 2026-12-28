import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageProgress } from "@/components/layout/PageProgress";
import { CookieNotice } from "@/components/layout/CookieNotice";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { JsonLdOrganization } from "@/components/seo/JsonLdOrganization";
import { site } from "@/lib/data";
import { ogLocale, shareImage } from "@/lib/seo";
import { theme, themeVars } from "@/lib/theme";
import { font, markFont } from "@/site/font";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: theme.background,
};

const title = `${site.siteName} | ${site.brand} Models`;

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: title,
    template: `%s | ${site.siteName}`,
  },
  description: site.description,
  openGraph: {
    title,
    description: site.share.description,
    locale: ogLocale,
    type: "website",
    siteName: site.siteName,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.share.description,
    images: [shareImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The cookie script may mark <html> before React starts.
    <html lang={site.locale} style={themeVars} suppressHydrationWarning>
      <body
        className={`${font.variable} ${markFont.variable} min-h-screen flex flex-col font-sans`}
      >
        <JsonLdOrganization />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-mist focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <PageProgress />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieNotice />
        <WhatsAppButton />
      </body>
    </html>
  );
}
