import { ActionLink } from "@/components/info/Parts";
import { wrap } from "@/components/info/Blocks";
import type { LegalPage as LegalContent } from "@/lib/types";

/** Long text page with a list of contents that stays in view on a computer. */
export function LegalPage({ headline, intro, updated, sections, links }: LegalContent) {
  return (
    <div className="bg-white">
      <header className="bg-ink-soft">
        <div className={`${wrap} py-9 sm:py-12`}>
          <h1 className="font-display text-4xl font-semibold leading-tight text-mist sm:text-[56px]">{headline}</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mist/70 sm:text-lg">{intro}</p>
          <p className="mt-4 text-[13px] text-mist/65">Last updated: {updated}</p>
        </div>
      </header>

      <div className={`${wrap} grid gap-8 py-8 sm:py-11 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16`}>
        <nav aria-label="On this page" className="self-start border-b border-black/10 pb-6 lg:sticky lg:top-24 lg:border-b-0 lg:pb-0">
          <h2 className="text-[13px] font-semibold text-mist">On this page</h2>
          <ol className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="flex gap-2.5 py-1.5 text-sm text-mist/65 transition-colors hover:text-mist">
                  <span className="w-5 shrink-0 tabular-nums">{index + 1}.</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-[720px]">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 border-b border-black/10 py-6 first:pt-0">
              <h2 className="text-xl font-semibold leading-snug text-mist sm:text-2xl">
                {index + 1}. {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-mist/75">
                {section.body.map((part) =>
                  typeof part === "string" ? (
                    <p key={part}>{part}</p>
                  ) : (
                    <ul key={part[0]} className="space-y-2">
                      {part.map((line) => (
                        <li key={line} className="flex gap-3">
                          <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {links.map((link) => (
              <div key={link.href} className="rounded-[2px] border border-black/10 bg-ink-soft p-5">
                <ActionLink href={link.href} label={`${link.label} →`} className="text-[15px] font-semibold text-mist transition-colors hover:text-accent" />
                <p className="mt-1.5 text-sm leading-relaxed text-mist/65">{link.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
