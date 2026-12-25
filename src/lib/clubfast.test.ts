import { describe, expect, it } from "vitest";
import {
  badgeForClub,
  badgeForEvent,
  badgeLabel,
  canApply,
  formatKRW,
  isConfirmed,
  maskName,
  seatsLeft,
  timeAgo,
} from "@/lib/format";
import { signPolarWebhook, verifyPolarWebhook } from "@/lib/server/polar";
import { SEED_CLUBS, SEED_EVENTS, seedFeed } from "@/lib/seed";
import type { Club } from "@/lib/types";

function club(overrides: Partial<Club>): Club {
  return {
    ...SEED_CLUBS[0],
    ...overrides,
  };
}

describe("format helpers", () => {
  it("formats KRW with thousands separators", () => {
    expect(formatKRW(243000)).toBe("₩243,000");
    expect(formatKRW(39000)).toBe("₩39,000");
    expect(formatKRW(0)).toBe("₩0");
  });

  it("masks names for the public feed", () => {
    expect(maskName("김민서")).toBe("김*서");
    expect(maskName("민서")).toBe("민*");
    expect(maskName("김")).toBe("김");
    expect(maskName("  남궁민수 ")).toBe("남**수");
  });

  it("computes seats left with a floor of zero", () => {
    expect(seatsLeft(club({ capacity_max: 15, seats_taken: 14 }))).toBe(1);
    expect(seatsLeft(club({ capacity_max: 12, seats_taken: 20 }))).toBe(0);
  });

  it("requires 20 notices before a preorder club can take applications", () => {
    const waiting = club({ phase: "preorder", preorder_count: 17, preorder_target: 20, preorder_confirmed_at: null });
    const confirmed = club({ phase: "preorder", preorder_count: 20, preorder_target: 20, preorder_confirmed_at: null });
    const open = club({ phase: "open" });
    expect(isConfirmed(waiting)).toBe(false);
    expect(canApply(waiting)).toBe(false);
    expect(isConfirmed(confirmed)).toBe(true);
    expect(canApply(confirmed)).toBe(true);
    expect(canApply(open)).toBe(true);
  });

  it("picks FOMO badges from seat counts", () => {
    const oneLeft = badgeForClub(club({ phase: "open", capacity_max: 15, seats_taken: 14 }));
    expect(oneLeft.key).toBe("one_left");
    expect(oneLeft.urgent).toBe(true);
    expect(badgeLabel(oneLeft, "ko")).toBe("1자리 남음");
    expect(badgeLabel(oneLeft, "en")).toBe("1 seat left");

    const closing = badgeForClub(club({ phase: "open", capacity_max: 12, seats_taken: 10 }));
    expect(closing.key).toBe("closing");
    expect(badgeLabel(closing, "en")).toBe("Closing soon");

    const waiting = badgeForClub(club({ phase: "preorder", preorder_count: 12, preorder_target: 20, preorder_confirmed_at: null }));
    expect(waiting.key).toBe("waiting");
    expect(badgeLabel(waiting, "ko")).toBe("오픈 유력");

    const near = badgeForClub(club({ phase: "preorder", preorder_count: 18, preorder_target: 20, preorder_confirmed_at: null }));
    expect(near.key).toBe("closing");
    expect(badgeLabel(near, "ko")).toBe("오픈 임박 · 2명");

    const confirmed = badgeForClub(club({ phase: "preorder", preorder_count: 20, preorder_target: 20, preorder_confirmed_at: null, seats_taken: 0 }));
    expect(confirmed.key).toBe("confirmed");
    expect(badgeLabel(confirmed, "ko")).toBe("오픈 확정");

    const full = badgeForClub(club({ phase: "open", capacity_max: 12, seats_taken: 12 }));
    expect(full.key).toBe("sold_out");
  });

  it("derives event badges only for one-day tickets", () => {
    expect(badgeForEvent({ capacity: 12, seats_taken: 11, kind: "oneday" })?.key).toBe("one_left");
    expect(badgeForEvent({ capacity: 12, seats_taken: 10, kind: "oneday" })?.key).toBe("closing");
    expect(badgeForEvent({ capacity: 12, seats_taken: 4, kind: "oneday" })).toBeNull();
    expect(badgeForEvent({ capacity: 12, seats_taken: 12, kind: "oneday" })?.key).toBe("sold_out");
    expect(badgeForEvent({ capacity: 20, seats_taken: 20, kind: "member" })).toBeNull();
  });

  it("renders relative time in both languages", () => {
    const now = Date.parse("2026-12-26T00:00:00Z");
    expect(timeAgo("2026-12-25T23:59:30Z", "ko", now)).toBe("방금 전");
    expect(timeAgo("2026-12-25T23:57:00Z", "ko", now)).toBe("3분 전");
    expect(timeAgo("2026-12-25T23:57:00Z", "en", now)).toBe("3 min ago");
    expect(timeAgo("2026-12-25T21:00:00Z", "ko", now)).toBe("3시간 전");
    expect(timeAgo("2026-12-25T00:00:00Z", "en", now)).toBe("1 d ago");
  });
});

