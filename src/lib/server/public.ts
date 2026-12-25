import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Club, ClubEvent, FeedItem } from "@/lib/types";
import { SEED_CLUBS, SEED_EVENTS, seedFeed } from "@/lib/seed";
import { maskName } from "@/lib/format";

export function isPublicSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

let cached: SupabaseClient | null = null;
let cachedKey = "";

/** Anonymous, cookie-free client for public reads (RLS allows SELECT on club_clubs / club_events). */
export function getPublicClient(): SupabaseClient | null {
  if (!isPublicSupabaseConfigured()) return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const cacheKey = `${url}:${key.slice(-8)}`;
  if (!cached || cachedKey !== cacheKey) {
    cached = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { "X-Client-Info": "clubfast-public" } },
    });
    cachedKey = cacheKey;
  }
  return cached;
}

export async function getClubs(): Promise<Club[]> {
  const supabase = getPublicClient();
  if (!supabase) return SEED_CLUBS;
  const { data, error } = await supabase.from("club_clubs").select("*").order("sort", { ascending: true });
  if (error || !data || data.length === 0) return SEED_CLUBS;
  return data as Club[];
}

export async function getClub(slug: string): Promise<Club | null> {
  const supabase = getPublicClient();
  if (!supabase) return SEED_CLUBS.find((c) => c.slug === slug) ?? null;
  const { data, error } = await supabase.from("club_clubs").select("*").eq("slug", slug).maybeSingle();
  if (error) return SEED_CLUBS.find((c) => c.slug === slug) ?? null;
  return (data as Club | null) ?? null;
}

export async function getEvents(): Promise<ClubEvent[]> {
  const supabase = getPublicClient();
  if (!supabase) return SEED_EVENTS;
  const { data, error } = await supabase.from("club_events").select("*").order("sort", { ascending: true });
  if (error || !data || data.length === 0) return SEED_EVENTS;
  return data as ClubEvent[];
}

type FeedRpcRow = { display_name: string; title: unknown; created_at: string; kind: string };

export async function getRecentFeed(limit = 8): Promise<FeedItem[]> {
  const supabase = getPublicClient();
  if (!supabase) return seedFeed(Date.now(), limit);
  const { data, error } = await supabase.rpc("club_recent_applications", { p_limit: limit });
  if (error || !Array.isArray(data)) return seedFeed(Date.now(), limit);
  const rows = data as FeedRpcRow[];
  return rows.map((row) => ({
    display_name: row.display_name,
    title: row.title as FeedItem["title"],
    created_at: row.created_at,
    kind: row.kind === "oneday" ? "oneday" : "season",
  }));
}

export { maskName };
