import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/server/admin";

const bodySchema = z.object({
  slug: z.string().min(1).max(80),
  email: z.email().max(200),
  name: z.string().max(80).optional(),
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
    return NextResponse.json({ error: { code: "invalid_body", message: "Provide a club slug and a valid email." } }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: { code: "supabase_not_configured", message: "Supabase is not configured on the server." } },
      { status: 503 },
    );
  }

  const { data, error } = await admin.rpc("club_preorder", {
    p_slug: parsed.data.slug,
    p_email: parsed.data.email.trim().toLowerCase(),
    p_name: parsed.data.name?.trim() || null,
  });

  if (error) {
    const notFound = error.message.includes("club_not_found");
    return NextResponse.json(
      { error: { code: notFound ? "club_not_found" : "preorder_failed", message: notFound ? "Unknown club." : "Could not save the notice." } },
      { status: notFound ? 404 : 500 },
    );
  }

  const result = (data ?? {}) as { count?: number; target?: number; confirmed?: boolean };
  return NextResponse.json({
    ok: true,
    count: result.count ?? 0,
    target: result.target ?? 20,
    confirmed: Boolean(result.confirmed),
  });
}
