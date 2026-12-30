import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { loginPath, parseLang } from "@/lib/i18n";
import { resetDefenseState } from "@/lib/security/defense";

const { getUser } = vi.hoisted(() => ({ getUser: vi.fn() }));

vi.mock("@supabase/ssr", () => ({
  createServerClient: () => ({ auth: { getUser: () => getUser() } }),
}));

import { proxy } from "@/proxy";

const BROWSER_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1";

describe("로그인 가드 언어 보존 (/me → /login)", () => {
  beforeEach(() => {
    resetDefenseState();
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "anon-test-key");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    getUser.mockReset();
  });

  it("loginPath 는 영문 방문의 lang=en 을 로그인 페이지와 next 에 함께 보존한다", () => {
    const path = loginPath("en");
    expect(path).toBe("/login?next=%2Fme%3Flang%3Den&lang=en");
    const params = new URL(`https://clubfast.vercel.app${path}`).searchParams;
    expect(params.get("next")).toBe("/me?lang=en");
    expect(params.get("lang")).toBe("en");
    expect(parseLang(params.get("lang") ?? undefined)).toBe("en");
  });

  it("loginPath 는 한국어 방문에 기존 /login?next=%2Fme 를 그대로 돌려준다", () => {
    expect(loginPath("ko")).toBe("/login?next=%2Fme");
  });

  it("비로그인 /me?lang=en 은 proxy 리다이렉트에서 lang=en 을 잃지 않는다", async () => {
    getUser.mockResolvedValue({ data: { user: null } });
    const res = await proxy(new NextRequest("https://clubfast.vercel.app/me?lang=en", { headers: { "user-agent": BROWSER_UA } }));
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("https://clubfast.vercel.app/login?next=%2Fme%3Flang%3Den&lang=en");
    expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
  });

  it("비로그인 /me 는 한국어 로그인으로 보내고, 로그인한 /me 는 통과시킨다", async () => {
    getUser.mockResolvedValue({ data: { user: null } });
    const gate = await proxy(new NextRequest("https://clubfast.vercel.app/me", { headers: { "user-agent": BROWSER_UA } }));
    expect(gate.status).toBe(307);
    expect(gate.headers.get("location")).toBe("https://clubfast.vercel.app/login?next=%2Fme");

    getUser.mockResolvedValue({ data: { user: { id: "user-1", email: "member@example.com" } } });
    const ok = await proxy(new NextRequest("https://clubfast.vercel.app/me?lang=en", { headers: { "user-agent": BROWSER_UA } }));
    expect(ok.status).toBe(200);
  });
});
