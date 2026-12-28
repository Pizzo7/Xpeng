import { models, site } from "@/lib/data";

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

/**
 * Emails a test-drive request to the inbox in TEST_DRIVE_EMAIL, through Resend.
 * Throws when it could not be sent, so the visitor is never told it arrived when it did not.
 * The settings are explained in .env.example.
 */
export async function sendTestDriveEmail(data: TestDriveRequest): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.TEST_DRIVE_EMAIL;
  if (!key || !to) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY or TEST_DRIVE_EMAIL is not set");
    }
    console.log("[test-drive] not emailed, no settings in .env.local", data);
    return;
  }

  const model = models.models.find((item) => item.id === data.model)?.fullName ?? data.model;
  const showroom = site.showrooms.find((room) => room.id === data.showroomId)?.name;
  const lines = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Model", model],
    ["City", data.city],
    ["Showroom", showroom],
    ["Date", data.preferredDate],
    ["Time", data.preferredTime],
    ["Prefers WhatsApp", data.preferWhatsApp ? "Yes" : "No"],
    ["Message", data.message],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.TEST_DRIVE_FROM || `${site.siteName} <onboarding@resend.dev>`,
      to,
      // Pressing Reply answers the customer.
      ...(data.email ? { reply_to: data.email } : {}),
      subject: `Test drive: ${model}, ${data.name.replace(/\s+/g, " ")}`,
      text: `New test drive request from the ${site.siteName} website.\n\n${lines.join("\n")}\n`,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  }
}
