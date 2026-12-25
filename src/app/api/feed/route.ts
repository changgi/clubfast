import { NextResponse } from "next/server";
import { getRecentFeed } from "@/lib/server/public";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const raw = Number(url.searchParams.get("limit") ?? "8");
  const limit = Number.isFinite(raw) ? Math.min(20, Math.max(1, Math.round(raw))) : 8;
  const items = await getRecentFeed(limit);
  return NextResponse.json({ items }, { headers: { "Cache-Control": "no-store" } });
}
