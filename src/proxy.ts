import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { loginPath, parseLang } from "@/lib/i18n";
import {
  applySecurityHeaders,
  blockedResponse,
  checkRateLimit,
  clientIp,
  inspectRequest,
  logBlocked,
} from "@/lib/security/defense";

/**
 * Next.js 16 proxy — Firewall Map+ v5.0.0 공통 방어 계층(악성 스캐너 경로 · 프로브 · 스캐너 UA 차단) +
 * Supabase 세션 쿠키 갱신 및 /me 보호(익명 방문자는 /login 으로).
 */
export async function proxy(request: NextRequest) {
  const verdict = inspectRequest(request.nextUrl.href, request.headers.get("user-agent"));
  if (verdict.blocked) {
    const rl = checkRateLimit(clientIp(request.headers));
    logBlocked(request.method, request.nextUrl.pathname, verdict.rule, rl.limited);
    return blockedResponse(verdict, rl);
  }

  // 방어 계층은 모든 경로에 적용하지만, 세션 보호는 기존대로 /me 아래에서만 한다.
  if (!request.nextUrl.pathname.startsWith("/me")) {
    return applySecurityHeaders(NextResponse.next());
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return applySecurityHeaders(NextResponse.next());
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookieOptions: { secure: process.env.NODE_ENV === "production" },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value); // nextsast:ignore ULTRA-SESS-001 — 요청 쪽 쿠키 미러(응답 쿠키는 바로 아래 response.cookies.set 에서 secure·sameSite·httpOnly·path 를 붙임)
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, {
            ...options,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            httpOnly: false,
            path: "/",
          });
        }
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    // 언어 보존: /me?lang=en → /login?next=%2Fme%3Flang%3Den&lang=en (한국어는 /login?next=%2Fme)
    const lang = parseLang(request.nextUrl.searchParams.get("lang") ?? undefined);
    const loginUrl = new URL(loginPath(lang), request.nextUrl.origin);
    return applySecurityHeaders(NextResponse.redirect(loginUrl));
  }

  return applySecurityHeaders(response);
}

export const config = {
  // 정적 빌드 자산만 빼고 모든 경로를 방어 계층으로 통과시킨다(/.env · /wp-login.php 같은 스캐너 경로 포함).
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
