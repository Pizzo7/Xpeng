"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Reveal, FieldShake, PopIn } from "@/components/motion";
import { models, site } from "@/lib/data";

const showroomCities = new Set(site.showrooms.map((room) => room.city));

const schema = z
  .object({
    name: z.string().min(2, "Please enter your full name"),
    phone: z
      .string()
      .min(7, "Please enter a valid phone number")
      .regex(/^[+\d\s()-]+$/, "Use digits and phone characters only"),
    email: z.string().email("Please enter a valid email"),
    model: z.string().min(1, "Select a model"),
    city: z.string().min(1, "Select a city"),
    showroomId: z.string().optional(),
    preferredDate: z.string().min(1, "Choose a preferred date"),
    preferredTime: z.string().min(1, "Choose a preferred time"),
    preferWhatsApp: z.boolean().optional(),
    message: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (showroomCities.has(data.city) && !data.showroomId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["showroomId"],
        message: "Select a showroom",
      });
    }
  });

type FormValues = z.infer<typeof schema>;

const whatsappNumber = site.whatsapp.replace(/[^\d]/g, "");
const whatsappHref = whatsappNumber
  ? `https://wa.me/${whatsappNumber}`
  : "https://wa.me/233558123400";

export function TestDriveForm({ initialModel = "" }: { initialModel?: string }) {
  const knownModel = models.models.some((model) => model.id === initialModel)
    ? initialModel
    : "";
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [offerWhatsApp, setOfferWhatsApp] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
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
    },
  });

  const city = watch("city");
  const needsShowroom = showroomCities.has(city);
  const cityShowrooms = useMemo(
    () => site.showrooms.filter((room) => room.city === city),
    [city],
  );

  useEffect(() => {
    if (!needsShowroom) setValue("showroomId", "");
  }, [needsShowroom, setValue]);

  const onSubmit = async (data: FormValues) => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/test-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          showroomId: data.showroomId || undefined,
        }),
      });
      if (!res.ok) {
        throw new Error("Request failed");
      }
      setOfferWhatsApp(Boolean(data.preferWhatsApp));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong. Please try again or call us directly.",
      );
    }
  };

  if (status === "success") {
    return (
      <PopIn>
        <div
          className="rounded-sm border border-mist/30 bg-ink-soft p-8 shadow-card"
          role="status"
        >
          <h3 className="font-display text-2xl text-mist">Request received</h3>
          <p className="mt-3 leading-relaxed text-mist-dim">
            Thank you. Our team will confirm your test drive shortly. For a
            faster reply, WhatsApp us on {site.whatsapp}.
          </p>
          {offerWhatsApp ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-mist underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
            >
              Continue on WhatsApp
            </a>
          ) : null}
          <Button
            type="button"
            variant="secondary"
            className="mt-6"
            onClick={() => setStatus("idle")}
          >
            Submit another request
          </Button>
        </div>
      </PopIn>
    );
  }

  return (
    <Reveal>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-md bg-ink-soft p-5 shadow-card sm:p-8"
        noValidate
      >
        <div className="pb-1">
          <h2 className="font-display text-2xl text-mist">
            Request your test drive
          </h2>
          <p className="mt-1 text-sm text-mist-dim">
            Tell us a little about you. It only takes a minute.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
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
        <FieldShake shake={Boolean(errors.email)}>
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
        </FieldShake>
        <FieldShake shake={Boolean(errors.model)}>
          <Select
            label="Model"
            placeholder="Select a model"
            error={errors.model?.message}
            options={models.models.map((model) => ({
              value: model.id,
              label: model.fullName,
            }))}
            {...register("model")}
          />
        </FieldShake>
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldShake shake={Boolean(errors.city)}>
            <Select
              label="City"
              placeholder="Select a city"
              error={errors.city?.message}
              options={site.cities.map((item) => ({
                value: item,
                label: item,
              }))}
              {...register("city")}
            />
          </FieldShake>
          {needsShowroom ? (
            <FieldShake shake={Boolean(errors.showroomId)}>
              <Select
                label="Preferred showroom"
                placeholder="Select a showroom"
                error={errors.showroomId?.message}
                options={cityShowrooms.map((room) => ({
                  value: room.id,
                  label: room.name,
                }))}
                {...register("showroomId")}
              />
            </FieldShake>
          ) : (
            <p className="self-end rounded-md bg-ink px-4 py-2.5 text-sm leading-relaxed text-mist-dim">
              {city
                ? "We’ll contact you to arrange a drive."
                : "Choose a city to see showrooms."}
            </p>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldShake shake={Boolean(errors.preferredDate)}>
            <Input
              label="Preferred date"
              type="date"
              error={errors.preferredDate?.message}
              {...register("preferredDate")}
            />
          </FieldShake>
          <FieldShake shake={Boolean(errors.preferredTime)}>
            <Input
              label="Preferred time"
              type="time"
              error={errors.preferredTime?.message}
              {...register("preferredTime")}
            />
          </FieldShake>
        </div>
        <FieldShake shake={Boolean(errors.message)}>
          <Textarea
            label="Message (optional)"
            error={errors.message?.message}
            {...register("message")}
          />
        </FieldShake>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-mist">
          <input
            type="checkbox"
            className="h-5 w-5 cursor-pointer rounded accent-[color:var(--mist)]"
            {...register("preferWhatsApp")}
          />
          Prefer WhatsApp
        </label>

        {status === "error" ? (
          <p className="text-sm text-red-500" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="gold"
          size="lg"
          className="w-full sm:w-auto"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Sending…" : "Book a Test Drive"}
        </Button>
      </form>
    </Reveal>
  );
}
