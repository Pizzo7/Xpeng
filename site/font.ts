import localFont from "next/font/local";

/** The site font. It is part of the project, so a build never waits for Google. */
export const font = localFont({
  src: "./fonts/figtree.woff2",
  weight: "300 900",
  display: "swap",
  variable: "--font-site",
});
