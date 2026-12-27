import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { MediaFrame } from "@/components/model/MediaFrame";
import { LoadIn } from "@/components/model/Motion";
import { SlideIn } from "@/components/motion/SlideIn";
import { Stats, wrap } from "@/components/info/Blocks";
import { sideFor } from "@/lib/slide";
import type { Media, PageStat } from "@/lib/pages";

export interface Action {
  href: string;
  label: string;
}

const base =
  "inline-flex h-11 items-center justify-center rounded-[3px] border px-7 text-[13px] font-semibold transition-colors";
export const button = {
  dark: `${base} border-[#0e0e0c] bg-[#0e0e0c] text-white hover:border-[#6d9427] hover:bg-[#6d9427]`,
  line: `${base} border-[#0e0e0c] text-[#0e0e0c] hover:bg-[#0e0e0c] hover:text-white`,
  light: `${base} border-white bg-white text-[#0e0e0c] hover:bg-transparent hover:text-white`,
  lightLine: `${base} border-white text-white hover:bg-white hover:text-[#0e0e0c]`,
};

/** Internal pages use Link. Phone, email and outside links use a plain anchor. */
export function ActionLink({ href, label, className }: Action & { className: string }) {
  if (href.startsWith("/")) return <Link href={href} className={className}>{label}</Link>;
  const newTab = href.startsWith("https://wa.me");
  return (
    <a href={href} className={className} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {label}
    </a>
  );
}

export function InfoHero({
  title,
  body,
  media,
  stats,
  actions = [],
  imageClassName = "",
}: {
  title: string;
  body: string;
  media: Media;
  stats?: PageStat[];
  actions?: Action[];
  imageClassName?: string;
}) {
  return (
    <section className="relative flex min-h-[460px] items-end overflow-hidden bg-[#0e0e0c] text-white md:h-[68vh]">
      <MediaFrame id="" media={media} sizes="(min-width: 768px) 110vw, 220vw" priority className={imageClassName} controlClassName="top-5 right-5" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
      <div className={`${wrap} relative z-10 grid w-full gap-8 pb-9 sm:pb-11 ${stats ? "lg:grid-cols-[1fr_auto] lg:items-end" : ""}`}>
        <LoadIn>
          <h1 className="max-w-3xl text-balance font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.04]">{title}</h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/85 sm:text-lg">{body}</p>
          {actions.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {actions.map((action, index) => (
                <ActionLink key={action.href} {...action} className={index === 0 ? button.light : button.lightLine} />
              ))}
            </div>
          ) : null}
        </LoadIn>
        {stats ? (
          <LoadIn delay={0.2} className="lg:min-w-[440px]">
            <Stats items={stats} />
          </LoadIn>
        ) : null}
      </div>
    </section>
  );
}

/** Heading on the left, short text on the right. */
export function SectionIntro({ title, body, className = "" }: { title: string; body?: string; className?: string }) {
  return (
    <div className={`grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 ${className}`}>
      <SlideIn from="left">
        <h2 className="text-balance font-display text-3xl text-mist sm:text-[42px] sm:leading-[1.1]">{title}</h2>
      </SlideIn>
      {body ? (
        <SlideIn from="right">
          <p className="text-[15px] leading-relaxed text-[#0e0e0c]/65 sm:text-base">{body}</p>
        </SlideIn>
      ) : null}
    </div>
  );
}

export function Section({
  children,
  tone = "white",
  id,
  joined = false,
}: {
  children: ReactNode;
  tone?: "white" | "soft";
  id?: string;
  /** Follows a section with the same background */
  joined?: boolean;
}) {
  return (
    <section id={id} className={`section-gap scroll-mt-16 overflow-hidden ${joined ? "section-gap-joined" : ""} ${tone === "soft" ? "bg-[#f6f6f3]" : "bg-white"}`}>
      <div className={wrap}>{children}</div>
    </section>
  );
}

export interface PhotoItem {
  title: string;
  body: string;
  image: string;
  action?: Action;
}

