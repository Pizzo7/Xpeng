import { NextResponse } from "next/server";
import { z } from "zod";
import { models, site } from "@/lib/data";
import { times } from "@/lib/test-drive";
import { sendCustomerConfirmation, sendTestDriveEmail } from "@/lib/test-drive-email";

const showroomCities = new Set(site.showrooms.map((room) => room.city));

const payloadSchema = z
  .object({
    name: z.string().min(2).max(100),
    phone: z.string().min(7).max(40),
    email: z.string().email().max(200).optional(),
    model: z.string().refine((id) => models.models.some((item) => item.id === id)),
    city: z.string().refine((city) => site.cities.includes(city)),
    showroomId: z.string().max(100).optional(),
    preferredDate: z.string().date(),
    preferredTime: z.enum(times),
    preferWhatsApp: z.boolean().optional(),
    message: z.string().max(3000).optional(),
    /** Hidden from people. Only bots fill it in. */
    fax: z.string().max(500).optional(),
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

export async function POST(request: Request) {
  try {
    const json: unknown = await request.json();
    const data = payloadSchema.parse(json);

    await sendTestDriveEmail(data);
    // Bots must not be able to send our email to strangers.
    const confirmed = data.fax ? false : await sendCustomerConfirmation(data);

    return NextResponse.json({ ok: true, confirmed });
  } catch (error) {
    console.error("[test-drive]", error);
    const invalid = error instanceof z.ZodError || error instanceof SyntaxError;
    return NextResponse.json({ ok: false }, { status: invalid ? 400 : 502 });
  }
}
