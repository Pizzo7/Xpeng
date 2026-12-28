"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { LoadIn } from "@/components/motion/LoadIn";
import { FieldShake } from "@/components/motion/FieldShake";
import { models, site, whatsappLink } from "@/lib/data";
import { longDate, times } from "@/lib/test-drive";

const showroomCities = new Set(site.showrooms.map((room) => room.city));
const SEND_TIMEOUT_MS = 25000;

/** Today on the visitor's own calendar, as 2027-01-31. */
function today(): string {
  const now = new Date();
  const two = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

const schema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name").max(100, "Please use a shorter name"),
    phone: z
      .string()
      .trim()
      .regex(/^[+\d\s()-]+$/, "Please enter a phone number, e.g. 024 123 4567")
      .refine((value) => value.replace(/\D/g, "").length >= 9, "This number looks too short")
      .refine((value) => value.length <= 40, "This number looks too long"),
    email: z.string().trim().email("Please check your email address").max(200).or(z.literal("")),
    model: z.string().min(1, "Please choose a model"),
    city: z.string().min(1, "Please choose a city"),
    showroomId: z.string().optional(),
    preferredDate: z
      .string()
      .min(1, "Please choose a date")
      .refine((value) => !value || value >= today(), "Please choose today or a later date"),
    preferredTime: z.string().min(1, "Please choose a time of day"),
    preferWhatsApp: z.boolean().optional(),
    message: z.string().max(3000, "Please use a shorter message").optional(),
    fax: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (showroomCities.has(data.city) && !data.showroomId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["showroomId"],
        message: "Please choose a showroom",
      });
    }
  });

type FormValues = z.infer<typeof schema>;

/** The booking in short lines, for the summary and for WhatsApp. */
function summary(data: FormValues): [string, string][] {
  const model = models.models.find((item) => item.id === data.model)?.fullName ?? data.model;
  const room = site.showrooms.find((item) => item.id === data.showroomId);
  return [
    ["Model", model],
    ["Place", room?.name ?? data.city],
    ["Date", longDate(data.preferredDate)],
    ["Time", data.preferredTime],
  ];
}

function bookingLink(data: FormValues): string {
  const lines = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ...summary(data),
    ["Message", data.message],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  return whatsappLink(`Hello ${site.siteName}, I would like to book a test drive.\n\n${lines.join("\n")}`);
}

type Status =
  | { name: "idle" | "sending" }
  | { name: "sent"; data: FormValues; confirmed: boolean }
  | { name: "failed"; data: FormValues; offline: boolean };

