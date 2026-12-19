import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cached: { signature: string; client: SupabaseClient } | null = null;

function readPublicEnv(name: string): string | null {
  const value = process.env[name]?.trim();
  return value ? value : null;
}

export function isSupabaseConfigured(): boolean {
  const url = readPublicEnv("NEXT_PUBLIC_SUPABASE_URL");
  const key = readPublicEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  if (!url || !key) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getSupabase(): SupabaseClient | null {
  const url = readPublicEnv("NEXT_PUBLIC_SUPABASE_URL");
  const key = readPublicEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  if (!url || !key || !isSupabaseConfigured()) return null;
  const signature = `${url}::${key}`;
  if (cached?.signature === signature) return cached.client;
  try {
    const client = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
    cached = { signature, client };
    return client;
  } catch {
    return null;
  }
}
