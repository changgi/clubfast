import raw from "@/lib/seed-data.json";
import type { Club, ClubEvent, FeedItem } from "@/lib/types";

type RawClub = Omit<Club, "preorder_confirmed_at">;

type SeedShape = {
  clubs: RawClub[];
  events: ClubEvent[];
  seedPreorders: Record<string, number>;
  seedApplications: { name: string; club_slug: string; minutes_ago: number; note: string }[];
  seedEventOrders: { name: string; event_slug: string; minutes_ago: number }[];
};

const data = raw as unknown as SeedShape;

/** The confirmed demo club (20 of 20 notices) — mirrors the seeded club_preorders trigger result. */
const CONFIRMED_AT: Record<string, string> = {
  "100-day-publishing": "2026-12-25T18:00:00+09:00",
};

export const SEED_CLUBS: Club[] = data.clubs
  .map((club) => ({
    ...club,
    preorder_count: data.seedPreorders[club.slug] ?? club.preorder_count,
    preorder_confirmed_at:
      (data.seedPreorders[club.slug] ?? 0) >= club.preorder_target
        ? CONFIRMED_AT[club.slug] ?? "2026-12-25T18:00:00+09:00"
        : null,
  }))
  .sort((a, b) => a.sort - b.sort);

export const SEED_EVENTS: ClubEvent[] = [...data.events].sort((a, b) => a.sort - b.sort);

export function seedFeed(nowMs: number, limit = 8): FeedItem[] {
  const titleByClub = new Map(SEED_CLUBS.map((c) => [c.slug, c.title]));
  const titleByEvent = new Map(SEED_EVENTS.map((e) => [e.slug, e.title]));
  const items: FeedItem[] = [];

  for (const row of data.seedApplications) {
    const title = titleByClub.get(row.club_slug);
    if (title) {
      items.push({
        display_name: maskSeed(row.name),
        title,
        created_at: new Date(nowMs - row.minutes_ago * 60_000).toISOString(),
        kind: "season",
      });
    }
  }
  for (const row of data.seedEventOrders) {
    const title = titleByEvent.get(row.event_slug);
    if (title) {
      items.push({
        display_name: maskSeed(row.name),
        title,
        created_at: new Date(nowMs - row.minutes_ago * 60_000).toISOString(),
        kind: "oneday",
      });
    }
  }
  return items.sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, limit);
}

function maskSeed(name: string): string {
  const chars = Array.from(name);
  if (chars.length <= 1) return name;
  if (chars.length === 2) return `${chars[0]}*`;
  return `${chars[0]}${"*".repeat(chars.length - 2)}${chars[chars.length - 1]}`;
}

export const SEED_APPLICATIONS = data.seedApplications;
export const SEED_EVENT_ORDERS = data.seedEventOrders;
export const SEED_PREORDER_COUNTS = data.seedPreorders;