export function TestDriveForm({
  initialModel = "",
  confirmsByEmail = false,
}: {
  initialModel?: string;
  /** Customers who leave an email address get a copy of their booking. */
  confirmsByEmail?: boolean;
}) {
  const knownModel = models.models.some((model) => model.id === initialModel)
    ? initialModel
    : "";
  const [status, setStatus] = useState<Status>({ name: "idle" });
  // Set after loading: the page itself was made on the day of the build.
  const [minDate, setMinDate] = useState<string>();
  const resultRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      model: knownModel,
      city: "",
      showroomId: "",
      preferredDate: "",
      preferredTime: "",
      preferWhatsApp: false,
      message: "",
      fax: "",
    },
  });

  const city = watch("city");
  const model = models.models.find((item) => item.id === watch("model"));
  const cityShowrooms = useMemo(
    () => site.showrooms.filter((room) => room.city === city),
    [city],
  );
  const onlyRoom = cityShowrooms.length === 1 ? cityShowrooms[0] : undefined;

  useEffect(() => setMinDate(today()), []);

  // A city with one showroom needs no second question.
  useEffect(() => {
    setValue("showroomId", onlyRoom?.id ?? "");
  }, [onlyRoom, city, setValue]);

  // Bring the answer into view, and read it out to screen readers.
  useEffect(() => {
    if (status.name !== "sent" && status.name !== "failed") return;
    resultRef.current?.focus({ preventScroll: true });
    resultRef.current?.scrollIntoView({ block: status.name === "sent" ? "start" : "center" });
  }, [status]);

  const onSubmit = async (data: FormValues) => {
    if (status.name === "sending") return;
    setStatus({ name: "sending" });
    try {
      const res = await fetch("/api/test-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          email: data.email || undefined,
          showroomId: data.showroomId || undefined,
        }),
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      });
      if (!res.ok) throw new Error("Request failed");
      const { confirmed } = (await res.json()) as { confirmed?: boolean };
      setStatus({ name: "sent", data, confirmed: Boolean(confirmed) });
      // Their contact details stay, in case they book a second car.
      reset({ ...data, model: "", preferredDate: "", preferredTime: "", message: "" });
    } catch {
      setStatus({ name: "failed", data, offline: !navigator.onLine });
    }
  };

  if (status.name === "sent") {
    const { data } = status;
    const room = site.showrooms.find((item) => item.id === data.showroomId);
    return (
      <div ref={resultRef} tabIndex={-1} className="scroll-mt-20 self-start outline-none" role="status">
        <div className="pop rounded-md bg-ink-soft p-5 shadow-card sm:p-8">
        <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-bright text-mist">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 className="title-block mt-4 text-mist">Request received</h2>
        <p className="mt-2 leading-relaxed text-mist-dim">
          Thank you, {data.name.split(/\s+/)[0]}. We will {data.preferWhatsApp ? "message you on WhatsApp" : "contact you"} at{" "}
          <span className="font-semibold text-mist">{data.phone}</span> to confirm the exact time. Your visit is not final until then.
        </p>
        {status.confirmed ? (
          <p className="mt-2 break-words text-sm leading-relaxed text-mist-dim">
            We sent a copy to <span className="font-semibold text-mist">{data.email}</span>. If you do not see it, check your spam folder.
          </p>
        ) : null}
        <dl className="mt-5 divide-y divide-black/10 border-y border-black/10 text-sm">
          {summary(data).map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-3">
              <dt className="text-mist-dim">{label}</dt>
              <dd className="text-right font-semibold text-mist">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={bookingLink(data)} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            Message us on WhatsApp
          </a>
          {room ? (
            <a href={room.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              Get directions
            </a>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setStatus({ name: "idle" })}
          className="tap mt-6 text-sm font-semibold text-mist underline underline-offset-4"
        >
          Book another test drive
        </button>
        </div>
      </div>
    );
  }

  const sending = status.name === "sending";

  return (
    <LoadIn>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 rounded-md bg-ink-soft p-5 shadow-card sm:p-8"
        aria-busy={sending}
        data-booking-form
        noValidate
      >
        <div>
          <h2 className="title-block text-mist">
            Request your test drive
          </h2>
          <p className="mt-1 text-sm text-mist-dim">
            It takes about a minute. We will contact you to confirm.
          </p>
        </div>

        <fieldset className="space-y-4">
          <legend className="mb-3 text-sm font-semibold text-mist">1. Your car and visit</legend>
          <FieldShake shake={Boolean(errors.model)}>
            <Select
              label="Model"
              placeholder="Choose a model"
              error={errors.model?.message}
              options={models.models.map((item) => ({
                value: item.id,
                label: item.fullName,
              }))}
              {...register("model")}
            />
          </FieldShake>
          {model ? (
            <div className="flex items-center gap-4 rounded-md bg-white px-4 py-3">
              <Photo key={model.id} src={`/models/finder/${model.id}.webp`} alt="" width={1800} height={605} sizes="180px" className="h-auto w-36 shrink-0 sm:w-44" />
              <p className="min-w-0 text-sm">
                <span className="block font-semibold text-mist">{model.fullName}</span>
                <span className="block text-mist-dim">{model.tagline}</span>
              </p>
            </div>
          ) : null}
          <FieldShake shake={Boolean(errors.city)}>
            <Select
              label="City"
              placeholder="Choose a city"
              error={errors.city?.message}
              options={site.cities.map((item) => ({
                value: item,
                label: item,
              }))}
              {...register("city")}
            />
          </FieldShake>
          {cityShowrooms.length > 1 ? (
            <FieldShake shake={Boolean(errors.showroomId)}>
              <Select
                label="Showroom"
                placeholder="Choose a showroom"
                error={errors.showroomId?.message}
                options={cityShowrooms.map((room) => ({
                  value: room.id,
                  label: room.name,
                }))}
                {...register("showroomId")}
              />
            </FieldShake>
          ) : null}
          {city && cityShowrooms.length < 2 ? (
            <p className="text-sm leading-relaxed text-mist-dim">
              {onlyRoom ? (
                <><span className="font-semibold text-mist">{onlyRoom.name}</span>, {onlyRoom.address}</>
              ) : (
                "We will contact you to arrange a place."
              )}
            </p>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <FieldShake shake={Boolean(errors.preferredDate)}>
              <Input
                label="Preferred date"
                type="date"
                min={minDate}
                error={errors.preferredDate?.message}
                {...register("preferredDate")}
              />
            </FieldShake>
            <FieldShake shake={Boolean(errors.preferredTime)}>
              <Select
                label="Time of day"
                placeholder="Choose a time"
                error={errors.preferredTime?.message}
                options={times.map((time) => ({ value: time, label: time }))}
                {...register("preferredTime")}
              />
            </FieldShake>
          </div>
        </fieldset>

        <fieldset className="space-y-4 border-t border-black/10 pt-5">
          <legend className="float-left mb-3 w-full text-sm font-semibold text-mist">2. Your details</legend>
          <div className="clear-both grid gap-4 sm:grid-cols-2">
            <FieldShake shake={Boolean(errors.name)}>
              <Input
                label="Full name"
                autoComplete="name"
                error={errors.name?.message}
                {...register("name")}
              />
            </FieldShake>
            <FieldShake shake={Boolean(errors.phone)}>
              <Input
                label="Phone"
                type="tel"
                autoComplete="tel"
                error={errors.phone?.message}
                {...register("phone")}
              />
            </FieldShake>
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-mist">
            <input
              type="checkbox"
              className="h-5 w-5 shrink-0 cursor-pointer rounded accent-[color:var(--mist)]"
              {...register("preferWhatsApp")}
            />
            Contact me on WhatsApp at this number
          </label>
          <FieldShake shake={Boolean(errors.email)}>
            <Input
              label="Email (optional)"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register("email")}
            />
            {confirmsByEmail && !errors.email ? (
              <p className="mt-1.5 text-[13px] text-mist-dim">We will send you a copy of your booking.</p>
            ) : null}
          </FieldShake>
          <FieldShake shake={Boolean(errors.message)}>
            <Textarea
              label="Anything we should know? (optional)"
              error={errors.message?.message}
              {...register("message")}
            />
          </FieldShake>
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <input type="text" tabIndex={-1} autoComplete="off" {...register("fax")} />
          </div>
        </fieldset>

        {status.name === "failed" ? (
          <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-md border border-red-700/40 bg-white p-4 outline-none sm:p-5">
            <p className="font-semibold text-red-700">
              {status.offline ? "You are offline" : "We could not send your request"}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-mist-dim">
              {status.offline
                ? "Your details are still here. Connect to the internet, then try again."
                : "Your details are still here. Try again, or send the same booking on WhatsApp. It is already written for you."}
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={bookingLink(status.data)} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                Send on WhatsApp
              </a>
              <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="btn btn-line">
                Call {site.phone}
              </a>
            </div>
          </div>
        ) : null}

        <div>
          <Button type="submit" className="w-full" disabled={sending}>
            {sending ? (
              <>
                <span aria-hidden className="mr-2.5 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Sending your request
              </>
            ) : status.name === "failed" ? (
              "Try again"
            ) : (
              "Request my test drive"
            )}
          </Button>
          <p className="mt-3 text-center text-[13px] leading-relaxed text-mist-dim">
            We use your details to arrange this test drive.{" "}
            <Link href="/privacy" className="font-semibold text-mist underline underline-offset-2">
              Privacy Policy
            </Link>
          </p>
        </div>
      </form>
    </LoadIn>
  );
}
