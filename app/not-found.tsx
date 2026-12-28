import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Page not found",
  description: `This ${site.siteName} page is not available.`,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-xs uppercase tracking-brand text-mist">404</p>
      <h1 className="title-page mt-3 text-mist">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-mist-dim">
        The page you are looking for is not available. Head home or book a test
        drive instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="btn btn-line"
        >
          Home
        </Link>
        <Link
          href="/test-drive"
          className="btn btn-dark"
        >
          Book a Test Drive
        </Link>
      </div>
    </div>
  );
}
