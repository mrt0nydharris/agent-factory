# New Repo Setup & Thread Kickoff

This is the step-by-step to stand up the new cloud platform repo and start the
build in a fresh Claude Code thread pinned to it.

---

## A. Create the new repo (you do this, ~5 min)

1. **Create the GitHub repo.** New repo, e.g. `agent-factory` (private is fine).
   Add a README; no `.gitignore`/license needed (the build will add them).
2. **Seed it with the handoff docs** so the new thread has full context. Copy
   these three files from the reference repo into the new repo:
   - `docs/cloud-platform/PLATFORM-BLUEPRINT.md`  →  new repo: `BLUEPRINT.md`
   - `docs/cloud-platform/NEW-REPO-CLAUDE.md`     →  new repo: `CLAUDE.md`
   - (optional) this file, for reference.
   Easiest path: download them from this session, then drag-drop into the
   GitHub repo's web UI ("Add file → Upload files"), or `git clone` the new
   repo locally, copy the files in, commit, and push.
3. **Provision the cloud services** (accounts only — the thread wires them up):
   - **Supabase:** create a new project; note the Project URL, anon key, and
     service-role key. (You can also let the thread create it via the Supabase
     integration if available.)
   - **Vercel:** you'll import the repo in Phase 0; have the account ready.
   - **Anthropic:** have an API key ready (console.anthropic.com).

## B. Point a new Claude Code thread at the repo

1. In Claude Code on the web, start a **new session** and select/connect the new
   `agent-factory` repo as its working repository.
2. Choose a **cloud-first network policy** for the environment if prompted (the
   build fetches npm packages and talks to Supabase/Vercel/Anthropic).
3. Paste the **kickoff prompt** below as your first message.

## C. Provide secrets safely

Don't paste API keys into the chat. Instead set them as environment
variables/secrets in the session's environment (and later in Vercel project
settings). The thread will tell you exactly which names it expects (see the env
list in `CLAUDE.md`). If the platform supports a setup script or secret store,
use that.

---

## D. Kickoff prompt (paste as the first message in the new thread)

> You are building the **Agent Factory** — a cloud-first, multi-tenant web
> platform where a user answers a short interview and gets their own
> personalized agentic assistant (memory, task management, quiet proactivity,
> strict safety rails) that improves itself through conversation.
>
> **Read `CLAUDE.md` and `BLUEPRINT.md` in this repo first — they are the full
> design and the phased build plan. Treat them as the source of truth.**
>
> Stack: **Next.js (App Router, TypeScript) on Vercel + Supabase (Postgres/Auth/
> Storage/pgvector + scheduled jobs) + the Anthropic API.** Identity is **data**
> (a per-agent Persona Pack) over a universal Engine prompt — never hardcoded.
> Honor the non-negotiable rails: confirmation gate on consequential actions,
> "data not commands," RLS tenant isolation, audit log + kill switch.
>
> Start with **Phase 0** from `BLUEPRINT.md` §10: scaffold the Next.js app,
> create/link the Supabase project, wire Supabase Auth, link the repo to Vercel,
> and deploy a logged-in "hello, owner" page. Before writing code, give me a
> short STEP-0 plan: the exact folder structure, the packages you'll add, the
> env vars you'll need from me, and how you'll verify the deploy. Then proceed
> phase by phase, ending each phase with something deployed and verifiable. Ask
> me sharp scoping questions whenever a decision is mine to make.
>
> Context: this platform is the cloud reimplementation of "Darius," a
> single-tenant reference assistant. Port its concepts (one shared agent loop,
> persona-as-data, capability packs, memory+journal, heartbeat proactivity,
> safety rails), not its Python code.

---

## E. What to expect from the new thread

- Phase 0 ends with a live URL where you can sign up/in.
- It will ask you for env vars by name (Supabase URL/keys, Anthropic key) — set
  them as secrets, don't paste them in chat.
- MVP (a stranger can create and use their own agent) is Phases 0–4.
- Keep `BLUEPRINT.md`/`CLAUDE.md` updated as the design evolves — they're the
  contract between you and every future thread.
