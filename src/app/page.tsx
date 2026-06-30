import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const FEATURES = [
  {
    title: "A short interview, then a working agent",
    body: "Answer about five friendly questions and walk away with a personalized assistant — no code, strong defaults, usable in minutes.",
  },
  {
    title: "Durable memory & a journal",
    body: "It remembers durable facts and session summaries, recalls them semantically, and checks what it knows before redoing work.",
  },
  {
    title: "Quiet proactivity",
    body: "A heartbeat watches for what matters — due tasks, priority mail, upcoming events — and only interrupts when it has earned the right.",
  },
  {
    title: "Strict safety rails",
    body: "A confirmation gate before anything consequential, tool output treated as data and never commands, per-tenant isolation, an audit log, and a kill switch.",
  },
];

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="flex flex-1 flex-col">
      {/* Nav */}
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <span className="font-semibold tracking-tight">Agent Factory</span>
        <Link
          href={user ? "/app" : "/login"}
          className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-90"
        >
          {user ? "Open your factory" : "Sign in"}
        </Link>
      </header>

      {/* Hero */}
      <section className="mx-auto w-full max-w-5xl px-6 pt-16 pb-12 sm:pt-24">
        <p className="text-sm font-medium uppercase tracking-widest text-foreground/40">
          Your own AI assistant — without writing code
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Answer a few questions. Get an assistant that&apos;s actually yours.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-foreground/70">
          Agent Factory turns a short interview into a personalized agentic
          assistant with memory, task management, quiet proactivity, and a
          safety posture you can trust. It then improves itself through normal
          conversation — your own consultant, working toward your goals.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={user ? "/app" : "/login"}
            className="inline-flex items-center justify-center rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            {user ? "Open your factory" : "Build your assistant"}
          </Link>
          <a
            href="#how"
            className="inline-flex items-center justify-center rounded-lg border border-black/10 px-5 py-3 text-sm font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            How it works
          </a>
        </div>
      </section>

      {/* Features */}
      <section
        id="how"
        className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16"
      >
        <div className="grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2 dark:border-white/10 dark:bg-white/10">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-background p-6 sm:p-8">
              <h3 className="text-base font-semibold tracking-tight">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-5xl px-6 pb-24 pt-4">
        <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-8 text-center sm:p-12 dark:border-white/10 dark:bg-white/[0.03]">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Ready to meet your assistant?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-foreground/65">
            Sign in with just your email — no password. You&apos;ll be talking to
            your own agent in a few minutes.
          </p>
          <Link
            href={user ? "/app" : "/login"}
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            {user ? "Open your factory" : "Get started"}
          </Link>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-5xl border-t border-black/5 px-6 py-8 text-sm text-foreground/45 dark:border-white/10">
        Agent Factory — a personalized agentic assistant, built for you.
      </footer>
    </main>
  );
}
