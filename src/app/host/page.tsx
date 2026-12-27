import type { Metadata } from "next";
import Link from "next/link";
import { HostForm } from "@/components/host-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { copyFor, parseLang, withLang } from "@/lib/i18n";

export const metadata: Metadata = { title: "모임장 모집" };

export default async function HostPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const sp = await searchParams;
  const lang = parseLang(sp.lang);
  const c = copyFor(lang);

  return (
    <>
      <SiteHeader lang={lang} />
      <main id="main" className="wrap pb-16">
        <header className="max-w-3xl pt-12">
          <p className="eyebrow">host</p>
          <h1 className="display mt-2 text-[38px] leading-[1.15] sm:text-[50px]">{c.host.title}</h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink-soft">{c.host.lead}</p>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-[26px] leading-tight">{c.host.flowTitle}</h2>
            <ol className="mt-6 flex flex-col">
              {c.host.flow.map((step) => (
                <li key={step.n} className="grid grid-cols-[52px_1fr] gap-4 border-t border-line py-5">
                  <p className="num pt-1 text-[13px] text-ink-mute">{step.n}</p>
                  <div>
                    <h3 className="font-serif text-[20px] leading-tight text-ink">{step.t}</h3>
                    <p className="mt-1.5 text-[14px] leading-[1.65] text-ink-soft">{step.d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Link href={withLang("/guide", lang)} className="btn-quiet mt-4">
              {c.home.hostGuide}
            </Link>

            <div className="mt-8 rounded-[14px] bg-pine-wash p-5 sm:p-6">
              <h3 className="font-serif text-[20px] leading-tight text-pine-deep">{c.host.whatYouGet}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {c.host.whatYouGetItems.map((item) => (
                  <li key={item} className="flex gap-3 text-[14px] leading-[1.6] text-pine-deep">
                    <span aria-hidden="true" className="text-pine-soft">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="card p-5 sm:p-8">
              <h2 className="display text-[26px] leading-tight">{c.host.formTitle}</h2>
              <div className="mt-6">
                <HostForm lang={lang} />
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
