import { NextResponse } from "next/server";
import { z } from "zod";
import { site } from "@/lib/data";

const showroomCities = new Set(site.showrooms.map((room) => room.city));

const payloadSchema = z
  .object({
    name: z.string().min(2),
    phone: z.string().min(7),
    email: z.string().email(),
    model: z.string().min(1),
    city: z.string().min(1),
    showroomId: z.string().optional(),
    preferredDate: z.string().min(1),
    preferredTime: z.string().min(1),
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

export async function POST(request: Request) {
  try {
    const json: unknown = await request.json();
    const data = payloadSchema.parse(json);

    // TODO: Connect email (Resend/SendGrid) or CRM webhook before production.
    // For now we only log submissions server-side.
    console.log("[test-drive]", JSON.stringify(data));

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[test-drive] validation or parse error", error);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
