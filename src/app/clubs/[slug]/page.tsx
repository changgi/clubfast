import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplyForm } from "@/components/apply-form";
import { Cover } from "@/components/cover";
import { JsonLd } from "@/components/json-ld";
import { PreorderForm } from "@/components/preorder-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  badgeForClub,
  badgeLabel,
  canApply,
  formatKRW,
  formatStartsOn,
  isConfirmed,
  seatsLeft,
} from "@/lib/format";
import { copyFor, parseLang, pick, withLang } from "@/lib/i18n";
import { getClub } from "@/lib/server/public";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string; checkout?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lang = parseLang((await searchParams).lang);
  const club = await getClub(slug);
  if (!club) return { title: "clubfast" };
  const title = pick(club.title, lang);
  const description = pick(club.summary, lang);
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "https://clubfast.vercel.app").replace(/\/$/, "");
  return {
    title,
    description,
    alternates: { canonical: `/clubs/${club.slug}` },
    openGraph: {
      type: "website",
      siteName: "clubfast",
      title,
      description,
      url: `${appUrl}/clubs/${club.slug}`,
      locale: lang === "en" ? "en_US" : "ko_KR",
      images: [{ url: `${appUrl}/og.png`, width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function ClubPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const lang = parseLang(sp.lang);
  const c = copyFor(lang);
  const club = await getClub(slug);
  if (!club) notFound();

  const badge = badgeForClub(club);
  const confirmed = isConfirmed(club);
  const applyOpen = canApply(club);
  const left = seatsLeft(club);
  const progress = Math.min(100, Math.round((club.preorder_count / Math.max(1, club.preorder_target)) * 100));
  const seatPct = Math.min(100, Math.round((club.seats_taken / Math.max(1, club.capacity_max)) * 100));

  const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://clubfast.vercel.app").replace(/\/$/, "");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: pick(club.title, lang),
          description: pick(club.summary, lang),
          inLanguage: lang === "en" ? "en" : "ko",
          url: `${APP_URL}/clubs/${club.slug}`,
          provider: { "@type": "Organization", name: "clubfast", url: APP_URL },
          offers: { "@type": "Offer", price: club.price_krw, priceCurrency: "KRW", availability: seatsLeft(club) > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut" },
          hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "P3M" },
        }}
      />
      <SiteHeader lang={lang} />
      <main id="main">
        <div className="wrap pt-8">
          <Link href={withLang("/#preorder", lang)} className="btn-quiet">
            ← {c.club.back}
          </Link>
        </div>

        <article className="wrap grid gap-10 pb-16 pt-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`badge ${badge.urgent ? "badge-urgent" : confirmed ? "badge-pine" : "badge-wash"}`}>
                {badgeLabel(badge, lang)}
              </span>
              <span className="badge badge-line">{club.season_label}</span>
              <span className="badge badge-line">{pick(club.host_role, lang)}</span>
            </div>

            <h1 className="display mt-5 text-[36px] leading-[1.18] sm:text-[48px]">{pick(club.title, lang)}</h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-ink-soft sm:text-[17px]">{pick(club.summary, lang)}</p>

            <p className="mt-5 text-[14px] text-ink-mute">
              {c.club.hostLabel} <span className="font-medium text-ink">{club.host_name}</span> · {pick(club.host_role, lang)}
            </p>

            <div className="mt-8 overflow-hidden rounded-[14px] border border-line">
              <Cover tone={club.tone} index={club.season_label} top={pick(club.host_role, lang)} bottom={club.host_name} ratio="aspect-[16/6]" />
            </div>

            <section className="mt-12">
              <p className="prose-kr max-w-3xl text-[15px] leading-[1.8] text-ink-soft sm:text-base">{pick(club.description, lang)}</p>
              <p className="mt-4 max-w-3xl text-[14px] leading-[1.75] text-ink-mute">{pick(club.host_bio, lang)}</p>
            </section>

            <section className="mt-12 border-t border-line pt-8">
              <h2 className="display text-[26px] leading-tight sm:text-[30px]">{c.club.outcomesTitle}</h2>
              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {club.outcomes.map((item) => (
                  <li key={item.ko} className="flex gap-3 border-t border-line pt-4 text-[15px] leading-[1.65] text-ink-soft">
                    <span aria-hidden="true" className="num text-[13px] text-ink-faint">
                      01
                    </span>
                    <span className="text-ink">{pick(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12 border-t border-line pt-8">
              <h2 className="display text-[26px] leading-tight sm:text-[30px]">{c.club.curriculumTitle}</h2>
              <ol className="mt-6 flex flex-col">
                {club.curriculum.map((item, i) => (
                  <li key={item.week} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[88px_1fr] sm:gap-6">
                    <p className="num pt-1 text-[13px] text-ink-mute">
                      {String(i + 1).padStart(2, "0")} · {item.week}
                    </p>
                    <div>
                      <h3 className="font-serif text-[21px] leading-[1.4] text-ink">{pick(item.title, lang)}</h3>
                      <p className="mt-2 text-[15px] leading-[1.7] text-ink-soft">{pick(item.detail, lang)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-12 grid gap-10 border-t border-line pt-8 md:grid-cols-2">
              <div>
                <h2 className="display text-[24px] leading-tight">{c.club.audienceTitle}</h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {club.audience.map((item) => (
                    <li key={item.ko} className="text-[15px] leading-[1.65] text-ink-soft">
                      {pick(item, lang)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="display text-[24px] leading-tight">{c.club.rolesTitle}</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {club.member_roles.map((item) => (
                    <li key={item.ko} className="chip">
                      {pick(item, lang)}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="mt-12 border-t border-line pt-8">
              <h2 className="display text-[26px] leading-tight sm:text-[30px]">{c.club.welcomeTitle}</h2>
              <p className="mt-4 max-w-3xl text-[15px] leading-[1.75] text-ink-soft">{c.club.welcomeBody}</p>
            </section>

            <section className="mt-12 border-t border-line pt-8">
              <h2 className="display text-[26px] leading-tight sm:text-[30px]">{c.club.qaTitle}</h2>
              <div className="mt-6 divide-y divide-line border-y border-line">
                {club.qa.map((item) => (
                  <details key={item.q.ko} className="py-5">
                    <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-6 text-[16px] font-medium leading-[1.5] text-ink">
                      <span>{pick(item.q, lang)}</span>
                      <span aria-hidden="true" className="font-mono text-[18px] leading-none text-ink-mute">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[15px] leading-[1.75] text-ink-soft">{pick(item.a, lang)}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div id="apply" className="card scroll-mt-24 p-5 sm:p-6 lg:sticky lg:top-24">
              {sp.checkout === "success" ? (
                <p role="status" className="mb-4 rounded-[8px] bg-pine-wash px-3.5 py-3 text-[13px] leading-[1.6] text-pine-deep">
                  {c.me.checkoutSuccess}
                </p>
              ) : null}

              <dl className="flex flex-col gap-4">
                <div>
                  <dt className="text-[12px] text-ink-mute">{c.club.scheduleLabel}</dt>
                  <dd className="mt-1 text-[14px] leading-[1.6] text-ink">{pick(club.schedule, lang)}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-ink-mute">{c.club.locationLabel}</dt>
                  <dd className="mt-1 text-[14px] leading-[1.6] text-ink">{pick(club.location, lang)}</dd>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-[12px] text-ink-mute">{c.club.capacityLabel}</dt>
                    <dd className="mt-1 text-[14px] text-ink">{c.club.capacityValue(club.capacity_min, club.capacity_max, left)}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-ink-mute">{c.club.priceLabel}</dt>
                    <dd className="mt-1 font-serif text-[20px] leading-none text-ink">{formatKRW(club.price_krw)}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-line pt-6">
                {applyOpen ? (
                  <>
                    <div className="flex items-baseline justify-between gap-3 text-[13px] text-ink-soft">
                      <span>{c.card.seatsMeter(club.seats_taken, club.capacity_max)}</span>
                      <span className="num text-ink-mute">{seatPct}%</span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-paper-300" aria-hidden="true">
                      <div className="h-1.5 rounded-full bg-pine" style={{ width: `${seatPct}%` }} />
                    </div>

                    {club.phase === "preorder" && confirmed ? (
                      <p className="mt-4 text-[13px] leading-[1.6] text-pine-deep">{c.club.sidebarConfirmed}</p>
                    ) : null}

                    <div className="mt-4">
                      {left > 0 ? (
                        <>
                          <p className="mb-3 font-serif text-[22px] leading-none text-ink">{c.club.sidebarSeatsLeft(left)}</p>
                          <ApplyForm slug={club.slug} lang={lang} priceLabel={formatKRW(club.price_krw)} />
                        </>
                      ) : (
                        <>
                          <p className="mb-3 text-[14px] leading-[1.6] text-ink-soft">{c.club.sidebarFull}</p>
                          <PreorderForm
                            slug={club.slug}
                            lang={lang}
                            initialCount={club.preorder_count}
                            target={club.preorder_target}
                          />
                        </>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="font-serif text-[21px] leading-tight text-ink">{c.club.sidebarPreorderTitle}</h2>
                    <p className="mt-2 text-[13px] leading-[1.6] text-ink-soft">{c.club.sidebarPreorderBody}</p>

                    <div className="mt-4 flex items-baseline justify-between gap-3 text-[13px] text-ink-soft">
                      <span>{c.club.sidebarWaiting(club.preorder_count, club.preorder_target)}</span>
                      <span className="num text-ink-mute">{progress}%</span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-paper-300" aria-hidden="true">
                      <div className="h-1.5 rounded-full bg-pine" style={{ width: `${progress}%` }} />
                    </div>

                    <div className="mt-4">
                      <PreorderForm
                        slug={club.slug}
                        lang={lang}
                        initialCount={club.preorder_count}
                        target={club.preorder_target}
                      />
                    </div>
                  </>
                )}
              </div>

              {club.starts_on ? (
                <p className="mt-5 text-[12px] text-ink-mute">{c.club.startsOn(formatStartsOn(club.starts_on, lang))}</p>
              ) : null}
            </div>
          </aside>
        </article>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
