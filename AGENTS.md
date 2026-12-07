# AGENTS.md

This file is the **single source of truth** for all AI coding agents working in this repository (Antigravity, Claude Code, Codex, Cursor, etc.). Tool-specific files (`CLAUDE.md`, `.gemini/GEMINI.md`, `.cursor/rules/project.mdc`, `.agents/rules/*.md`) reference this document rather than duplicating it.

## Language Preference

- **Conversation**: Always respond to the user in Chinese (中文).
- **Code, UI & comments**: Use Japanese (日本語) for user-facing UI text and prefer Japanese for code comments and domain identifiers where natural, given this is a Japanese historical dictionary / text corpus project.

## Session Startup & Cross-Agent Handover Protocol

Because development switches between multiple agents (Antigravity, Claude Code, Codex, Cursor), follow this protocol on every non-trivial session:

1. **Before planning or editing**:
   - Read `.agents/memory/MEMORY.md` to locate relevant decisions, pitfalls, and glossary terms.
   - Read `.agents/memory/handover.md`. If its status is `in_progress`, run `git status --short` and `git log -n 5 --oneline` to verify the workspace matches the handover snapshot before continuing.
2. **During work & before switching agents**:
   - Record reusable facts (architecture decisions, confirmed pitfalls, domain terms) under `.agents/memory/` using `.agents/skills/memory-curator/SKILL.md`. Never save unverified guesses — always cite a file path, command, or commit hash.
   - When pausing, finishing a milestone, or handing off to another agent, follow `.agents/skills/handover/SKILL.md` to update `.agents/memory/handover.md` with exact branch, modified files, verification outputs, blockers, and next steps.

## Project-Specific Skills

- Canonical cross-agent skills directory: `.agents/skills/<skill-name>/SKILL.md` (auto-discovered by Antigravity, Codex, and Cursor; indexed via `CLAUDE.md` for Claude Code).
- Available skills (see `.agents/skills/README.md`): `memory-curator`, `handover`, `add-dictionary-dataset`, `audit-server-actions`, `release-preflight`.

## Deep Reference Docs (Read On Demand)

Keep this file concise; consult `docs/README.md` for detailed references when relevant:
- `docs/ARCHITECTURE.md` — Three-datasource topology, all 18 `app/` routes, MDX & IIIF pipelines, dataset storage decision tree
- `docs/DATABASE_AND_RLS.md` — Prisma & self-hosted Supabase inventory, RLS registry, `0_init` migration caveats, DB safety redlines
- `docs/API_CONTRACTS.md` — All `/api/**` routes, Server Actions inventory, external HDIC API contract & legacy quirks
- `docs/UI_AND_MODULE_CONVENTIONS.md` — Japanese UI glossary, DaisyUI v3 theme, 3-step module skeleton, `data-testid` conventions
- `docs/DEPLOYMENT_AND_ENV.md` — Environment variable matrix, Vercel + Bun build details, troubleshooting runbook

## Development Commands

