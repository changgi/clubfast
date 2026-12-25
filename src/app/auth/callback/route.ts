import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/server/session";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function signInFailure(request: Request, origin: string, reason: string, code?: string): NextResponse {
  console.warn(
    "[auth/callback] sign-in failure:",
    JSON.stringify({ reason, code: code ?? null, ip: clientIp(request), at: new Date().toISOString() }),
  );
  return NextResponse.redirect(new URL(`/login?error=${reason}`, origin));
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  const rawNext = url.searchParams.get("next") ?? "/me";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/me";

  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.redirect(new URL("/login?error=supabase_not_configured", url.origin));
  }

  try {
    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) return signInFailure(request, url.origin, "exchange_failed", error.code ?? error.message);
    } else if (tokenHash && type) {
      const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: type as EmailOtpType });
      if (error) return signInFailure(request, url.origin, "otp_failed", error.code ?? error.message);
    } else {
      return signInFailure(request, url.origin, "missing_code");
    }
  } catch (error) {
    return signInFailure(request, url.origin, "callback_failed", error instanceof Error ? error.message : undefined);
  }

  return NextResponse.redirect(new URL(next, url.origin));
}
