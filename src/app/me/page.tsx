import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatDate, formatKRW } from "@/lib/format";
import { copyFor, parseLang, pick, withLang } from "@/lib/i18n";
import { getClubs, getEvents } from "@/lib/server/public";
import { getCurrentUser, getSupabaseServerClient } from "@/lib/server/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "내 신청" };

type ApplicationRow = {
  id: string;
  club_slug: string;
  status: "pending" | "confirmed" | "cancelled";
  amount_krw: number;
  created_at: string;
};

type PreorderRow = { id: string; club_slug: string; created_at: string };
type EventOrderRow = { id: string; event_slug: string; status: "pending" | "confirmed" | "cancelled"; amount_krw: number; created_at: string };

export default async function MePage({ searchParams }: { searchParams: Promise<{ lang?: string; checkout?: string }> }) {
  const sp = await searchParams;
  const lang = parseLang(sp.lang);
  const c = copyFor(lang);

  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?next=/me${lang === "en" ? "&lang=en" : ""}`);
  }

  const supabase = await getSupabaseServerClient();
  const email = user.email ?? "";

  const [appsRes, preordersRes, ordersRes, clubs, events] = await Promise.all([
    supabase
      ? supabase
          .from("club_applications")
          .select("id, club_slug, status, amount_krw, created_at")
          .ilike("email", email)
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] as ApplicationRow[] }),
    supabase
      ? supabase.from("club_preorders").select("id, club_slug, created_at").ilike("email", email).order("created_at", { ascending: false })
      : Promise.resolve({ data: [] as PreorderRow[] }),
    supabase
      ? supabase
          .from("club_event_orders")
          .select("id, event_slug, status, amount_krw, created_at")
          .ilike("email", email)
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] as EventOrderRow[] }),
    getClubs(),
    getEvents(),
  ]);

  const applications = (appsRes.data ?? []) as ApplicationRow[];
  const preorders = (preordersRes.data ?? []) as PreorderRow[];
  const orders = (ordersRes.data ?? []) as EventOrderRow[];
  const clubTitle = new Map(clubs.map((club) => [club.slug, club.title]));
  const eventTitle = new Map(events.map((event) => [event.slug, event.title]));

  const statusLabel = (status: ApplicationRow["status"]) =>
    status === "confirmed" ? c.me.statusConfirmed : status === "cancelled" ? c.me.statusCancelled : c.me.statusPending;

  return (
    <>
      <SiteHeader lang={lang} />
      <main id="main" className="wrap pb-16">
        <header className="flex flex-wrap items-end justify-between gap-4 pt-12">
          <div>
            <p className="eyebrow">me</p>
            <h1 className="display mt-2 text-[38px] leading-[1.15] sm:text-[46px]">{c.me.title}</h1>
            <p className="mt-3 text-[14px] text-ink-soft">
              <span className="font-medium text-ink">{email}</span>
              {lang === "ko" ? c.me.signedInAs : " · " + c.me.signedInAs}
            </p>
          </div>
          <form action="/auth/signout" method="post">{/* nextsast:ignore ULTRA-GOV-004 — 정적 signout 경로(단어 경계 없는 sign 정규식 오탐) */}
            <button type="submit" className="btn-ghost">
              {c.me.logout}
            </button>
          </form>
        </header>

        {sp.checkout === "success" ? (
          <p role="status" className="mt-8 max-w-2xl rounded-[8px] bg-pine-wash px-4 py-3.5 text-[14px] leading-[1.6] text-pine-deep">
            {c.me.checkoutSuccess}
          </p>
        ) : null}

        <section className="mt-12 border-t border-line pt-8">
          <h2 className="display text-[26px] leading-tight">{c.me.applicationsTitle}</h2>
          {applications.length === 0 ? (
            <p className="mt-4 text-[14px] text-ink-mute">{c.me.empty}</p>
          ) : (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {applications.map((app) => (
                <li key={app.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <Link
                      href={withLang(`/clubs/${app.club_slug}`, lang)}
                      className="text-[16px] font-medium text-ink hover:text-pine"
                    >
                      {pick(clubTitle.get(app.club_slug) ?? { ko: app.club_slug, en: app.club_slug }, lang)}
                    </Link>
                    <p className="mt-1 text-[13px] text-ink-mute">
                      {c.me.appliedAt} {formatDate(app.created_at, lang)} · {formatKRW(app.amount_krw)}
                    </p>
                  </div>
                  <span className={`badge ${app.status === "confirmed" ? "badge-pine" : "badge-line"}`}>{statusLabel(app.status)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-12 border-t border-line pt-8">
          <h2 className="display text-[26px] leading-tight">{c.me.ticketsTitle}</h2>
          {orders.length === 0 ? (
            <p className="mt-4 text-[14px] text-ink-mute">{c.me.empty}</p>
          ) : (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {orders.map((order) => (
                <li key={order.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <Link href={withLang(`/events#${order.event_slug}`, lang)} className="text-[16px] font-medium text-ink hover:text-pine">
                      {pick(eventTitle.get(order.event_slug) ?? { ko: order.event_slug, en: order.event_slug }, lang)}
                    </Link>
                    <p className="mt-1 text-[13px] text-ink-mute">
                      {c.me.appliedAt} {formatDate(order.created_at, lang)} · {formatKRW(order.amount_krw)}
                    </p>
                  </div>
                  <span className={`badge ${order.status === "confirmed" ? "badge-pine" : "badge-line"}`}>{statusLabel(order.status)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-12 border-t border-line pt-8">
          <h2 className="display text-[26px] leading-tight">{c.me.preordersTitle}</h2>
          {preorders.length === 0 ? (
            <p className="mt-4 text-[14px] text-ink-mute">{c.me.empty}</p>
          ) : (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {preorders.map((row) => (
                <li key={row.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <Link
                    href={withLang(`/clubs/${row.club_slug}`, lang)}
                    className="text-[16px] font-medium text-ink hover:text-pine"
                  >
                    {pick(clubTitle.get(row.club_slug) ?? { ko: row.club_slug, en: row.club_slug }, lang)}
                  </Link>
                  <span className="text-[13px] text-ink-mute">{formatDate(row.created_at, lang)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="mt-12">
          <Link href={withLang("/#preorder", lang)} className="btn-ghost">
            {c.me.browse}
          </Link>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
