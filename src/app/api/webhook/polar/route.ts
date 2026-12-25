import { NextResponse } from "next/server";
import { verifyPolarWebhook } from "@/lib/server/polar";
import { getSupabaseAdmin } from "@/lib/server/admin";

type PolarEvent = {
  id?: string;
  type?: string;
  data?: {
    id?: string;
    metadata?: Record<string, unknown> | null;
    customer?: { email?: string | null } | null;
  };
};

function asString(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

/**
 * POST /api/webhook/polar — Polar.sh webhook receiver.
 * - Standard-Webhooks HMAC-SHA256 signature (5-minute replay window).
 * - Idempotent on webhook-id via club_polar_events (PK).
 * - order.paid confirms the matching season application or one-day ticket.
 */
export async function POST(request: Request) {
  const secret = process.env.POLAR_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: { code: "webhook_not_configured", message: "Set POLAR_WEBHOOK_SECRET to verify Polar webhooks." } },
      { status: 503 },
    );
  }

  const rawBody = await request.text();
  const webhookId = request.headers.get("webhook-id");

  const valid = verifyPolarWebhook(
    rawBody,
    {
      id: webhookId,
      timestamp: request.headers.get("webhook-timestamp"),
      signature: request.headers.get("webhook-signature"),
    },
    secret,
  );

  if (!valid) {
    return NextResponse.json({ error: { code: "invalid_signature", message: "Webhook signature verification failed." } }, { status: 401 });
  }

  let event: PolarEvent;
  try {
    event = JSON.parse(rawBody) as PolarEvent;
  } catch {
    return NextResponse.json({ error: { code: "invalid_payload", message: "Body is not JSON." } }, { status: 400 });
  }

  const eventId = webhookId ?? event.id ?? null;
  if (!eventId) {
    return NextResponse.json({ error: { code: "missing_event_id", message: "Missing webhook-id header." } }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: { code: "supabase_not_configured", message: "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY." } },
      { status: 503 },
    );
  }

  const type = event.type ?? "unknown";
  const metadata = (event.data?.metadata ?? {}) as Record<string, unknown>;
  const kind = asString(metadata.kind);
  const applicationId = asString(metadata.application_id);
  const orderId = asString(metadata.order_id);

  // Claim the event id first — a second delivery hits the primary key and exits.
  const claim = await admin.from("club_polar_events").insert({
    event_id: eventId,
    type,
    club_slug: asString(metadata.club_slug),
    event_slug: asString(metadata.event_slug),
    payload: { id: event.id ?? null, type, customer_email: event.data?.customer?.email ?? null, metadata },
  });

  if (claim.error) {
    if (claim.error.code === "23505") {
      return NextResponse.json({ received: true, duplicate: true });
    }
    return NextResponse.json({ error: { code: "claim_failed", message: "Could not record the event." } }, { status: 500 });
  }

  if (type !== "order.paid") {
    return NextResponse.json({ received: true, handled: false, type });
  }

  if (kind === "season" && applicationId) {
    const { data, error } = await admin
      .from("club_applications")
      .update({ status: "confirmed", confirmed_at: new Date().toISOString() })
      .eq("id", applicationId)
      .in("status", ["pending"])
      .select("id");
    if (error) {
      return NextResponse.json({ error: { code: "confirm_failed", message: "Could not confirm the application." } }, { status: 500 });
    }
    return NextResponse.json({ received: true, handled: (data?.length ?? 0) > 0, kind });
  }

  if (kind === "oneday" && orderId) {
    const { data, error } = await admin
      .from("club_event_orders")
      .update({ status: "confirmed", confirmed_at: new Date().toISOString() })
      .eq("id", orderId)
      .in("status", ["pending"])
      .select("id");
    if (error) {
      return NextResponse.json({ error: { code: "confirm_failed", message: "Could not confirm the ticket." } }, { status: 500 });
    }
    return NextResponse.json({ received: true, handled: (data?.length ?? 0) > 0, kind });
  }

  return NextResponse.json({ received: true, handled: false, kind });
}
