# 地雷と再発防止（Pitfalls & Guardrails）

- **裸の `bun test` は使わない（必ず `bun run test:run` / `bun run test` を使う）**（裸実行は Bun 組み込みテストランナーを起動し Vitest 設定・jsdom・モックが効かないため / 根拠: `package.json`, `vitest.config.ts`）
- **Server Action の権限チェックを `layout.tsx` や UI のボタン非表示だけに頼らない**（Next.js App Router の Server Action は直接 POST 呼び出し可能で、かつ `layout.tsx` と `page.tsx` は並列レンダリングされるため / 根拠: `lib/auth-guard.ts`, `app/admin/users/actions.ts`, `app/jiruisho-chushaku/page.tsx`）
- **ユーザー更新で空文字パスワードをそのまま Prisma へ渡さない**（未入力の `""` で既存ハッシュを上書きしてしまうため、`db/users.ts` の `userUpdate` で空パスワードを削除する / 根拠: `db/users.ts`, `app/admin/users/actions.auth.test.ts`）
- **`lib/nextauth-options.ts` に認証情報（`credentials`）の `console.log` を残さない**（平文パスワードがサーバーログへ流出するため / 根拠: `lib/nextauth-options.ts`）
- **NextAuth のシークレット環境変数は `NEXTAUTH_SECRET` を正とし、旧環境互換として `SECRET` にフォールバックする**（`next-auth/middleware` は `NEXTAUTH_SECRET` を参照するため、不一致だとトークン検証が破綻する / 根拠: `lib/nextauth-options.ts`, `app/api/users/route.ts`, `middleware.ts`）
- **`Gyokuhentaizen` の `entry` 検索は部分一致ではなく完全一致である**（空文字 `{ entry: "" }` を渡すと全件ヒットにならないため、E2E 契約では `knownQuery: {}` を使用する / 根拠: `db/gyokuhentaizen.ts`, `tests/e2e/database-modules.contract.ts`）
- **`Tsj-Wakun` の HDIC API `/search` は `q` 必須であり、和訓検索は平仮名正規化が必要で、`nikkokuId` には文字列 `"N/A"` が混入し得る**（空検索・片仮名そのまま検索・`N/A` の URL 連結で不具合が起きたため / 根拠: `db/tsj_wakun.ts`, `app/tsj-wakun/[recordId]/page.tsx`, `docs/TSJ_WAKUN_DEV_PLAN.md`）
- **`Bunmei`（`BunmeiSetsuyoshu`）本番データに `bunmei_id = null` の行が存在し `/bunmei/results` が 500 になり得る**（`prisma/schema.prisma` は `bunmei_id String @unique` 非 null 定義のため / 根拠: `prisma/schema.prisma`, `docs/IMPROVEMENT_PLAN.md`）
- **`prisma/migrations/0_init/migration.sql` は旧 MySQL 構文のまま残っている**（新規 PostgreSQL 環境でそのまま `migrate deploy` すると失敗する / 根拠: `prisma/migrations/0_init/migration.sql`, `prisma/schema.prisma`）
- **`package.json` の `supabase:gen`（`source .env`）は Windows PowerShell で直接実行できない**（POSIX シェル構文に依存しているため、Git Bash / WSL を使うか PowerShell で環境変数を読み込んで実行する / 根拠: `package.json`）
- **巨大な PNG（例: `public/images/poster-20260911.png` は `9934x14041` px）を静的 `import` すると `sharp` 未導入環境の `next build` で `squoosh` WASM が `RuntimeError: unreachable` で落ちる**（`images.unoptimized: true` でも静的 import のメタ生成で `squoosh` が走るため、文字列 `src` + 明示 `width`/`height` を使う / 根拠: `components/landing/Shukai-2026.tsx`, `next.config.js`）
- **Windows 環境で `prisma generate` が `query_engine-windows.dll.node` のリネームで `EPERM` になることがある**（別プロセスで起動中の `next dev` 等が DLL ハンドルを掴んでいるため、終了してから再実行する / 根拠: `bun run build` 実行結果）
- **ローカル `.env` の `DATABASE_URL` は本番データベースを指しており、独立テスト DB は未構築である**（E2E テストは読み取り専用に限定し、書き込み系検証はモック付き Vitest で行う / 根拠: `docs/TESTING_PLAN.md`）
