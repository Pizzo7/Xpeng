import Photo from "@/components/ui/Photo";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ContactIntro, ContactTitle } from "@/components/contact/ContactIntro";
import { MessageForm } from "@/components/contact/MessageForm";
import { SlideIn } from "@/components/motion/SlideIn";
import { contactContent as content } from "@/lib/content";
import { site, whatsappLink } from "@/lib/data";
import { telHref } from "@/lib/format";
import { bandSizes, imageUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { sideFor } from "@/lib/slide";

export const metadata = pageMetadata({ ...content.meta, path: "/contact" });

const wrap = "mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10";
const link =
  "underline-offset-4 transition-colors hover:text-accent hover:underline";

const icons = {
  phone:
    "M5 4h3.5l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  chat: "M4 5h16v11H9l-5 4z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.800 12 21 12 21zm0-9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
};

function Way({
  icon,
  title,
  note,
  children,
}: {
  icon: keyof typeof icons;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col rounded-[2px] border border-black/10 bg-white p-6">
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={icons[icon]} />
      </svg>
      <h2 className="mt-5 text-lg font-semibold text-mist">{title}</h2>
      <p className="mt-1 text-sm leading-relaxed text-mist/65">{note}</p>
      <div className="mt-auto space-y-1 pt-5 text-[15px] font-semibold text-mist">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  const office = site.headOffice;

  return (
    <div className="bg-white">
      <section className="relative flex min-h-[420px] items-end overflow-hidden bg-mist text-white md:h-[56vh]">
        <Photo src={imageUrl(content.image)} alt="" fill priority sizes={bandSizes} className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className={`${wrap} relative w-full pb-10 sm:pb-14`}>
          <Suspense fallback={<ContactTitle {...content.intro} />}>
            <ContactIntro intro={content.intro} quoteIntro={content.quoteIntro} />
          </Suspense>
        </div>
      </section>

      <section className="section-gap overflow-hidden bg-ink-soft">
        <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {[
            <Way key="call" icon="phone" title="Call us" note="Speak to the sales and service team.">
              <a href={telHref(site.phone)} className={`block ${link}`}>{site.phone}</a>
              {site.phoneAlt ? <a href={telHref(site.phoneAlt)} className={`block ${link}`}>{site.phoneAlt}</a> : null}
            </Way>,
            <Way key="chat" icon="chat" title="WhatsApp" note="Send a message or a picture any time.">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>{site.whatsapp}</a>
            </Way>,
            <Way key="mail" icon="mail" title="Email" note="Best for quotes and documents.">
              <a href={`mailto:${site.email}`} className={`break-words ${link}`}>{site.email}</a>
            </Way>,
            <Way key="visit" icon="pin" title="Visit" note={office.shortAddress}>
              <a href={office.mapUrl} target="_blank" rel="noopener noreferrer" className={link}>Get directions</a>
            </Way>,
          ].map((way, index) => (
            <SlideIn key={way.key} from={sideFor(index, 4)} delay={index % 2 === 0 ? 0 : 0.08}>
              {way}
            </SlideIn>
          ))}
        </div>
      </section>

      <section className="section-gap overflow-hidden">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14`}>
          <SlideIn from="left">
            <Suspense fallback={<div className="min-h-[560px] bg-ink-soft" />}>
              <MessageForm />
            </Suspense>
          </SlideIn>
          <SlideIn from="right" className="flex flex-col">
            <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-[2px] bg-panel">
              <p aria-hidden className="absolute inset-0 flex items-center justify-center text-[13px] text-mist/65">Loading map</p>
              <iframe
                title={`Map of ${office.name}`}
                src={office.mapEmbedUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <h2 className="mt-6 text-xl font-semibold text-mist">{office.name}</h2>
            <dl className="mt-3 divide-y divide-black/10 border-y border-black/10 text-sm">
              {office.details.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[96px_1fr] gap-4 py-3">
                  <dt className="text-mist/65">{label}</dt>
                  <dd className="font-medium text-mist">{value}</dd>
                </div>
              ))}
            </dl>
          </SlideIn>
        </div>
      </section>

      <section className="section-gap overflow-hidden bg-ink-soft">
        <div className={wrap}>
          <SlideIn from="left">
            <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">{content.showrooms.title}</h2>
          </SlideIn>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {site.showrooms.map((showroom, index) => (
              <SlideIn key={showroom.id} from={sideFor(index, 3)}>
                <div className="flex h-full flex-col rounded-[2px] border border-black/10 bg-white p-6">
                  <h3 className="text-2xl font-semibold text-mist">{showroom.city}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist/65">{showroom.address}</p>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-mist">
                    <a href={telHref(showroom.phone)} className={link}>{showroom.phone}</a>
                    <a href={showroom.mapUrl} target="_blank" rel="noopener noreferrer" className={link}>Directions</a>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap overflow-hidden">
        <div className={`${wrap} flex flex-col gap-6 md:flex-row md:items-center md:justify-between`}>
          <SlideIn from="left">
            <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">{content.closing.title}</h2>
            <p className="mt-2 text-[15px] text-mist/65">{content.closing.body}</p>
          </SlideIn>
          <SlideIn from="right" className="flex flex-wrap gap-3">
            <Link href="/test-drive" className="inline-flex h-11 items-center rounded-[3px] bg-mist px-7 text-[13px] font-semibold text-white transition-colors hover:bg-accent">Book a Test Drive</Link>
            <Link href="/models" className="inline-flex h-11 items-center rounded-[3px] border border-mist px-7 text-[13px] font-semibold text-mist transition-colors hover:bg-mist hover:text-white">See all models</Link>
          </SlideIn>
        </div>
      </section>
    </div>
  );
}
