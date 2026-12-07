---
name: release-preflight
description: Run pre-merge and pre-deployment verification checks for jisho-goi-db across lint, typecheck, Vitest, production build, environment variables, database/RLS hygiene, and optional read-only E2E checks. Use before merging to main or deploying to Vercel.
---

# リリース・マージ前チェック（Release Preflight）

## Goal
- `main` マージ前または Vercel 本番デプロイ前に、ビルド失敗・型エラー・権限抜け・環境変数不足・本番 DB 誤操作リスクを網羅的に排除する。

## Pre-Read
- `docs/DEPLOYMENT_AND_ENV.md`
- `.env.example`
- `.github/workflows/ci.yml`

## Procedure

1. **作業ツリーと差分の棚卸し**
   - `git status --short` と `git diff --stat` を確認し、以下が紛れ込んでいないか点検する：
     - `.env` / `.env.local` や実シークレット・パスワード・トークン
     - `datasets/<slug>/incoming/` 内の未許可データ
     - 一時ログ・デバッグ用 `console.log`
   - 今回の変更が高リスク領域（認証・認可・書き込み Server Actions・`prisma/schema.prisma`）に触れる場合は、先に `audit-server-actions` スキルを実行する。

2. **ローカル静的・単体・ビルドゲート（CI と同一水準）を実行する**
   - `bun run lint`
   - `bunx tsc --noEmit`
   - `bun run test:run`（※裸の `bun test` は禁止）
   - `bun run build`（Windows で `query_engine-windows.dll.node` の `EPERM` が出た場合は起動中の `next dev` を停止してから再実行）

3. **Next.js / Vercel 固有の地雷を点検する**
   - 巨大な PNG ファイルを静的 `import` していないか確認する（必ず文字列 `src="/images/..."` + 明示 `width`/`height` を使用）。
   - `useSearchParams()` を使うクライアントコンポーネントを `layout.tsx` やサーバーページ配下へ追加した場合、`<Suspense>` で包まれているか確認する。
   - `package.json` の依存を変更した場合、`bun.lock` が更新され、ネイティブ依存の `trustedDependencies` に漏れがないか確認する。

4. **環境変数・データソース整合性の確認**
   - 新たな `process.env.*` を追加した場合、`.env.example`・`.github/workflows/ci.yml`（必要なプレースホルダ）・`docs/DEPLOYMENT_AND_ENV.md` をすべて更新し、ユーザーへ Vercel 本番環境変数への登録要否を明示する。
   - 自建 Supabase テーブルを追加・変更した場合は、`supabase/migrations/` に SQL を保存し、RLS（公開テーブルは `anon` の `SELECT` のみ許可）が実測確認済みであることを確認する。

5. **読み取り専用 E2E 契約テスト（共有コンポーネント・検索画面変更時は推奨）**
   - 共通 UI（`components/common/*`）・検索/結果/詳細ページ・モジュール追加を含む場合、ローカル環境で `bunx playwright test tests/e2e/smoke.spec.ts` または該当モジュールの `tests/e2e/database-modules.spec.ts` を実行する（**書き込み系操作は禁止**；`Bunmei` の既知 `bunmei_id = null` 失敗は隠さず報告する）。

6. **記憶とドキュメントの最新化**
   - 重要な設計判断・新しい地雷・引き継ぎ事項があれば `.agents/memory/` と関連 `docs/` を更新する。

## Verification
- 実行したコマンド一覧・終了コード・テスト件数・未実行項目（理由付き）を簡潔なチェックレポートとしてユーザーへ報告する。
