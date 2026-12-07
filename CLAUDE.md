# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Language Preference

- **Conversation**: Always respond to the user in Chinese (中文).
- **Code & comments**: Prefer Japanese (日本語) for code comments and identifiers where natural, given this is a Japanese dictionary/text corpus project.

## Development Commands

- **Development server**: `bun dev` - Runs Prisma generation and Next.js dev server
- **Build**: `bun run build` - Generates Prisma client and builds Next.js app for production
- **Lint**: `bun run lint` - Runs Next.js ESLint configuration
- **Start production**: `bun run start` - Starts production server
- **Test**: `bun run test` - Runs Vitest in watch mode (note: bare `bun test` invokes Bun's built-in runner, not Vitest)
- **Test (run once)**: `bun run test:run` - Runs Vitest once and exits
- **E2E tests**: `bun run test:e2e` - Runs Playwright tests in `tests/e2e/` (config: `playwright.config.ts`)

### Database Commands
- **Generate Prisma client**: `bunx prisma generate` - Required after schema changes
- **Database migrations**: `bunx prisma migrate dev` - Apply database schema changes
- **View database**: `bunx prisma studio` - Opens Prisma Studio for database inspection

### Supabase Commands
- **Supabase CLI**: `bun run supabase` - Access Supabase CLI commands
- **Generate Supabase types**: `bun run supabase:gen` - Generates TypeScript types from Supabase schema to `lib/supabase/types.ts`

## Architecture Overview

This is a **Japanese dictionary and text corpus database application** built with Next.js 14, featuring multiple historical Japanese text databases and IIIF image viewing capabilities.

### Tech Stack
- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: TailwindCSS with DaisyUI components
- **Database**: MySQL with Prisma ORM, Supabase (PostgreSQL) for select features
- **Authentication**: NextAuth.js with credentials and OAuth providers
- **Content Management**: MDX files with custom components
- **Image Viewing**: OpenSeadragon for IIIF manifests
- **Caching**: Upstash Redis
- **Testing**: Vitest with React Testing Library

### Database Structure
The app manages several historical Japanese text corpora:
- **Bunmeibon** (BunmeiSetsuyoshu) - Historical text corpus (文明本節用集)
- **Gyokuhentaizen** - Classical text database with IIIF images (玉篇大全)
- **Hzwm** - Text definitions database (和名類聚抄)
- **Jiruisho** - Dictionary with image references (字類抄)
- **KWRS** - Manuscript database with IIIF manifests
- **Racvyoxv** - Text corpus with metadata and cross-references to other dictionaries
- **Wakunnoshiori** (Wakunnosiori) - Classical text with annotations (和訓栞)
- **Tsj-Wakun** - 新撰字鏡 (Shinsen Jikyō) readings and definitions, fetched from the external hdicviewer-rebuild public API (`/api/v1`) via `lib/hdic-api/client.ts` (no longer Supabase)
- **Jiruisho-Chushaku** - Commentary and annotation system for Jiruisho entries
- **Jiruisho10** - 十巻本『伊呂波字類抄』 prototype (伊篇 sample only). Stored in table `public.jiruisho10` on the self-hosted Supabase (same instance as racvyoxv-dev), read via `db/jiruisho10.ts`; import with `scripts/import/jiruisho10.ts`; see `datasets/jiruisho10/README.md`

### Authentication & Authorization
- **Middleware protection**: Only `/admin` routes protected by NextAuth middleware
- **Role-based access**: Three-tier role system defined in Prisma schema
  - `USER` - Regular users with basic database access
  - `ADVANCED_USER` - Enhanced access privileges
  - `ADMIN` - Administrative functions and user management
- **Session management**: JWT-based sessions with custom user role extension
- **Admin layout protection**: Server-side session validation in admin routes

### Key Application Patterns

#### Search and Results Pattern
Each database follows a consistent pattern:
```
/[database]/
├── page.tsx          # Search form
├── [id]/page.tsx     # Individual record view
├── results/          # Search results display
└── Form.tsx          # Search form component
```

#### IIIF Image Integration
- OpenSeadragon viewer components in `/components/iiif/`
- Image manifests served from various sources (Waseda, NDL, S3)
- Tile generation utilities in `lib/getTiles.ts`

#### Data Access Layer
- Query functions per database live in `db/*.ts` (e.g. `db/bunmeibon.ts`, `db/tsj_wakun.ts`); pages and API routes call these rather than Prisma directly

#### HDIC API Integration
- `lib/hdic-api/client.ts` is a typed client for the `toyjack/hdicviewer-rebuild` public API (`/api/v1`), with a request timeout
- Requires `HDIC_API_BASE_URL`; currently consumed by `db/tsj_wakun.ts`

#### Supabase Integration
- **Client utilities**: `lib/supabase/client.ts` for client-side operations
- **Server utilities**: `lib/supabase/server.ts` for Server Components and API routes
- **Type safety**: Auto-generated types in `lib/supabase/types.ts` using Supabase CLI
- **Use cases**: The experimental `/racvyoxv-dev` module (table `racvyoxv-dev`) and the `/jiruisho10` prototype (table `jiruisho10`, plain server-side client in `db/jiruisho10.ts`); Tsj-Wakun has moved to the HDIC API
- **SSR support**: Built on `@supabase/ssr` for proper cookie handling in Next.js

#### API Structure
RESTful API routes under `/api/databases/[database]/` (bunmeibon, gyokuhentaizen, jiruisho, racvyoxv, wakunnoshiori; other modules have no API route):
- GET endpoints for search and individual record retrieval
- Consistent query parameter handling across databases
- `lib/redis.ts` (Upstash) exists but is not currently imported anywhere — there is no active Redis caching

### Content Management
- **MDX Files**: Manages static content (manuals, news, articles)
- **Content files**: Stored in `/content/` as MDX files
- **Components**: Custom MDX components in `/components/mdx/` for rich content

### Important Configuration Files
- **Database**: `prisma/schema.prisma` (MySQL with Prisma relation mode)
- **Supabase**: `lib/supabase/types.ts` (Auto-generated TypeScript types from Supabase schema)
- **Auth**: `lib/nextauth-options.ts` (NextAuth configuration with role extensions)
- **Images**: `next.config.js` (IIIF domain allowlist for remote images, MDX configuration)
- **Styling**: `tailwind.config.js` (DaisyUI theme configuration)
- **MDX Components**: `mdx-components.tsx` (Global MDX component configuration)
- **Testing**: Component tests using Vitest and React Testing Library (e.g., `components/common/TextInput.test.tsx`); Playwright E2E smoke and per-module contract tests in `tests/e2e/` (`database-modules.contract.ts` defines the module list)

### Development Notes
- Uses bun for package management; trusted postinstall scripts are declared via `trustedDependencies` in `package.json` (bun's equivalent of pnpm's `onlyBuiltDependencies`)
- **Environment variables required**:
  - Prisma/MySQL: `DATABASE_URL`
  - Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (runtime); `SUPABASE_DB_URL` (only for `supabase:gen`)
  - HDIC API: `HDIC_API_BASE_URL`
  - Jiruisho10 reads with the Supabase vars above; `SUPABASE_SERVICE_ROLE_KEY` is used only by `scripts/import/jiruisho10.ts` (never in app code)
  - NextAuth: `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
  - Upstash Redis (currently unused): `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
- Admin functionality requires `ADMIN` role in user database record
- Image viewing requires proper IIIF manifest URLs and tile generation
- Supabase types must be regenerated after schema changes using `bun run supabase:gen`
- Run tests before committing changes using `bun run test:run`

## Testing Policy for AI-Assisted Changes

This project is developed largely via vibe coding (natural-language-driven, AI-generated changes with light line-by-line review). Tests here exist to guard **behavior contracts**, not implementation details — see `docs/TESTING_PLAN.md` for the full test strategy and contract-test template.

- **Don't require tests before writing code.** Blocking on "write the test first" fights the vibe-coding workflow. Instead, after making a change, always be able to produce a **runnable verification**: an E2E/unit test run (existing or newly added) whose output demonstrates the change works. A described intention is not verification — an executed command with output is.
- **High-risk code requires a hard test gate, not just a self-check.** Changes touching auth (`lib/nextauth-options.ts`, `middleware.ts`), authorization checks (any `role === "ADMIN"` gate, `/api/**/route.ts` permission checks), or the write-path Server Actions (`app/jiruisho-chushaku/create/actions.ts` and `app/jiruisho-chushaku/actions.ts` — the latter has create/update/delete) must have a passing test (existing or newly written) before considering the change done. These are the areas where silent breakage is costly (data leaks, data corruption) and where AI-driven edits are most likely to accidentally weaken a check.
- **Prefer E2E over unit tests for "does it still work" questions.** The 9 database modules share the same search → results → detail page pattern; the biggest real risk is a refactor (e.g., extracting a shared search/results component) silently breaking one module's search while leaving the others fine. A quick Playwright run across the contract-test template (see `docs/TESTING_PLAN.md`) catches this far more reliably than reading a diff. Reach for this especially after any change to shared components used by multiple database modules.
- **Don't over-invest in low-risk areas.** Exact result ordering, cosmetic rendering details, and other low-consequence behavior don't need tight test coverage — spending effort there takes away from the auth/authorization/write-path gate above.