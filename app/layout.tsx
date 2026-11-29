import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieNotice } from "@/components/layout/CookieNotice";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { JsonLdOrganization } from "@/components/seo/JsonLdOrganization";
import { MotionProvider } from "@/components/motion";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeScript } from "@/components/theme/ThemeScript";
import { site } from "@/lib/data";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-figtree",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `${site.companyName} | XPENG Models`,
    template: `%s | ${site.companyName}`,
  },
  description:
    "Discover XPENG electric vehicles in Ghana. Explore models and book a test drive with the authorized distributor.",
  openGraph: {
    title: `${site.companyName} | XPENG Models`,
    description: "Explore the XPENG lineup and book a test drive.",
    locale: "en_GH",
    type: "website",
    siteName: site.companyName,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "XPENG Ghana — electric cars in Ghana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.companyName} | XPENG Models`,
    description: "Explore the XPENG lineup and book a test drive.",
    images: ["/opengraph-image"],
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
    <html lang="en-GH" data-theme="light" suppressHydrationWarning>
      <body
        className={`${figtree.variable} min-h-screen flex flex-col font-sans`}
      >
        <ThemeScript />
        <ThemeProvider>
          <MotionProvider>
            <JsonLdOrganization />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-mist focus:px-4 focus:py-2 focus:text-white"
            >
              Skip to content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <CookieNotice />
            <WhatsAppButton />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
