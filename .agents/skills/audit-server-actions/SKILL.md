---
name: audit-server-actions
description: Audit all Next.js Server Actions ("use server"), API route handlers, middleware, and NextAuth config in jisho-goi-db for missing server-side auth/role guards, secret leaks, and missing auth contract tests. Use whenever touching auth, roles, user management, or write paths.
---

# Server Actions・API 権限監査（Audit Server Actions）

## Goal
- 認証・認可・書き込み経路の静黙な権限抜け（UI 非表示や `layout.tsx` 依存による直接 POST バイパス、シークレット漏洩、ロール昇格バグ）を機械的に検知し、契約テストで防ぐ。

## High-Risk Targets
- `lib/nextauth-options.ts`
- `lib/auth-guard.ts`
- `middleware.ts`
- `app/api/users/route.ts` および全 `app/api/**/route.ts`
- 全 `"use server"` ファイル（`app/admin/users/actions.ts`、`app/auth/register/actions.ts`、`app/jiruisho-chushaku/actions.ts`、`app/jiruisho-chushaku/create/actions.ts` および新規追加分）

## Procedure

1. **全 `"use server"` 宣言と API ルートを網羅列挙する**
   - `app/` 配下で `"use server"` を検索し、`actions.ts` に分離されていないインライン Server Action（`page.tsx` やコンポーネント内）が存在しないか確認する。
   - `app/api/**/route.ts` の全ファイルを確認し、公開エンドポイントと認証必須エンドポイントの区分が `docs/API_CONTRACTS.md` と一致しているか点検する。

2. **サーバー側ガードの先頭呼び出しを検証する**
   - 書き込み系・管理者系 Server Action のすべてが、処理の先頭で `requireAdmin()`（`lib/auth-guard.ts`）を呼んでいることを確認する。
   - 内部閲覧系（`/jiruisho-chushaku` 等）の読み取り Server Action およびページ/レイアウトが `requireAdvancedUserOrAdmin()` / `isAdvancedOrAdmin()` で保護されていることを確認する。
   - 公開登録（`app/auth/register/actions.ts`）がクライアント入力の `role` を無視して必ず `role: "USER"` を強制し、必須項目と重複メールを検証していることを確認する。
   - ユーザー更新（`db/users.ts` / `app/admin/users/actions.ts`）で空文字パスワード `""` が既存ハッシュを上書きしないことを確認する。

3. **認証設定・ミドルウェア・秘密情報漏洩を点検する**
   - `middleware.ts` の `matcher` が `/admin/:path*` をカバーしているか確認する。
   - `lib/nextauth-options.ts`、`app/api/users/route.ts` 等で `NEXTAUTH_SECRET`（旧互換 `?? process.env.SECRET`）が一貫しているか確認する。
   - `console.log` / `console.error` で `credentials`、平文パスワード、トークン、DB 接続文字列を出力していないか確認する。
   - `app/api/users/route.ts` などのレスポンスから `password` フィールドが確実に除外されているか確認する。
   - アプリ本体（`app/`, `db/`, `lib/`, `components/`）に `SUPABASE_SERVICE_ROLE_KEY` の参照が混入していないか確認する。

4. **契約テストの網羅性を確認・補完する**
   - 新規または変更した高リスク処理に対応する Vitest 契約テスト（未ログイン拒否・`USER` 拒否・許可ロール通過・重要副作用の検証）が存在するか確認し、不足があれば追加する。

## Verification
- 以下をすべて実行し、全通過を確認して初めて完了とする（`AGENTS.md` ハードゲート）：
  - `bun run test:run`
  - `bunx tsc --noEmit`
  - `bun run lint`
- 新規の権限ルールや地雷が見つかった場合は `.agents/memory/decisions.md` / `pitfalls.md` および `docs/API_CONTRACTS.md` を更新する。
