import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/server/admin";
import { getCurrentUser } from "@/lib/server/session";

const bodySchema = z.object({
  slug: z.string().min(1).max(80),
  name: z.string().min(1).max(80),
  email: z.email().max(200),
  note: z.string().max(500).optional(),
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
    return NextResponse.json({ error: { code: "invalid_body", message: "Provide a name, a valid email and a club." } }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: { code: "supabase_not_configured", message: "Supabase is not configured on the server." } },
      { status: 503 },
    );
  }

  const user = await getCurrentUser().catch(() => null);

  const { data, error } = await admin.rpc("club_apply", {
    p_slug: parsed.data.slug,
    p_email: parsed.data.email.trim().toLowerCase(),
    p_name: parsed.data.name.trim(),
    p_note: parsed.data.note?.trim() || null,
    p_user_id: user?.id ?? null,
  });

  if (error) {
    const code = error.message.includes("sold_out")
      ? "sold_out"
      : error.message.includes("not_open")
        ? "not_open"
        : error.message.includes("club_not_found")
          ? "club_not_found"
          : "apply_failed";
    const status = code === "sold_out" ? 409 : code === "not_open" ? 409 : code === "club_not_found" ? 404 : 500;
    return NextResponse.json({ error: { code, message: "Could not save the application." } }, { status });
  }

  const result = (data ?? {}) as { id?: string; seats_left?: number };
  return NextResponse.json({ ok: true, id: result.id, seats_left: result.seats_left ?? null }, { status: 201 });
}
