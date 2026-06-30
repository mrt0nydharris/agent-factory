import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Your factory · Agent Factory",
};

export default async function AppHome() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Middleware already guards /app, but never trust the edge alone for data.
  if (!user) {
    redirect("/login");
  }

  return (
    <main className="flex flex-1 flex-col px-6 py-10">
      <div className="mx-auto w-full max-w-3xl">
        <header className="flex items-center justify-between">
          <span className="text-sm font-medium tracking-tight text-foreground/70">
            Agent Factory
          </span>
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="rounded-lg border border-black/10 px-3 py-1.5 text-sm text-foreground/70 transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
            >
              Sign out
            </button>
          </form>
        </header>

        <section className="mt-16">
          <p className="text-sm text-foreground/50">Signed in as</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            Hello, {user.email}
          </h1>
          <p className="mt-4 max-w-prose text-foreground/70">
            You&apos;re in. This is the shell of your factory — the place where
            you&apos;ll answer a short interview and walk away with your own
            personalized assistant: durable memory, task management, quiet
            proactivity, and strict safety rails.
          </p>

          <div className="mt-8 rounded-xl border border-black/10 bg-black/[0.02] p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="text-sm font-medium">Next up</p>
            <ul className="mt-2 space-y-1 text-sm text-foreground/60">
              <li>· Phase 1 — data model + tenant isolation (RLS)</li>
              <li>· Phase 2 — the agent runtime and streaming chat</li>
              <li>· Phase 4 — the onboarding interview that builds your agent</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
