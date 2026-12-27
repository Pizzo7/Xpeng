import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ContactIntro, ContactTitle } from "@/components/contact/ContactIntro";
import { MessageForm } from "@/components/contact/MessageForm";
import { SlideIn } from "@/components/motion";
import { site } from "@/lib/data";
import { telHref } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { sideFor } from "@/lib/slide";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Call, WhatsApp, email or visit XPENG Ghana in Accra, Takoradi and Kumasi.",
  path: "/contact",
});

const wrap = "mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10";
const link =
  "underline-offset-4 transition-colors hover:text-[#6d9427] hover:underline";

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
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#6d9427]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={icons[icon]} />
      </svg>
      <h2 className="mt-5 text-lg font-semibold text-mist">{title}</h2>
      <p className="mt-1 text-sm leading-relaxed text-[#0e0e0c]/65">{note}</p>
      <div className="mt-auto space-y-1 pt-5 text-[15px] font-semibold text-mist">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  const location = site.contactLocation;
  const whatsapp = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

  return (
    <div className="bg-white">
      <section className="relative flex min-h-[420px] items-end overflow-hidden bg-[#0e0e0c] text-white md:h-[56vh]">
        <Image src="/models/gx/drive.webp" alt="" fill priority quality={85} sizes="(min-width: 768px) 100vw, 200vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className={`${wrap} relative w-full pb-10 sm:pb-14`}>
          <Suspense fallback={<ContactTitle />}>
            <ContactIntro />
          </Suspense>
        </div>
      </section>

      <section className="section-gap overflow-hidden bg-[#f6f6f3]">
        <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {[
            <Way key="call" icon="phone" title="Call us" note="Speak to the sales and service team.">
              <a href={telHref(site.phone)} className={`block ${link}`}>{site.phone}</a>
              <a href={telHref(site.phoneAlt)} className={`block ${link}`}>{site.phoneAlt}</a>
            </Way>,
            <Way key="chat" icon="chat" title="WhatsApp" note="Send a message or a picture any time.">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={link}>{site.whatsapp}</a>
            </Way>,
            <Way key="mail" icon="mail" title="Email" note="Best for quotes and documents.">
              <a href={`mailto:${site.email}`} className={`break-words ${link}`}>{site.email}</a>
            </Way>,
            <Way key="visit" icon="pin" title="Visit" note="Plot A1 & A2, Obetsebi Lamptey, Accra">
              <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className={link}>Get directions</a>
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
            <Suspense fallback={<div className="min-h-[560px] bg-[#f6f6f3]" />}>
              <MessageForm />
            </Suspense>
          </SlideIn>
          <SlideIn from="right" className="flex flex-col">
            <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-[2px] bg-[#f0efec]">
              <iframe
                title={`Map of ${location.name}`}
                src={location.mapEmbedUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <h2 className="mt-6 text-xl font-semibold text-mist">{location.name}</h2>
            <dl className="mt-3 divide-y divide-black/10 border-y border-black/10 text-sm">
              {[
                ["Company", "Stallion Motors Ghana Limited"],
                ["Address", "Plot A1 & A2, Obetsebi Lamptey, Accra, Ghana"],
                ["Post", "P.O. Box KN3449, Kaneshie, Accra"],
                ["Hours", location.hours],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[96px_1fr] gap-4 py-3">
                  <dt className="text-[#0e0e0c]/65">{label}</dt>
                  <dd className="font-medium text-mist">{value}</dd>
                </div>
              ))}
            </dl>
          </SlideIn>
        </div>
      </section>

      <section className="section-gap overflow-hidden bg-[#f6f6f3]">
        <div className={wrap}>
          <SlideIn from="left">
            <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">Find us in three cities</h2>
          </SlideIn>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {site.showrooms.map((showroom, index) => (
              <SlideIn key={showroom.id} from={sideFor(index, 3)}>
                <div className="flex h-full flex-col rounded-[2px] border border-black/10 bg-white p-6">
                  <h3 className="text-2xl font-semibold text-mist">{showroom.city}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0e0e0c]/65">{showroom.address}</p>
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
            <h2 className="font-display text-3xl text-mist sm:text-[42px] sm:leading-tight">Ready to drive one?</h2>
            <p className="mt-2 text-[15px] text-[#0e0e0c]/65">Pick a model, a city and a time. It takes about a minute.</p>
          </SlideIn>
          <SlideIn from="right" className="flex flex-wrap gap-3">
            <Link href="/test-drive" className="inline-flex h-11 items-center rounded-[3px] bg-[#0e0e0c] px-7 text-[13px] font-semibold text-white transition-colors hover:bg-[#6d9427]">Book a Test Drive</Link>
            <Link href="/models" className="inline-flex h-11 items-center rounded-[3px] border border-[#0e0e0c] px-7 text-[13px] font-semibold text-mist transition-colors hover:bg-[#0e0e0c] hover:text-white">See all models</Link>
          </SlideIn>
        </div>
      </section>
    </div>
  );
}
