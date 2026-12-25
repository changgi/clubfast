import Link from "next/link";
import { Cover } from "@/components/cover";
import { PreorderForm } from "@/components/preorder-form";
import {
  badgeForClub,
  badgeLabel,
  canApply,
  formatKRW,
  formatStartsOn,
  isConfirmed,
  seatsLeft,
} from "@/lib/format";
import { copyFor, pick, withLang } from "@/lib/i18n";
import type { Club, Lang } from "@/lib/types";

export function ClubCard({
  club,
  lang,
  index,
  variant,
}: {
  club: Club;
  lang: Lang;
  index: string;
  variant: "preorder" | "season";
}) {
  const c = copyFor(lang);
  const badge = badgeForClub(club);
  const confirmed = isConfirmed(club);
  const applyOpen = canApply(club);
  const left = seatsLeft(club);
  const progress = Math.min(100, Math.round((club.preorder_count / Math.max(1, club.preorder_target)) * 100));
  const seatPct = Math.min(100, Math.round((club.seats_taken / Math.max(1, club.capacity_max)) * 100));
  const href = withLang(`/clubs/${club.slug}`, lang);
  const title = pick(club.title, lang);

  return (
    <article className="card flex flex-col overflow-hidden">
      <Link href={href} aria-label={title} className="block">
        <Cover tone={club.tone} index={index} top={pick(club.host_role, lang)} bottom={club.season_label} />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`badge ${badge.urgent ? "badge-urgent" : confirmed ? "badge-pine" : "badge-wash"}`}>
            {badgeLabel(badge, lang)}
          </span>
          <span className="badge badge-line">{club.season_label}</span>
        </div>

        <h3 className="mt-3 font-serif text-[21px] leading-[1.35] tracking-[-0.01em] text-ink">
          <Link href={href} className="hover:text-pine">
            {title}
          </Link>
        </h3>
        <p className="mt-2 text-[14px] leading-[1.65] text-ink-soft">{pick(club.summary, lang)}</p>
        <p className="mt-3 text-[13px] text-ink-mute">
          {c.card.hostPrefix} {club.host_name} · {pick(club.host_role, lang)}
        </p>

        <div className="mt-auto pt-6">
          {variant === "preorder" ? (
            <>
              <div className="flex items-baseline justify-between gap-3 text-[13px] text-ink-soft">
                <span>{c.card.waiting(club.preorder_count, club.preorder_target)}</span>
                <span className="num text-ink-mute">{progress}%</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-paper-300" aria-hidden="true">
                <div className="h-1.5 rounded-full bg-pine" style={{ width: `${progress}%` }} />
              </div>

              {applyOpen && confirmed ? (
                <p className="mt-4 text-[13px] leading-[1.6] text-pine-deep">{c.card.confirmedOpen}</p>
              ) : null}

              <div className="mt-4">
                {applyOpen && confirmed ? (
                  <Link href={`${href}#apply`} className="btn-primary w-full">
                    {c.card.viewClub}
                  </Link>
                ) : (
                  <PreorderForm slug={club.slug} lang={lang} initialCount={club.preorder_count} target={club.preorder_target} />
                )}
              </div>
            </>
          ) : (
            <>
              <div className="flex items-baseline justify-between gap-3 text-[13px] text-ink-soft">
                <span>{c.card.seatsMeter(club.seats_taken, club.capacity_max)}</span>
                <span className="num text-ink-mute">{seatPct}%</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-paper-300" aria-hidden="true">
                <div className="h-1.5 rounded-full bg-pine" style={{ width: `${seatPct}%` }} />
              </div>

              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-serif text-[22px] leading-none text-ink">{formatKRW(club.price_krw)}</p>
                  <p className="mt-1.5 text-[12px] text-ink-mute">{c.card.priceUnit}</p>
                </div>
                <p className="text-right text-[12px] leading-[1.5] text-ink-mute">
                  {formatStartsOn(club.starts_on, lang)}
                  <br />
                  {left > 0 ? c.club.sidebarSeatsLeft(left) : c.club.sidebarFull}
                </p>
              </div>

              <Link href={href} className="btn-ghost mt-4 w-full">
                {c.card.viewClub}
              </Link>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
