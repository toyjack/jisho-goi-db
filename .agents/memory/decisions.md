# 決定事項（Architecture & Process Decisions）

- **パッケージマネージャは Bun を採用し、ポストインストール許可は `trustedDependencies` で管理する**（pnpm 由来の Vercel ビルド失敗解消と速度改善のため / 根拠: commit `2cb047d`, `package.json`, `bun.lock`）
- **主データベース（Prisma）は PostgreSQL で運用する**（MySQL 時代から移行済み / 根拠: `prisma/schema.prisma`）
- **`Tsj-Wakun`（新撰字鏡和訓）は Supabase 直結を廃止し、外部 `hdicviewer-rebuild` 公開 API（`/api/v1`）経由に統一する**（データ更新を専用バックエンドへ集約するため / 根拠: commit `9118613`, `lib/hdic-api/client.ts`, `db/tsj_wakun.ts`, `docs/TSJ_WAKUN_DEV_PLAN.md`）
- **`Tsj-Wakun` の詳細ページ URL は `wakunId` ではなく条目単位の `recordId`（`/tsj-wakun/[recordId]`）とし、ページングも API の条目単位に合わせる**（API モデルとの整合性を優先するため / 根拠: commit `9118613`, `app/tsj-wakun/[recordId]/page.tsx`, `docs/TSJ_WAKUN_DEV_PLAN.md`）
- **十巻本『伊呂波字類抄』（`jiruisho10`）試作版は自建 Supabase（`racvyoxv-dev` と同一インスタンス）の `public.jiruisho10` に 24 列を原文のまま保存し、公開読み取り専用 RLS を適用する**（プロトタイプ検証の迅速化と書き込み誤操作防止のため / 根拠: commit `2f91073`, `supabase/migrations/20261207000000_jiruisho10.sql`, `datasets/jiruisho10/README.md`）
- **Vibe Coding を前提に「行為契約テスト中心・高リスクのみハードゲート」方針を採る**（開発速度を殺さず静默障害と権限抜けを防ぐため / 根拠: commit `9cc151f`, `AGENTS.md`, `docs/TESTING_PLAN.md`）
- **書き込み系・機密系 Server Action はページ内インライン定義を避けて `actions.ts` へ分離し、先頭で必ずサーバー側権限チェックを行う**（Server Action は UI や `layout.tsx` を迂回して直接 POST 可能であり、単体テスト可能にするため / 根拠: commit `db46ca6`, `lib/auth-guard.ts`, `app/jiruisho-chushaku/actions.ts`, `app/admin/users/actions.ts`, `app/auth/register/actions.ts`）
- **`/jiruisho-chushaku` の閲覧は `ADVANCED_USER` または `ADMIN`、書き込みは `ADMIN` のみに制限する**（内部閲覧用データの無認証露出を防ぐため / 根拠: `constants/db-menu.ts`, `app/jiruisho-chushaku/layout.tsx`, `app/jiruisho-chushaku/actions.ts`）
- **全 AI エージェントの規範はルート直下の `AGENTS.md` を単一情報源とし、記憶・スキル・ルールは `.agents/` へ集約する**（Antigravity / Claude Code / Codex / Cursor 間の設定分裂と引き継ぎ断絶を防ぐため / 根拠: `AGENTS.md`, `CLAUDE.md`, `.gemini/GEMINI.md`, `.cursor/rules/project.mdc`, `.agents/skills/README.md`）
