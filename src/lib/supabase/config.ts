export interface SupabaseEnv {
  url: string;
  /** Publishable key (`sb_publishable_...`), or a legacy anon key during migration. */
  key: string;
}

const PLACEHOLDER_MARKERS = [
  "your-project-ref",
  "your-publishable-key",
  "your-supabase-anon",
  "sb_publishable_...",
];

/**
 * Browser and server clients share one low-privilege key.
 * Prefer the publishable key. The legacy anon key still works until it is deactivated.
 * Secret keys (`sb_secret_...`) must never be exposed through NEXT_PUBLIC_ variables.
 */
export function getSupabaseEnv(): SupabaseEnv | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();

  if (!url || !key) {
    return null;
  }

  if (key.startsWith("sb_secret_")) {
    return null;
  }

  if (PLACEHOLDER_MARKERS.some((marker) => url.includes(marker) || key.includes(marker))) {
    return null;
  }

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
  } catch {
    return null;
  }

  return { url, key };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv() !== null;
}
