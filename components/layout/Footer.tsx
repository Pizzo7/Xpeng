import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { models, site } from "@/lib/data";
import { externalProps, technologyLinks } from "@/lib/nav";

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

function SocialIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    className: "h-5 w-5 shrink-0",
    fill: "currentColor",
  };

  if (name === "instagram") {
    return (
      <svg {...common} fill="url(#ig-gradient)">
        <defs>
          <linearGradient id="ig-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FEDA75" />
            <stop offset="0.3" stopColor="#FA7E1E" />
            <stop offset="0.55" stopColor="#D62976" />
            <stop offset="0.8" stopColor="#962FBF" />
            <stop offset="1" stopColor="#4F5BD5" />
          </linearGradient>
        </defs>
        <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8zM17.4 6.4a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
      </svg>
    );
  }

  if (name === "facebook") {
    return (
      <svg {...common} fill="#1877F2">
        <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.2 3 11 4.4 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.3l.4-2.7h-2.7z" />
      </svg>
    );
  }

  if (name === "whatsapp") {
    return (
      <svg {...common} fill="#25D366">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
      </svg>
    );
  }

  if (name === "youtube") {
    return (
      <svg {...common} fill="#FF0033">
        <path d="M23 12.2s0-3.2-.4-4.6a3 3 0 0 0-2.1-2.1C18.9 5 12 5 12 5s-6.9 0-8.5.5a3 3 0 0 0-2.1 2.1C1 9 1 12.2 1 12.2s0 3.2.4 4.6a3 3 0 0 0 2.1 2.1C5.1 19.4 12 19.4 12 19.4s6.9 0 8.5-.5a3 3 0 0 0 2.1-2.1c.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M17.6 3H20.4l-6.3 7.2L21.5 21h-5.6l-4.4-5.7L6.4 21H3.6l6.7-7.7L2.7 3h5.7l4 5.2L17.6 3zm-1 16.2h1.6L7.5 4.7H5.8l10.8 14.5z" />
    </svg>
  );
}

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  x: "X (Twitter)",
  whatsapp: "WhatsApp",
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      {...externalProps(href)}
      className={`inline-block rounded-sm text-sm leading-6 text-white/65 transition-colors duration-200 hover:text-white ${focusRing}`}
    >
      {children}
    </Link>
  );
}

export function Footer() {
  const buildYear = new Date().getFullYear();
  const socials: [string, string][] = [
    ...Object.entries(site.socials),
    ["whatsapp", `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`],
  ];
  const columns: { title: string; links: { href: string; label: string }[] }[] =
    [
      {
        title: "Models",
        links: models.models.map((model) => ({
          href: model.href,
          label: model.name,
        })),
      },
      { title: "Technology", links: technologyLinks },
      {
        title: "Discover",
        links: [
          { href: "/about", label: "About XPENG" },
          { href: "https://www.xpeng.com/news", label: "News" },
          { href: "/showrooms", label: "Showrooms" },
          { href: "/ownership", label: "Ownership" },
          { href: "https://ir.xiaopeng.com", label: "Investor Relations" },
          { href: "https://www.xpeng.com/esg", label: "ESG Report" },
        ],
      },
      {
        title: "Services",
        links: [
          { href: "/services", label: "Service" },
          { href: "/charging-points", label: "Charging" },
          { href: "/#xpeng-app", label: "XPENG App" },
          { href: "https://www.xpeng.com/user-manual", label: "User Manual" },
          { href: "https://tis.xpeng.com/#/home", label: "Repair Manual" },
          { href: "/test-drive", label: "Book a Test Drive" },
          { href: "/contact", label: "Contact Us" },
        ],
      },
    ];

  return (
    <footer className="bg-[#0e0e0c] text-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 py-10 lg:grid-cols-[300px_1fr] lg:gap-20 lg:py-12">
          <div>
            <Link
              href="/"
              aria-label={`${site.companyName} home`}
              className={`inline-block rounded-sm ${focusRing}`}
            >
              <BrandLogo tone="light" className="relative -ml-1 h-[52px] w-[156px]" />
            </Link>
            <p className="mt-4 max-w-[280px] text-sm leading-6 text-white/65">
              {site.distributorWording}.
            </p>
            <Link
              href="/test-drive"
              className={`mt-5 inline-flex h-10 items-center rounded-[3px] bg-white px-6 text-xs font-semibold text-[#0e0e0c] transition-colors hover:bg-[#a9cc63] ${focusRing}`}
            >
              Book a Test Drive
            </Link>
            <ul className="mt-6 flex gap-2.5">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={socialLabels[name] ?? name}
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] transition-colors hover:bg-white/20 ${focusRing}`}
                  >
                    <SocialIcon name={name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-semibold text-white">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink href={link.href}>{link.label}</FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pb-24 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:gap-8 sm:pb-8 sm:pr-20">
          <p>
            © <CurrentYear buildYear={buildYear} /> {site.companyName}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-sm transition-colors hover:text-white ${focusRing}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
