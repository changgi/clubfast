"use client";

import { useEffect, useState } from "react";
import { copyFor, pick } from "@/lib/i18n";
import { timeAgo } from "@/lib/format";
import type { FeedItem, Lang } from "@/lib/types";

export function LiveFeed({ lang, initial }: { lang: Lang; initial: FeedItem[] }) {
  const c = copyFor(lang);
  const [items, setItems] = useState<FeedItem[]>(initial);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | null = null;

    async function refresh() {
      try {
        const res = await fetch("/api/feed?limit=8", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { items?: FeedItem[] };
        if (!cancelled && Array.isArray(data.items)) setItems(data.items);
      } catch {
        // keep the last list
      } finally {
        if (!cancelled) setNow(Date.now());
      }
    }

    const first = setTimeout(() => {
      void refresh();
    }, 0);
    timer = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
      void refresh();
    }, 25000);

    return () => {
      cancelled = true;
      clearTimeout(first);
      if (timer) clearInterval(timer);
    };
  }, []);

  if (items.length === 0) {
    return <p className="py-6 text-[14px] text-ink-mute">{c.home.feedEmpty}</p>;
  }

  return (
    <ol className="divide-y divide-line">
      {items.map((item, i) => (
        <li key={`${item.created_at}-${item.display_name}-${i}`} className="flex items-baseline justify-between gap-4 py-3.5">
          <p className="min-w-0 text-[14px] leading-[1.55] text-ink-soft">
            <span className="font-medium text-ink">{item.display_name}</span>
            {lang === "ko" ? " 님이 " : " "}
            <span className="text-ink">{pick(item.title, lang)}</span>
            {lang === "ko" ? "에 신청했습니다" : " · joined"}
          </p>
          <span className="num shrink-0 text-[12px] text-ink-mute">
            {now !== null ? timeAgo(item.created_at, lang, now) : ""}
          </span>
        </li>
      ))}
    </ol>
  );
}
