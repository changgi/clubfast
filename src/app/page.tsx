import Link from "next/link";
import { ClubCard } from "@/components/club-card";
import { Cover } from "@/components/cover";
import { JsonLd } from "@/components/json-ld";
import { LiveFeed } from "@/components/live-feed";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  badgeForEvent,
  badgeLabel,
  formatEventDate,
  formatKRW,
  formatStartsOn,
  isConfirmed,
} from "@/lib/format";
import { copyFor, parseLang, pick, withLang } from "@/lib/i18n";
import { getClubs, getEvents, getRecentFeed } from "@/lib/server/public";

export const dynamic = "force-dynamic";

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://clubfast.vercel.app").replace(/\/$/, "");

export default async function HomePage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const sp = await searchParams;
  const lang = parseLang(sp.lang);
  const c = copyFor(lang);

  const [clubs, events, feed] = await Promise.all([getClubs(), getEvents(), getRecentFeed(8)]);

  const preorderClubs = clubs.filter((club) => club.phase === "preorder");
  const seasonClubs = clubs.filter((club) => club.phase === "open");
  const onedayEvents = events.filter((event) => event.kind === "oneday");
  const memberEvents = events.filter((event) => event.kind === "member");
  const nextStart = seasonClubs
    .map((club) => club.starts_on)
    .filter((value): value is string => Boolean(value))
    .sort()[0];

  const facts = [
    { label: c.home.factClubs, value: String(clubs.length) },
    { label: c.home.factSeats, value: "7–15" },
    { label: c.home.factFormat, value: c.home.factFormatValue },
    { label: c.home.factNext, value: nextStart ? formatStartsOn(nextStart, lang) : "—" },
  ];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "clubfast",
            url: APP_URL,
            inLanguage: lang === "en" ? "en" : "ko",
            description: c.meta.description,
          },
          { "@context": "https://schema.org", "@type": "Organization", name: "clubfast", url: APP_URL },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: clubs.map((club, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: pick(club.title, lang),
              url: `${APP_URL}/clubs/${club.slug}`,
            })),
          },
        ]}
      />
      <SiteHeader lang={lang} />
      <main id="main">
        {/* Hero */}
        <section className="border-b border-line">
          <div className="wrap grid gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
            <div className="lg:col-span-7">
              <p className="eyebrow">{c.home.eyebrow}</p>
              <h1 className="display mt-4 text-[46px] leading-[1.06] sm:text-[62px] lg:text-[78px]">
                {c.home.heroTitleA}
                <br />
                {c.home.heroTitleB}
              </h1>
              <p className="mt-6 max-w-xl text-[16px] leading-[1.75] text-ink-soft sm:text-[17px]">{c.home.heroLead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={withLang("/#preorder", lang)} className="btn-primary">
                  {c.home.heroCta1}
                </Link>
                <Link href={withLang("/host", lang)} className="btn-ghost">
                  {c.home.heroCta2}
                </Link>
              </div>

              <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[12px] text-ink-mute">{fact.label}</dt>
                    <dd className="mt-1.5 num text-[17px] font-medium text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-serif text-[21px] leading-tight text-ink">{c.home.demandTitle}</h2>
                  <span className="badge badge-line num">{preorderClubs.length}</span>
                </div>
                <p className="mt-2 text-[13px] leading-[1.6] text-ink-mute">{c.home.demandLead}</p>

                <ul className="mt-6 flex flex-col gap-6">
                  {preorderClubs.map((club) => {
                    const confirmed = isConfirmed(club);
                    const pct = Math.min(100, Math.round((club.preorder_count / Math.max(1, club.preorder_target)) * 100));
                    return (
                      <li key={club.slug}>
                        <div className="flex items-baseline justify-between gap-3">
                          <Link
                            href={withLang(`/clubs/${club.slug}`, lang)}
                            className="text-[14px] font-medium leading-[1.5] text-ink hover:text-pine"
                          >
                            {pick(club.title, lang)}
                          </Link>
                          <span className="num shrink-0 text-[13px] text-ink-soft">
                            {club.preorder_count}/{club.preorder_target}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 rounded-full bg-paper-300" aria-hidden="true">
                          <div className="h-1.5 rounded-full bg-pine" style={{ width: `${pct}%` }} />
                        </div>
                        <p className="mt-1.5 text-[12px] text-ink-mute">
                          {confirmed
                            ? c.home.demandConfirmed
                            : lang === "ko"
                              ? `${club.preorder_count}명이 기다려요 · ${c.home.demandTarget}`
                              : `${club.preorder_count} ${c.home.demandWaiting} · ${c.home.demandTarget}`}
                        </p>
                      </li>
                    );
                  })}
                </ul>

                <Link href={withLang("/#preorder", lang)} className="btn-quiet mt-5">
                  {c.home.preorderTitle}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Preorder — 20 people */}
        <section id="preorder" className="scroll-mt-24">
          <div className="wrap py-16 lg:py-20">
            <p className="eyebrow">01 — pre-order</p>
            <h2 className="display mt-2 max-w-3xl text-[32px] leading-[1.2] sm:text-[42px]">{c.home.preorderTitle}</h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-ink-soft sm:text-base">{c.home.preorderLead}</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {preorderClubs.map((club, i) => (
                <ClubCard key={club.slug} club={club} lang={lang} index={String(i + 1).padStart(2, "0")} variant="preorder" />
              ))}
            </div>
          </div>
        </section>

        {/* Season clubs */}
        <section id="clubs" className="scroll-mt-24 border-t border-line">
          <div className="wrap py-16 lg:py-20">
            <p className="eyebrow">02 — season clubs</p>
            <h2 className="display mt-2 max-w-3xl text-[32px] leading-[1.2] sm:text-[42px]">{c.home.seasonTitle}</h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-ink-soft sm:text-base">{c.home.seasonLead}</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {seasonClubs.map((club, i) => (
                <ClubCard key={club.slug} club={club} lang={lang} index={String(i + 1).padStart(2, "0")} variant="season" />
              ))}
            </div>
          </div>
        </section>

        {/* One-day events */}
        <section id="events" className="scroll-mt-24 border-t border-line">
          <div className="wrap py-16 lg:py-20">
            <p className="eyebrow">03 — one-day</p>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="display mt-2 text-[32px] leading-[1.2] sm:text-[42px]">{c.home.eventsTitle}</h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-ink-soft sm:text-base">{c.home.eventsLead}</p>
              </div>
              <Link href={withLang("/events", lang)} className="btn-quiet">
                {c.home.eventsAll}
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {onedayEvents.map((event) => {
                const badge = badgeForEvent(event);
                const left = Math.max(0, event.capacity - event.seats_taken);
                return (
                  <article key={event.slug} className="card flex flex-col overflow-hidden">
                    <Cover tone={event.tone} index={formatEventDate(event.starts_at, lang)} top={c.events.price} ratio="aspect-[16/7]" />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        {badge ? (
                          <span className={`badge ${badge.urgent ? "badge-urgent" : "badge-line"}`}>{badgeLabel(badge, lang)}</span>
                        ) : null}
                        <span className="badge badge-line num">
                          {left > 0 ? c.events.seatsLeft(left) : c.events.seatsOf(event.seats_taken, event.capacity)}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-[19px] leading-[1.4] text-ink">{pick(event.title, lang)}</h3>
                      <p className="mt-2 text-[13px] leading-[1.6] text-ink-mute">{pick(event.location, lang)}</p>
                      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                        <p className="font-serif text-[20px] leading-none text-ink">{formatKRW(event.price_krw)}</p>
                        <Link href={withLang(`/events#${event.slug}`, lang)} className="btn-ghost">
                          {c.card.ticketCta}
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Member meetups + live feed */}
        <section id="member" className="scroll-mt-24 border-t border-line bg-paper-50">
          <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-5">
              <p className="eyebrow">04 — member meetups</p>
              <h2 className="display mt-2 text-[32px] leading-[1.2] sm:text-[38px]">{c.home.memberTitle}</h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">{c.home.memberLead}</p>

              <ul className="mt-8 flex flex-col gap-3">
                {memberEvents.map((event) => (
                  <li key={event.slug} className="rounded-[12px] border border-line bg-paper px-4 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="badge badge-wash">{c.home.memberBadge}</span>
                      <span className="num text-[12px] text-ink-mute">{formatEventDate(event.starts_at, lang)}</span>
                    </div>
                    <p className="mt-2 font-serif text-[18px] leading-[1.4] text-ink">{pick(event.title, lang)}</p>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-ink-soft">{pick(event.summary, lang)}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div id="feed" className="scroll-mt-24 lg:col-span-7">
              <p className="eyebrow">05 — {c.home.feedAuto}</p>
              <h2 className="display mt-2 text-[32px] leading-[1.2] sm:text-[38px]">{c.home.feedTitle}</h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">{c.home.feedLead}</p>
              <div className="mt-6 card px-5 py-2 sm:px-6">
                <LiveFeed lang={lang} initial={feed} />
              </div>
            </div>
          </div>
        </section>

        {/* Host CTA */}
        <section id="host" className="scroll-mt-24">
          <div className="wrap py-16 lg:py-20">
            <div className="rounded-[18px] bg-pine px-6 py-12 text-paper-50 sm:px-10 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:px-14">
              <div className="max-w-2xl">
                <p className="font-mono text-[12px] text-paper-300">06 — host</p>
                <h2 className="mt-3 font-serif text-[30px] leading-[1.2] sm:text-[40px]">{c.home.hostTitle}</h2>
                <ul className="mt-6 flex flex-col gap-2.5 text-[15px] leading-[1.65] text-paper-200">
                  {c.home.hostPoints.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="text-sand-deep">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <Link href={withLang("/guide", lang)} className="btn-quiet mt-5 text-paper-50 decoration-paper-300 hover:text-paper-50 hover:decoration-paper-50">
                  {c.home.hostGuide}
                </Link>
              </div>
              <Link href={withLang("/host", lang)} className="btn-paper mt-8 shrink-0 lg:mt-0">
                {c.home.hostCta}
              </Link>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="border-t border-line">
          <div className="wrap py-16 lg:py-20">
            <p className="eyebrow">07 — process</p>
            <h2 className="display mt-2 text-[32px] leading-[1.2] sm:text-[38px]">{c.home.stepsTitle}</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {c.home.steps.map((step) => (
                <li key={step.n} className="border-t border-line-strong pt-5">
                  <p className="num text-[13px] text-ink-mute">{step.n}</p>
                  <h3 className="mt-2 font-serif text-[21px] leading-tight text-ink">{step.t}</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-ink-soft">{step.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 border-t border-line">
          <div className="wrap grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-4">
              <p className="eyebrow">08 — faq</p>
              <h2 className="display mt-2 text-[32px] leading-[1.2] sm:text-[38px]">{c.home.faqTitle}</h2>
            </div>
            <div className="lg:col-span-8">
              <div className="divide-y divide-line border-y border-line">
                {c.home.faq.map((item) => (
                  <details key={item.q} className="group py-5">
                    <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-6 text-[16px] font-medium leading-[1.5] text-ink">
                      <span>{item.q}</span>
                      <span aria-hidden="true" className="font-mono text-[18px] leading-none text-ink-mute">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 max-w-3xl text-[15px] leading-[1.75] text-ink-soft">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
