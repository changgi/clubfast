import { NextResponse } from "next/server";
import { z } from "zod";
import { createPolarCheckout } from "@/lib/server/polar";
import { getSupabaseAdmin } from "@/lib/server/admin";

const bodySchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("season"), applicationId: z.uuid() }),
  z.object({ kind: z.literal("oneday"), orderId: z.uuid() }),
]);

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: { code: "invalid_json", message: "Request body must be valid JSON." } }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "invalid_body", message: "Provide { kind: 'season', applicationId } or { kind: 'oneday', orderId }." } }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json({ error: { code: "supabase_not_configured", message: "Supabase is not configured on the server." } }, { status: 503 });
  }

  const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin).replace(/\/$/, "");

  if (parsed.data.kind === "season") {
    const { data: application, error } = await admin
      .from("club_applications")
      .select("id, club_slug, email, status")
      .eq("id", parsed.data.applicationId)
      .maybeSingle();

    if (error || !application) {
      return NextResponse.json({ error: { code: "application_not_found", message: "Application not found." } }, { status: 404 });
    }
    if (application.status !== "pending") {
      return NextResponse.json({ error: { code: "already_handled", message: "This application is already confirmed or cancelled." } }, { status: 409 });
    }

    const result = await createPolarCheckout({
      kind: "season",
      successUrl: `${appUrl}/clubs/${application.club_slug}?checkout=success`,
      customerEmail: application.email,
      metadata: { kind: "season", application_id: application.id, club_slug: application.club_slug },
    });

    if (!result.ok) {
      return NextResponse.json({ error: { code: result.code, message: result.message } }, { status: result.status });
    }
    return NextResponse.json({ url: result.url, kind: "season" });
  }

  const { data: order, error } = await admin
    .from("club_event_orders")
    .select("id, event_slug, email, status")
    .eq("id", parsed.data.orderId)
    .maybeSingle();

  if (error || !order) {
    return NextResponse.json({ error: { code: "order_not_found", message: "Order not found." } }, { status: 404 });
  }
  if (order.status !== "pending") {
    return NextResponse.json({ error: { code: "already_handled", message: "This order is already confirmed or cancelled." } }, { status: 409 });
  }

  const result = await createPolarCheckout({
    kind: "oneday",
    successUrl: `${appUrl}/events?checkout=success`,
    customerEmail: order.email,
    metadata: { kind: "oneday", order_id: order.id, event_slug: order.event_slug },
  });

  if (!result.ok) {
    return NextResponse.json({ error: { code: result.code, message: result.message } }, { status: result.status });
  }
  return NextResponse.json({ url: result.url, kind: "oneday" });
}
