import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { copyFor, parseLang } from "@/lib/i18n";

export const metadata: Metadata = { title: "로그인" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLang(sp.lang);
  const c = copyFor(lang);

  return (
    <>
      <SiteHeader lang={lang} />
      <main id="main" className="wrap py-16">
        <div className="mx-auto max-w-md">
          <h1 className="display text-[36px] leading-tight">{c.login.title}</h1>
          <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">{c.login.lead}</p>
          <div className="card mt-8 p-5 sm:p-6">
            <LoginForm lang={lang} errorCode={sp.error} />
          </div>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
