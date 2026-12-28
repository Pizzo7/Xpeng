import { testDriveContent } from "@/lib/content";
import { models, site, whatsappLink } from "@/lib/data";
import { longDate } from "@/lib/test-drive";

export interface TestDriveRequest {
  name: string;
  phone: string;
  email?: string;
  model: string;
  city: string;
  showroomId?: string;
  preferredDate: string;
  preferredTime: string;
  preferWhatsApp?: boolean;
  message?: string;
}

interface Email {
  from: string;
  to: string;
  reply_to?: string;
  subject: string;
  text: string;
  html?: string;
}

/**
 * Customers only get an email when TEST_DRIVE_FROM is set. That needs a domain
 * verified on Resend: its test address can only write to the account's owner.
 */
export const confirmsByEmail = Boolean(process.env.RESEND_API_KEY && process.env.TEST_DRIVE_FROM);

async function send(email: Email): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(email),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  }
}

function booking(data: TestDriveRequest) {
  const room = site.showrooms.find((item) => item.id === data.showroomId);
  return {
    model: models.models.find((item) => item.id === data.model)?.fullName ?? data.model,
    room,
    date: longDate(data.preferredDate),
  };
}

/**
 * Emails a test-drive request to the inbox in TEST_DRIVE_EMAIL, through Resend.
 * Throws when it could not be sent, so the visitor is never told it arrived when it did not.
 * The settings are explained in .env.example.
 */
export async function sendTestDriveEmail(data: TestDriveRequest): Promise<void> {
  const to = process.env.TEST_DRIVE_EMAIL;
  if (!process.env.RESEND_API_KEY || !to) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY or TEST_DRIVE_EMAIL is not set");
    }
    console.log("[test-drive] not emailed, no settings in .env.local", data);
    return;
  }

  const { model, room, date } = booking(data);
  const lines = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Model", model],
    ["City", data.city],
    ["Showroom", room?.name],
    ["Date", date],
    ["Time", data.preferredTime],
    ["Prefers WhatsApp", data.preferWhatsApp ? "Yes" : "No"],
    ["Message", data.message],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);

  await send({
    from: process.env.TEST_DRIVE_FROM || `${site.siteName} <onboarding@resend.dev>`,
    to,
    // Pressing Reply answers the customer.
    ...(data.email ? { reply_to: data.email } : {}),
    subject: `Test drive: ${model}, ${data.name.replace(/\s+/g, " ")}`,
    text: `New test drive request from the ${site.siteName} website.\n\n${lines.join("\n")}\n`,
  });
}

const escape = (value: string) =>
  value.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char] ?? char);

/** Letters only: anyone can type a name here, and it must not carry a link to someone's inbox. */
const firstName = (name: string) =>
  (name.trim().split(/\s+/)[0] ?? "").replace(/[^\p{L}\p{M}'’-]/gu, "").slice(0, 30);

/**
 * The automatic reply to the customer. True when it was sent. A failure is only
 * logged: the team already has the request by then.
 */
export async function sendCustomerConfirmation(data: TestDriveRequest): Promise<boolean> {
  if (!confirmsByEmail || !data.email) return false;

  const { confirmation: words } = testDriveContent;
  const { model, room, date } = booking(data);
  const name = firstName(data.name);
  const hello = name ? `Hello ${name},` : "Hello,";
  const rows: [string, string][] = [
    ["Model", model],
    ["Place", room ? `${room.name}, ${room.address}` : data.city],
    ["Date", date],
    ["Time", data.preferredTime],
  ];
  const whatsapp = whatsappLink(`Hello ${site.siteName}, this is about my test drive request: ${model}, ${date}.`);

  const text = [
    hello,
    words.body,
    rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
    words.next,
    [
      `Call: ${site.phone}`,
      `WhatsApp: ${whatsapp}`,
      ...(room ? [`Directions: ${room.mapUrl}`] : []),
    ].join("\n"),
    `${site.siteName}\n${site.distributor}`,
    words.ignore,
  ].join("\n\n");

  const button = (href: string, label: string, dark: boolean) =>
    `<a href="${escape(href)}" style="display:inline-block;margin:0 8px 10px 0;padding:12px 22px;border:1px solid #0e0e0c;border-radius:4px;font-size:14px;font-weight:600;text-decoration:none;${dark ? "background:#0e0e0c;color:#ffffff" : "background:#ffffff;color:#0e0e0c"}">${escape(label)}</a>`;
  const paragraph = (value: string) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6">${escape(value)}</p>`;

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escape(words.subject)}</title></head>
<body style="margin:0;background:#f4f4f1;font-family:Figtree,Arial,Helvetica,sans-serif;color:#0e0e0c">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:6px;overflow:hidden">
<tr><td style="background:#0e0e0c;padding:22px 28px;color:#ffffff;font-size:18px;font-weight:700">${escape(site.siteName)}</td></tr>
<tr><td style="padding:28px">
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.25">${escape(words.title)}</h1>
${paragraph(hello)}${paragraph(words.body)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 20px;border-top:1px solid #e3e3de">
${rows.map(([label, value]) => `<tr><td style="padding:11px 12px 11px 0;border-bottom:1px solid #e3e3de;font-size:14px;color:#5f5f59;vertical-align:top">${escape(label)}</td><td align="right" style="padding:11px 0;border-bottom:1px solid #e3e3de;font-size:14px;font-weight:600">${escape(value)}</td></tr>`).join("\n")}
</table>
${paragraph(words.next)}
<div style="margin:0 0 6px">${button(whatsapp, "Message us on WhatsApp", true)}${room ? button(room.mapUrl, "Get directions", false) : ""}</div>
<p style="margin:0;font-size:14px;line-height:1.6;color:#5f5f59">Or call <a href="tel:${site.phone.replace(/[^\d+]/g, "")}" style="color:#0e0e0c;font-weight:600">${escape(site.phone)}</a>.</p>
</td></tr>
<tr><td style="padding:18px 28px;border-top:1px solid #e3e3de;font-size:12px;line-height:1.6;color:#5f5f59">${escape(site.distributor)}<br>${escape(words.ignore)}</td></tr>
</table></td></tr></table></body></html>`;

  try {
    await send({
      from: process.env.TEST_DRIVE_FROM as string,
      to: data.email,
      // Customers who press Reply reach the official address.
      reply_to: site.email,
      subject: words.subject,
      text,
      html,
    });
    return true;
  } catch (error) {
    console.error("[test-drive] the customer's confirmation was not sent", error);
    return false;
  }
}
