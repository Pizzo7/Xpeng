import { NextResponse } from "next/server";
import { z } from "zod";
import { site } from "@/lib/data";
import { sendTestDriveEmail } from "@/lib/test-drive-email";

const showroomCities = new Set(site.showrooms.map((room) => room.city));

const payloadSchema = z
  .object({
    name: z.string().min(2).max(100),
    phone: z.string().min(7).max(40),
    email: z.string().email().max(200).optional(),
    model: z.string().min(1).max(100),
    city: z.string().min(1).max(100),
    showroomId: z.string().max(100).optional(),
    preferredDate: z.string().min(1).max(40),
    preferredTime: z.string().min(1).max(40),
    preferWhatsApp: z.boolean().optional(),
    message: z.string().max(3000).optional(),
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

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[test-drive]", error);
    const invalid = error instanceof z.ZodError || error instanceof SyntaxError;
    return NextResponse.json({ ok: false }, { status: invalid ? 400 : 502 });
  }
}