describe("seed content", () => {
  it("ships the four approved clubs", () => {
    expect(SEED_CLUBS).toHaveLength(4);
    expect(SEED_CLUBS.map((c) => c.slug)).toEqual([
      "ai-music-aim",
      "vibe-coding-shipfast",
      "100-day-publishing",
      "ai-short-drama",
    ]);
    expect(SEED_CLUBS.filter((c) => c.phase === "open")).toHaveLength(2);
    expect(SEED_CLUBS.filter((c) => c.phase === "preorder")).toHaveLength(2);
  });

  it("marks the confirmed preorder club at 20 of 20 and the waiting club at 17 of 20", () => {
    const publishing = SEED_CLUBS.find((c) => c.slug === "100-day-publishing")!;
    const drama = SEED_CLUBS.find((c) => c.slug === "ai-short-drama")!;
    expect(publishing.preorder_count).toBe(20);
    expect(publishing.preorder_confirmed_at).not.toBeNull();
    expect(drama.preorder_count).toBe(17);
    expect(drama.preorder_confirmed_at).toBeNull();
  });

  it("ships four one-day events and three member meetups", () => {
    expect(SEED_EVENTS.filter((e) => e.kind === "oneday")).toHaveLength(4);
    expect(SEED_EVENTS.filter((e) => e.kind === "member")).toHaveLength(3);
    expect(SEED_EVENTS.filter((e) => e.kind === "oneday").every((e) => e.price_krw === 39000)).toBe(true);
  });

  it("builds a masked feed for local preview", () => {
    const feed = seedFeed(Date.parse("2026-12-26T00:00:00Z"), 8);
    expect(feed.length).toBe(8);
    expect(feed[0].display_name).toContain("*");
    expect(feed.every((item) => item.title.ko.length > 0 && item.title.en.length > 0)).toBe(true);
  });
});

describe("Polar webhook signature", () => {
  const secret = "polar_whs_" + Buffer.from("clubfast-test-secret-0123456789").toString("base64");
  const body = JSON.stringify({ type: "order.paid", data: { id: "ord_1", metadata: { kind: "season" } } });
  const id = "msg_test_1";
  const ts = "1766700000";

  it("accepts a signature it produced", () => {
    const signature = signPolarWebhook(body, { id, timestamp: ts }, secret);
    expect(verifyPolarWebhook(body, { id, timestamp: ts, signature }, secret, { nowSeconds: Number(ts) })).toBe(true);
  });

  it("rejects a tampered body", () => {
    const signature = signPolarWebhook(body, { id, timestamp: ts }, secret);
    expect(verifyPolarWebhook(body + " ", { id, timestamp: ts, signature }, secret, { nowSeconds: Number(ts) })).toBe(false);
  });

  it("rejects a stale timestamp", () => {
    const signature = signPolarWebhook(body, { id, timestamp: ts }, secret);
    expect(verifyPolarWebhook(body, { id, timestamp: ts, signature }, secret, { nowSeconds: Number(ts) + 301 })).toBe(false);
  });

  it("rejects missing headers or a wrong secret", () => {
    const signature = signPolarWebhook(body, { id, timestamp: ts }, secret);
    expect(verifyPolarWebhook(body, { id: null, timestamp: ts, signature }, secret, { nowSeconds: Number(ts) })).toBe(false);
    expect(verifyPolarWebhook(body, { id, timestamp: ts, signature }, "polar_whs_" + Buffer.from("another-secret-000000000000000000").toString("base64"), { nowSeconds: Number(ts) })).toBe(false);
  });
});
