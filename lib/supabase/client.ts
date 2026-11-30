import { createBrowserClient } from '@supabase/ssr'

let clientPromise: Promise<ReturnType<typeof createBrowserClient> | null> | null = null

/**
 * Loads the public Supabase URL and publishable/anon key from a same-origin
 * server endpoint. The values are public by design; keeping the Vercel
 * environment variable names unprefixed avoids exposing them as build-time
 * NEXT_PUBLIC_* variables.
 */
export function getSupabaseBrowserClient() {
  if (!clientPromise) {
    clientPromise = fetch('/api/supabase-config', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) return null
        const config = await response.json() as { url?: string; anonKey?: string }
        if (!config.url || !config.anonKey) return null
        return createBrowserClient(config.url, config.anonKey)
      })
      .catch(() => null)
  }
  return clientPromise
}
