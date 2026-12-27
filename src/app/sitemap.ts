import type { MetadataRoute } from "next";
import { getClubs } from "@/lib/server/public";

const BASE = (process.env.NEXT_PUBLIC_APP_URL ?? "https://clubfast.vercel.app").replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const clubs = await getClubs();
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/events`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/host`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/guide`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/login`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    ...clubs.map((club) => ({
      url: `${BASE}/clubs/${club.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