- **Development server**: `bun dev` — Generates Prisma client and starts Next.js dev server
- **Build**: `bun run build` — Generates Prisma client and builds Next.js app for production
- **Lint**: `bun run lint` — Runs Next.js ESLint configuration
- **Typecheck**: `bunx tsc --noEmit` — Runs TypeScript compiler check across app and Vitest tests
- **Start production**: `bun run start` — Starts production server
- **Unit tests (watch)**: `bun run test` — Runs Vitest in watch mode (**never use bare `bun test`**, which invokes Bun's built-in test runner instead of Vitest)
- **Unit tests (CI / once)**: `bun run test:run` — Runs Vitest once and exits
- **E2E tests**: `bun run test:e2e` — Runs Playwright tests in `tests/e2e/` (`playwright.config.ts`)

### Database Commands
- **Generate Prisma client**: `bunx prisma generate` — Required after `prisma/schema.prisma` changes
- **Database migrations**: `bunx prisma migrate dev` — Apply Prisma schema changes
- **View database**: `bunx prisma studio` — Opens Prisma Studio

### Supabase Commands
- **Supabase CLI**: `bun run supabase` — Access Supabase CLI commands
- **Generate Supabase types**: `bun run supabase:gen` — Regenerates `lib/supabase/types.ts` from `SUPABASE_DB_URL`
  - **Windows note**: `package.json` uses `source .env`, which requires a POSIX shell (Git Bash / WSL). On Windows PowerShell, run `supabase gen types typescript --db-url "$env:SUPABASE_DB_URL" --schema public | Out-File -Encoding utf8 lib/supabase/types.ts` after loading `.env`.

## Architecture Overview

This is a **Japanese historical dictionary and text corpus database application** (`辞書語彙データベース`) built with Next.js 14 (App Router), React 18, TypeScript, TailwindCSS + DaisyUI, and IIIF image viewing (OpenSeadragon).

### Tech Stack
- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, TailwindCSS + DaisyUI
- **Primary Database**: **PostgreSQL** with Prisma ORM (`prisma/schema.prisma`, `relationMode = "prisma"`)
  - Note: `prisma/migrations/0_init/migration.sql` is legacy MySQL syntax from an earlier migration and cannot be replayed verbatim on a fresh PostgreSQL instance.
- **Secondary Data Sources**:
  - **Self-hosted Supabase (PostgreSQL)**: Used by `/racvyoxv-dev` (via `@supabase/ssr` in `lib/supabase/server.ts`) and `/jiruisho10` prototype (plain read-only `@supabase/supabase-js` client in `db/jiruisho10.ts`).
  - **External HDIC REST API**: Used by `/tsj-wakun` via `lib/hdic-api/client.ts` (`HDIC_API_BASE_URL`, `/api/v1`, from `toyjack/hdicviewer-rebuild`).
- **Authentication**: NextAuth.js (`lib/nextauth-options.ts`) with Credentials + Google OAuth and JWT sessions carrying `role`.
- **Content**: MDX files in `content/` rendered via `@next/mdx` and `components/mdx/`.
- **Image Viewing**: OpenSeadragon (`components/iiif/`) for Waseda, NDL, and S3 IIIF manifests (`lib/getTiles.ts`).
- **Caching**: `lib/redis.ts` (`@upstash/redis`) exists in the repo but is currently **unused**.
- **Testing**: Vitest + React Testing Library (unit & auth contract tests); Playwright (smoke & multi-module E2E contract tests).

### Database Modules & Data Source Matrix (11 Routes)

| Route | Japanese Title | Data Source | Access / Status | Notes |
| --- | --- | --- | --- | --- |
| `/bunmei` | 文明本節用集 | Prisma (`BunmeiSetsuyoshu`) | Public (read) | Has known prod `bunmei_id = null` bug (see `.agents/memory/pitfalls.md`) |
| `/gyokuhentaizen` | 増続大広益会玉篇大全 | Prisma (`Gyokuhentaizen`) | Public (read) | `entry` uses exact match (`db/gyokuhentaizen.ts`) + IIIF |
| `/hzwm` | 本草和名 | Prisma (`Hzwm`) | Public (read) | |
| `/jiruisho` | 色葉字類抄（三巻本） | Prisma (`Jiruisho`) | Public (read) | Has IIIF images |
| `/jiruisho-chushaku` | 色葉字類抄注釈 | Prisma (`JiruishoChushaku`) | Read: `ADVANCED_USER` / `ADMIN`; Write: `ADMIN` | Enforced in layout, pages, and Server Actions |
| `/jiruisho10` | 十巻本『伊呂波字類抄』 | Self-hosted Supabase (`public.jiruisho10`) | Public prototype (read) | 伊篇 sample only; import via `scripts/import/jiruisho10.ts`; see `datasets/jiruisho10/README.md` |
| `/kwrs` | 古活字版和名類聚抄 | Prisma (`Wamyouruijyusho`) | Public (read) | Route slug `kwrs` maps to model `Wamyouruijyusho` + IIIF |
| `/racvyoxv` | 落葉集 | Prisma (`Racvyoxv`) | Public (read) | Production module |
| `/racvyoxv-dev` | 落葉集（試行版） | Self-hosted Supabase (`racvyoxv-dev`) | Prototype (read) | Same self-hosted Supabase instance as `jiruisho10` |
| `/tsj-wakun` | 新撰字鏡和訓 | External HDIC API (`lib/hdic-api/client.ts`) | Public (read) | Migrated from Supabase; detail route is `/tsj-wakun/[recordId]` |
| `/wakunnoshiori` | 版本和訓栞 | Prisma (`Wakunnosiori_Entry` / `_Def`) | Public (read) | Has IIIF images |

### Key Application Patterns

- **Search and Results Pattern**: Each database route follows `/[database]/page.tsx` (manual + search shell) → `results/page.tsx` (search results) → `[id]/page.tsx` or `[recordId]/page.tsx` (detail view), with query functions isolated in `db/*.ts`.
- **REST API Routes**: `/api/databases/` exposes read-only GET endpoints only for `bunmeibon`, `gyokuhentaizen`, `jiruisho`, `racvyoxv/[id]`, and `wakunnoshiori`. `/api/users` is `ADMIN`-only.
- **Adding a New Dataset**: Follow `datasets/README.md` and `datasets/template.md` (`datasets/<slug>/incoming/` is gitignored).

### Authentication & Authorization

- **Middleware protection**: `/admin/:path*` routes are protected by NextAuth middleware (`middleware.ts`).
- **Role-based access**: Three-tier roles (`USER`, `ADVANCED_USER`, `ADMIN`) carried in NextAuth JWT & session (`lib/nextauth-options.ts`).
- **Server-side guards (`lib/auth-guard.ts`)**:
  - `requireAdmin()`: Enforced on all write Server Actions (`app/admin/users/actions.ts`, `app/jiruisho-chushaku/actions.ts`, `app/jiruisho-chushaku/create/actions.ts`).
  - `requireAdvancedUserOrAdmin()` / `isAdvancedOrAdmin()`: Enforced on `/jiruisho-chushaku` layout, pages, and read Server Actions.
  - Public registration (`app/auth/register/actions.ts`) validates required fields, rejects duplicate emails, and always forces `role: "USER"`.
  - Never rely solely on `layout.tsx` or hiding UI buttons to protect Server Actions or RSC data fetches.

### Environment Variables

See `.env.example` for the complete template (never commit real secrets):
- **Prisma / PostgreSQL**: `DATABASE_URL`
- **Supabase**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (runtime); `SUPABASE_DB_URL` (`supabase:gen`); `SUPABASE_SERVICE_ROLE_KEY` (`scripts/import/jiruisho10.ts` only — never in app code)
- **HDIC API**: `HDIC_API_BASE_URL`
- **NextAuth / OAuth**: `NEXTAUTH_SECRET` (fallback `SECRET` kept for legacy compatibility), `NEXTAUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- **Upstash Redis (unused)**: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`

## Testing Policy for AI-Assisted Changes

This project is developed largely via vibe coding (natural-language-driven, AI-generated changes with light line-by-line review). Tests here guard **behavior contracts**, not implementation details — see `docs/TESTING_PLAN.md` for full strategy.

- **Don't require tests before writing code.** Instead, after making a change, always produce a **runnable verification** (an executed test/typecheck/lint/build command with actual output). Described intention is not verification.
- **High-risk code requires a hard test gate.** Any change touching authentication (`lib/nextauth-options.ts`, `lib/auth-guard.ts`, `middleware.ts`), authorization checks (any `ADMIN` / `ADVANCED_USER` gate, `/api/**/route.ts`), or write-path Server Actions (`app/admin/users/actions.ts`, `app/auth/register/actions.ts`, `app/jiruisho-chushaku/actions.ts`, `app/jiruisho-chushaku/create/actions.ts`) **must** have passing automated tests before the task is considered done.
- **Prefer E2E over unit tests for cross-module "does it still work" checks.** Run Playwright contract tests (`tests/e2e/database-modules.spec.ts`, defined in `tests/e2e/database-modules.contract.ts`) whenever modifying shared search/results/table components or adding a new database module.
- **Don't over-invest in low-risk areas.** Keep test effort focused on auth, authorization, write paths, parsing invariants, and cross-module structural contracts rather than cosmetic rendering details.
