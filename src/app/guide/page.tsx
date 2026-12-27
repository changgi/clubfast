import type { Metadata } from "next";
import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { Cover } from "@/components/cover";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GUIDE_CHECKLIST, GUIDE_POSTS, GUIDE_TEMPLATES } from "@/lib/guide-content";
import { copyFor, parseLang, pick, withLang } from "@/lib/i18n";

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://clubfast.vercel.app").replace(/\/$/, "");

type Props = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const lang = parseLang((await searchParams).lang);
  const c = copyFor(lang);
  const title = lang === "ko" ? "모임장 가이드" : "Host guide";
  return {
    title,
    description: c.guide.lead,
    alternates: { canonical: "/guide" },
    openGraph: {
      type: "article",
      siteName: "clubfast",
      title: `${title} · clubfast`,
      description: c.guide.lead,
      url: `${APP_URL}/guide`,
      locale: lang === "en" ? "en_US" : "ko_KR",
      images: [{ url: `${APP_URL}/og.png`, width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function GuidePage({ searchParams }: Props) {
  const sp = await searchParams;
  const lang = parseLang(sp.lang);
  const c = copyFor(lang);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: pick({ ko: "모임장 가이드", en: "Host guide" }, lang),
          description: c.guide.lead,
          url: `${APP_URL}/guide`,
          inLanguage: lang === "en" ? "en" : "ko",
          isPartOf: { "@type": "WebSite", name: "clubfast", url: APP_URL },
        }}
      />
      <SiteHeader lang={lang} />
      <main id="main" className="wrap pb-16">
        <header className="max-w-3xl pt-12">
          <p className="eyebrow">{c.guide.eyebrow}</p>
          <h1 className="display mt-2 text-[38px] leading-[1.15] sm:text-[50px]">{c.guide.title}</h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink-soft">{c.guide.lead}</p>
          <nav aria-label={c.guide.title} className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            <a href="#templates" className="btn-quiet">
              {c.guide.templatesTitle}
            </a>
            <a href="#posts" className="btn-quiet">
              {c.guide.postsTitle}
            </a>
            <a href="#checklist" className="btn-quiet">
              {c.guide.checklistTitle}
            </a>
          </nav>
        </header>

        {/* 01 — templates */}
        <section id="templates" className="mt-16 scroll-mt-24 border-t border-line pt-10">
          <p className="eyebrow">{c.guide.templatesEyebrow}</p>
          <h2 className="display mt-2 text-[30px] leading-[1.2] sm:text-[38px]">{c.guide.templatesTitle}</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-ink-soft">{c.guide.templatesLead}</p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {GUIDE_TEMPLATES.map((tpl) => (
              <article key={tpl.id} id={tpl.id} className="card scroll-mt-24 overflow-hidden">
                <Cover
                  tone={tpl.tone}
                  index={lang === "ko" ? `${tpl.sessions.length}회차` : `${tpl.sessions.length} sessions`}
                  top={pick(tpl.label, lang)}
                  ratio="aspect-[16/6]"
                />
                <div className="p-5 sm:p-6">
                  <h3 className="font-serif text-[24px] leading-[1.35] text-ink">{pick(tpl.title, lang)}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">{pick(tpl.summary, lang)}</p>

                  <p className="mt-5 text-[13px] leading-[1.6] text-ink-mute">
                    <span className="font-medium text-ink-soft">{c.guide.bestForLabel}</span> · {pick(tpl.bestFor, lang)}
                  </p>

                  <h4 className="mt-6 border-t border-line pt-5 font-serif text-[18px] leading-tight text-ink">{c.guide.sessionsLabel}</h4>
                  <ol className="mt-3 flex flex-col">
                    {tpl.sessions.map((session, i) => (
                      <li key={session.week.ko} className="grid grid-cols-[96px_1fr] gap-3 border-t border-line py-4 first:border-t-0">
                        <p className="num break-keep pt-0.5 text-[12px] leading-[1.5] text-ink-mute">
                          {String(i + 1).padStart(2, "0")} · {pick(session.week, lang)}
                        </p>
                        <div>
                          <p className="text-[15px] font-medium leading-[1.5] text-ink">{pick(session.title, lang)}</p>
                          <p className="mt-1 text-[14px] leading-[1.65] text-ink-soft">{pick(session.detail, lang)}</p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <h4 className="mt-4 border-t border-line pt-5 font-serif text-[18px] leading-tight text-ink">{c.guide.materialsLabel}</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {tpl.materials.map((item) => (
                      <li key={item.ko} className="chip">
                        {pick(item, lang)}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 02 — example posts */}
        <section id="posts" className="mt-20 scroll-mt-24 border-t border-line pt-10">
          <p className="eyebrow">{c.guide.postsEyebrow}</p>
          <h2 className="display mt-2 text-[30px] leading-[1.2] sm:text-[38px]">{c.guide.postsTitle}</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-ink-soft">{c.guide.postsLead}</p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {GUIDE_POSTS.map((post) => {
              const title = pick(post.title, lang);
              const body = pick(post.body, lang);
              return (
                <article key={post.id} id={post.id} className="card flex scroll-mt-24 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="badge badge-wash">{pick(post.stage, lang)}</span>
                    <CopyButton text={`${title}\n\n${body}`} label={c.guide.copyLabel} copiedLabel={c.guide.copiedLabel} />
                  </div>
                  <h3 className="mt-4 font-serif text-[22px] leading-[1.4] text-ink">{title}</h3>
                  <pre className="mt-4 whitespace-pre-line rounded-[10px] border border-line bg-paper px-4 py-4 font-sans text-[14px] leading-[1.75] text-ink-soft">
                    {body}
                  </pre>
                  <p className="mt-4 text-[13px] leading-[1.6] text-ink-mute">{pick(post.tip, lang)}</p>
                  <p className="mt-1 text-[12px] leading-[1.6] text-ink-mute">{c.guide.postCopyNote}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 03 — checklist */}
        <section id="checklist" className="mt-20 scroll-mt-24 border-t border-line pt-10">
          <p className="eyebrow">{c.guide.checklistEyebrow}</p>
          <h2 className="display mt-2 text-[30px] leading-[1.2] sm:text-[38px]">{c.guide.checklistTitle}</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-ink-soft">{c.guide.checklistLead}</p>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {GUIDE_CHECKLIST.map((group) => (
              <div key={group.id} className="border-t border-line-strong pt-5">
                <h3 className="font-serif text-[22px] leading-tight text-ink">{pick(group.title, lang)}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li key={item.ko} className="flex gap-3 text-[14px] leading-[1.65] text-ink-soft">
                      <span aria-hidden="true" className="num pt-0.5 text-[13px] text-ink-faint">
                        —
                      </span>
                      <span>{pick(item, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20">
          <div className="rounded-[18px] bg-pine px-6 py-10 text-paper-50 sm:px-10 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:px-14">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[28px] leading-[1.2] sm:text-[36px]">{c.guide.ctaTitle}</h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-paper-200">{c.guide.ctaBody}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-0">
              <Link href={withLang("/host", lang)} className="btn-paper">
                {c.guide.ctaHost}
              </Link>
              <Link href={withLang("/#preorder", lang)} className="btn-quiet text-paper-50 hover:text-paper-50">
                {c.guide.ctaClubs}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
