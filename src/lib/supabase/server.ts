import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server-side Supabase client bound to the request's cookies. Use this in
 * Server Components, Route Handlers, and Server Actions. Auth state lives in
 * cookies (serverless functions are stateless), so every server entry point
 * reads the session from here.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          // Called from a Server Component where cookies are read-only — the
          // middleware refreshes the session, so this can be safely ignored.
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // no-op: session refresh handled by middleware
          }
        },
      },
    },
  );
}
