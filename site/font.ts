import { Figtree } from "next/font/google";

/** The site font. Swap the import and the name to use another Google font. */
export const font = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-site",
});
