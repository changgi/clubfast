import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/server/admin";

const bodySchema = z.object({
  name: z.string().min(1).max(80),
  email: z.email().max(200),
  topic: z.string().min(2).max(160),
  bio: z.string().min(2).max(2000),
  link: z.union([z.url().max(300), z.literal(""), z.null()]).optional(),
});

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: { code: "invalid_json", message: "Request body must be valid JSON." } }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "invalid_body", message: "Provide your name, email, topic and a short introduction." } }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: { code: "supabase_not_configured", message: "Supabase is not configured on the server." } },
      { status: 503 },
    );
  }

  const { error } = await admin.from("club_hosts").insert({
    name: parsed.data.name.trim(),
    email: parsed.data.email.trim().toLowerCase(),
    topic: parsed.data.topic.trim(),
    bio: parsed.data.bio.trim(),
    link: parsed.data.link ? parsed.data.link.trim() : null,
  });

  if (error) {
    return NextResponse.json({ error: { code: "host_failed", message: "Could not save the application." } }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
