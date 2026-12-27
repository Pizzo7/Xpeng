"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { models, site, whatsappLink } from "@/lib/data";

const topics = [
  "A model or price",
  "Request a quote",
  "Test drive",
  "Service or warranty",
  "Charging",
  "Something else",
];

/** /contact?intent=… picks the topic. */
const intents: Record<string, string> = {
  quote: "Request a quote",
  service: "Service or warranty",
  charging: "Charging",
};

const field =
  "mt-1.5 block h-12 w-full rounded-[3px] border border-black/20 bg-white px-3.5 text-base text-mist outline-none transition-colors placeholder:text-mist/45 focus:border-mist focus:ring-1 focus:ring-mist sm:text-sm";
const labelClass = "block text-[13px] font-semibold text-mist";

/**
 * Writes the visitor's message for them, then opens it in WhatsApp or in their
 * email app. Nothing is stored or sent by this website.
 */
export function MessageForm() {
  const params = useSearchParams();
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(
    intents[params.get("intent") ?? ""] ?? "A model or price",
  );
  const [model, setModel] = useState(
    models.models.some((item) => item.id === params.get("model"))
      ? (params.get("model") ?? "")
      : "",
  );
  const [message, setMessage] = useState("");

  const chosen = models.models.find((item) => item.id === model);
  const text = [
    `Hello ${site.siteName}, my name is ${name.trim()}.`,
    `Topic: ${topic}`,
    chosen ? `Model: ${chosen.fullName}` : null,
    "",
    message.trim(),
  ]
    .filter((line) => line !== null)
    .join("\n");

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (button?.value === "email") {
      const subject = chosen ? `${topic}: ${chosen.fullName}` : topic;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      return;
    }
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={send} className="rounded-[2px] bg-ink-soft p-5 sm:p-8">
      <h2 className="font-display text-2xl text-mist sm:text-[34px] sm:leading-tight">Send a message</h2>
      <p className="mt-2 text-sm leading-relaxed text-mist/65">
        Fill this in, then choose WhatsApp or email. Your message opens ready to send.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className={`${labelClass} sm:col-span-2`}>
          Your name
          <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
        </label>
        <label className={labelClass}>
          What is it about?
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
            {topics.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          Model (optional)
          <select value={model} onChange={(e) => setModel(e.target.value)} className={field}>
            <option value="">Not sure yet</option>
            {models.models.map((item) => (
              <option key={item.id} value={item.id}>{item.fullName}</option>
            ))}
          </select>
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          Message
          <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={`${field} h-auto resize-y py-3 leading-relaxed`} />
        </label>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button type="submit" value="whatsapp" className="h-12 rounded-[3px] bg-mist px-6 text-sm font-semibold text-white transition-colors hover:bg-accent">
          Send on WhatsApp
        </button>
        <button type="submit" value="email" className="h-12 rounded-[3px] border border-mist px-6 text-sm font-semibold text-mist transition-colors hover:bg-mist hover:text-white">
          Send by email
        </button>
      </div>
    </form>
  );
}
