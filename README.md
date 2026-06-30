# Agent Factory

A cloud-first, multi-tenant platform where anyone can stand up their own
personalized agentic assistant — durable memory, task management, quiet
proactivity, and strict safety rails — by answering a short interview, then
improve it through conversation.

Identity is **data** (a per-agent Persona Pack) layered over a universal Engine
prompt — never hardcoded. See [`CLAUDE.md`](./CLAUDE.md) for standing context
and [`BLUEPRINT.md`](./BLUEPRINT.md) for the full design and phased build plan.

## Stack

- **Next.js** (App Router, TypeScript) + **Tailwind v4** on **Vercel**
- **Supabase** — Postgres (RLS per owner), Auth, Storage, pgvector, scheduled jobs
- **Anthropic API** — `claude-opus-4-8` for deep turns, a faster model for chat

## Local development

```bash
cp .env.local.example .env.local   # fill in Supabase URL + anon key
npm install
npm run dev                        # http://localhost:3000
```

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Environment variables

See [`.env.local.example`](./.env.local.example). Public values are prefixed
`NEXT_PUBLIC_`; everything else is server-only and must never reach the client.

## Build status

- **Phase 0 — Scaffold & deploy** (in progress): Next.js app, Supabase magic-link
  auth, marketing landing, protected `/app` page, Vercel deploy.

Phases 1–7 (data model + RLS, agent runtime + chat, memory/tasks/notices,
onboarding interview, capability packs, proactivity + rails, consultant loop)
are tracked in `BLUEPRINT.md` §10.
