import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function isAdminConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

let cached: SupabaseClient | null = null;
let cachedKey = "";

/** Service-role client for trusted server routes only (writes, webhook). Never import from a client component. */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isAdminConfigured()) return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const cacheKey = `${url}:${serviceKey.slice(-8)}`;
  if (!cached || cachedKey !== cacheKey) {
    cached = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { "X-Client-Info": "clubfast-admin" } },
    });
    cachedKey = cacheKey;
  }
  return cached;
}
