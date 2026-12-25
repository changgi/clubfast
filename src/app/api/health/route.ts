import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "clubfast",
    version: "0.1.0",
    supabase: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    admin: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    polar: Boolean(process.env.POLAR_ACCESS_TOKEN && process.env.POLAR_PRODUCT_ID_SEASON && process.env.POLAR_PRODUCT_ID_ONEDAY),
    webhook: Boolean(process.env.POLAR_WEBHOOK_SECRET),
    at: new Date().toISOString(),
  });
}
