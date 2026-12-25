import type { Club, ClubEvent, Lang } from "@/lib/types";

export function formatKRW(value: number): string {
  const digits = Math.max(0, Math.round(value)).toString();
  return `₩${digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

/** Public display name: 김민서 → 김*서, 민서 → 민*, 김 → 김 */
export function maskName(name: string): string {
  const trimmed = name.trim();
  const chars = Array.from(trimmed);
  if (chars.length <= 1) return trimmed;
  if (chars.length === 2) return `${chars[0]}*`;
  return `${chars[0]}${"*".repeat(chars.length - 2)}${chars[chars.length - 1]}`;
}

export function isConfirmed(club: Pick<Club, "preorder_target" | "preorder_count" | "preorder_confirmed_at">): boolean {
  return club.preorder_confirmed_at !== null || club.preorder_count >= club.preorder_target;
}

export function seatsLeft(club: Pick<Club, "capacity_max" | "seats_taken">): number {
  return Math.max(0, club.capacity_max - club.seats_taken);
}

export function canApply(club: Pick<Club, "phase" | "preorder_target" | "preorder_count" | "preorder_confirmed_at">): boolean {
  return club.phase === "open" || isConfirmed(club);
}

export type BadgeKey = "one_left" | "closing" | "open" | "sold_out" | "waiting" | "confirmed";

const BADGE_LABEL: Record<BadgeKey, { ko: string; en: string }> = {
  one_left: { ko: "1자리 남음", en: "1 seat left" },
  closing: { ko: "마감 임박", en: "Closing soon" },
  open: { ko: "신청 가능", en: "Open" },
  sold_out: { ko: "정원 마감", en: "Full" },
  waiting: { ko: "오픈 유력", en: "Likely to open" },
  confirmed: { ko: "오픈 확정", en: "Confirmed" },
};

export type Badge = { key: BadgeKey; urgent: boolean; gap?: number };

export function badgeForClub(club: Club): Badge {
  if (club.phase === "closed") return { key: "sold_out", urgent: false };
  if (canApply(club)) {
    const left = seatsLeft(club);
    if (left <= 0) return { key: "sold_out", urgent: false };
    if (left === 1) return { key: "one_left", urgent: true };
    if (left <= 3) return { key: "closing", urgent: true };
    if (club.phase === "preorder") return { key: "confirmed", urgent: false };
    return { key: "open", urgent: false };
  }
  const gap = club.preorder_target - club.preorder_count;
  if (gap <= 3) return { key: "closing", urgent: true, gap };
  return { key: "waiting", urgent: false };
}

export function badgeLabel(badge: Badge, lang: Lang): string {
  if (badge.key === "closing" && badge.gap !== undefined) {
    return lang === "ko" ? `오픈 임박 · ${badge.gap}명` : `Almost open · ${badge.gap} to go`;
  }
  return BADGE_LABEL[badge.key][lang];
}

export function badgeForEvent(event: Pick<ClubEvent, "capacity" | "seats_taken" | "kind">): Badge | null {
  if (event.kind === "member") return null;
  const left = Math.max(0, event.capacity - event.seats_taken);
  if (left <= 0) return { key: "sold_out", urgent: false };
  if (left === 1) return { key: "one_left", urgent: true };
  if (left <= 2) return { key: "closing", urgent: true };
  return null;
}

/** "1월 9일 (토) 14:00" / "Sat, Jan 9, 14:00" — pinned to Asia/Seoul so SSR and client agree. */
export function formatEventDate(iso: string, lang: Lang): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  if (lang === "ko") {
    const parts = new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      month: "long",
      day: "numeric",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(date);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
    return `${get("month")} ${get("day")}일 (${get("weekday")}) ${get("hour")}:${get("minute")}`;
  }
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    month: "short",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("weekday")}, ${get("month")} ${get("day")} · ${get("hour")}:${get("minute")}`;
}

/** "3분 전" / "3 min ago" */
export function timeAgo(iso: string, lang: Lang, nowMs: number): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diffSec = Math.max(0, Math.floor((nowMs - then) / 1000));
  if (diffSec < 60) return lang === "ko" ? "방금 전" : "just now";
  const min = Math.floor(diffSec / 60);
  if (min < 60) return lang === "ko" ? `${min}분 전` : `${min} min ago`;
  const hours = Math.floor(min / 60);
  if (hours < 24) return lang === "ko" ? `${hours}시간 전` : `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  return lang === "ko" ? `${days}일 전` : `${days} d ago`;
}

export function formatDate(iso: string, lang: Lang): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatStartsOn(isoDate: string | null, lang: Lang): string {
  if (!isoDate) return "";
  const date = new Date(`${isoDate}T00:00:00+09:00`);
  if (Number.isNaN(date.getTime())) return "";
  if (lang === "ko") {
    return new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "long", day: "numeric" }).format(date);
  }
  return new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Seoul", year: "numeric", month: "long", day: "numeric" }).format(date);
}
