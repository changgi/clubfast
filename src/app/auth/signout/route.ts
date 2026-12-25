import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/server/session";

export async function POST(request: Request) {
  const supabase = await getSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut().catch(() => null);
  }
  return NextResponse.redirect(new URL("/", request.url), { status: 303 });
}
