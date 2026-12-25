import type { Metadata } from "next";
import { EventTicketForm } from "@/components/event-ticket-form";
import { Cover } from "@/components/cover";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { badgeForEvent, badgeLabel, formatEventDate, formatKRW } from "@/lib/format";
import { copyFor, parseLang, pick } from "@/lib/i18n";
import { getEvents } from "@/lib/server/public";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "원데이 이벤트 & 멤버 소모임" };
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; checkout?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLang(sp.lang);
  const c = copyFor(lang);
  const events = await getEvents();
  const oneday = events.filter((event) => event.kind === "oneday");
  const member = events.filter((event) => event.kind === "member");

  return (
    <>
      <SiteHeader lang={lang} />
      <main id="main" className="wrap pb-16">
        <header className="max-w-3xl pt-12">
          <p className="eyebrow">events</p>
          <h1 className="display mt-2 text-[38px] leading-[1.15] sm:text-[50px]">{c.events.title}</h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink-soft">{c.events.lead}</p>
        </header>

        {sp.checkout === "success" ? (
          <p role="status" className="mt-8 max-w-2xl rounded-[8px] bg-pine-wash px-4 py-3.5 text-[14px] leading-[1.6] text-pine-deep">
            {c.me.checkoutSuccess}
          </p>
        ) : null}

        <section className="mt-14">
          <h2 className="display text-[28px] leading-tight sm:text-[34px]">{c.events.onedayTitle}</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {oneday.map((event) => {
              const badge = badgeForEvent(event);
              const left = Math.max(0, event.capacity - event.seats_taken);
              return (
                <article key={event.slug} id={event.slug} className="card scroll-mt-24 overflow-hidden">
                  <Cover tone={event.tone} index={formatEventDate(event.starts_at, lang)} top={c.events.price} ratio="aspect-[16/6]" />
                  <div className="grid gap-8 p-5 sm:p-6 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {badge ? (
                          <span className={`badge ${badge.urgent ? "badge-urgent" : "badge-line"}`}>{badgeLabel(badge, lang)}</span>
                        ) : null}
                        <span className="badge badge-line num">
                          {left > 0 ? c.events.seatsLeft(left) : c.events.seatsOf(event.seats_taken, event.capacity)}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-[24px] leading-[1.35] text-ink">{pick(event.title, lang)}</h3>
                      <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">{pick(event.summary, lang)}</p>
                      <dl className="mt-5 flex flex-col gap-2 border-t border-line pt-4 text-[13px]">
                        <div className="flex gap-3">
                          <dt className="w-16 shrink-0 text-ink-mute">{c.club.scheduleLabel}</dt>
                          <dd className="text-ink-soft">{formatEventDate(event.starts_at, lang)}</dd>
                        </div>
                        <div className="flex gap-3">
                          <dt className="w-16 shrink-0 text-ink-mute">{c.club.locationLabel}</dt>
                          <dd className="text-ink-soft">{pick(event.location, lang)}</dd>
                        </div>
                        <div className="flex gap-3">
                          <dt className="w-16 shrink-0 text-ink-mute">{c.events.host}</dt>
                          <dd className="text-ink-soft">{event.host_name}</dd>
                        </div>
                      </dl>
                      <p className="mt-5 font-serif text-[26px] leading-none text-ink">{formatKRW(event.price_krw)}</p>
                    </div>
                    <div className="rounded-[12px] border border-line bg-paper p-4 sm:p-5">
                      <h4 className="font-serif text-[19px] leading-tight text-ink">{c.events.ticketTitle}</h4>
                      <div className="mt-4">
                        <EventTicketForm slug={event.slug} lang={lang} priceLabel={formatKRW(event.price_krw)} />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-12">
          <h2 className="display text-[28px] leading-tight sm:text-[34px]">{c.events.memberTitle}</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-ink-soft">{c.events.memberNote}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {member.map((event) => (
              <li key={event.slug} className="card p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-wash">{c.events.free}</span>
                  <span className="num text-[12px] text-ink-mute">{formatEventDate(event.starts_at, lang)}</span>
                </div>
                <h3 className="mt-3 font-serif text-[20px] leading-[1.4] text-ink">{pick(event.title, lang)}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-ink-soft">{pick(event.summary, lang)}</p>
                <p className="mt-4 text-[13px] text-ink-mute">
                  {pick(event.location, lang)} · {c.events.seatsOf(event.seats_taken, event.capacity)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
