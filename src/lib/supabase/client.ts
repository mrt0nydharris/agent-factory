import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser-side Supabase client. Uses only public (NEXT_PUBLIC_*) credentials,
 * so it is safe to ship to the client. Never use the service-role key here.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