/** Picture cards. The whole card is one link when it has an action. */
export function PhotoCards({ items, columns = 3 }: { items: PhotoItem[]; columns?: 2 | 3 | 4 }) {
  const grid = { 2: "md:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <div className={`grid gap-4 lg:gap-5 ${grid}`}>
      {items.map((item, index) => {
        const card = (
          <article className="flex h-full flex-col overflow-hidden rounded-[2px] border border-black/10 bg-white">
            <div className={`relative overflow-hidden bg-[#f0efec] ${columns === 2 ? "aspect-[2/1]" : "aspect-[16/10]"}`}>
              <Image
                src={`${item.image}.webp`}
                alt=""
                fill
                quality={85}
                sizes={columns === 2 ? "(min-width: 768px) 760px, 120vw" : "(min-width: 1024px) 560px, (min-width: 640px) 60vw, 120vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-lg font-semibold leading-snug text-mist sm:text-xl">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#0e0e0c]/65">{item.body}</p>
              {item.action ? (
                <span className="mt-auto pt-4 text-[13px] font-semibold text-mist transition-colors group-hover:text-[#6d9427]">
                  {item.action.label} <span aria-hidden>→</span>
                </span>
              ) : null}
            </div>
          </article>
        );
        return (
          <SlideIn key={item.title} from={sideFor(index, columns)} delay={(index % 2) * 0.08} className="h-full">
            {item.action ? (
              <Link href={item.action.href} className="group block h-full rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e0e0c]">
                {card}
              </Link>
            ) : (
              card
            )}
          </SlideIn>
        );
      })}
    </div>
  );
}

/** Numbered steps joined by a line. */
export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className={`grid gap-6 sm:grid-cols-2 lg:gap-8 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {items.map((item, index) => (
        <SlideIn as="li" key={item.title} from={sideFor(index, items.length)} delay={index * 0.06}>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0e0e0c] text-[13px] font-semibold text-white">{index + 1}</span>
            <span aria-hidden className="h-px flex-1 bg-black/20" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-mist">{item.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#0e0e0c]/65">{item.body}</p>
        </SlideIn>
      ))}
    </ol>
  );
}

/** Picture on one side, text on the other. */
export function Split({
  image,
  title,
  children,
  flip = false,
}: {
  image: string;
  title: string;
  children: ReactNode;
  flip?: boolean;
}) {
  return (
    <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
      <SlideIn from={flip ? "right" : "left"} className={flip ? "lg:order-2" : ""}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[#f0efec]">
          <Image src={`${image}.webp`} alt="" fill quality={85} sizes="(min-width: 1024px) 760px, 120vw" className="object-cover" />
        </div>
      </SlideIn>
      <SlideIn from={flip ? "left" : "right"}>
        <h2 className="text-balance font-display text-3xl text-mist sm:text-[38px] sm:leading-[1.12]">{title}</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#0e0e0c]/70">{children}</div>
      </SlideIn>
    </div>
  );
}

/** Closing band over a picture. */
export function CtaBand({ title, body, image, actions }: { title: string; body: string; image: string; actions: Action[] }) {
  return (
    <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#0e0e0c] text-white md:min-h-[52vh]">
      <MediaFrame id="" media={{ image }} sizes="(min-width: 768px) 110vw, 220vw" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/10" />
      <div className={`${wrap} relative z-10 w-full py-12`}>
        <SlideIn from="left" className="max-w-lg">
          <h2 className="text-balance font-display text-3xl sm:text-[44px] sm:leading-[1.08]">{title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/85">{body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {actions.map((action, index) => (
              <ActionLink key={action.href} {...action} className={index === 0 ? button.light : button.lightLine} />
            ))}
          </div>
        </SlideIn>
      </div>
    </section>
  );
}

export function Notes({ items }: { items: string[] }) {
  return (
    <div className="bg-[#f6f6f3]">
      <div className={`${wrap} space-y-1.5 py-6 text-xs leading-relaxed text-[#0e0e0c]/60`}>
        {items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </div>
  );
}
