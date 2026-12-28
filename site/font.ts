import localFont from "next/font/local";

/** The site font. It is part of the project, so a build never waits for Google. */
export const font = localFont({
  src: "./fonts/figtree.woff2",
  weight: "300 900",
  display: "swap",
  variable: "--font-site",
});

/** The slanted heavy style, only for the big faded model names. */
export const markFont = localFont({
  src: "./fonts/figtree-italic.woff2",
  weight: "300 900",
  style: "italic",
  display: "swap",
  preload: false,
  variable: "--font-mark",
});
