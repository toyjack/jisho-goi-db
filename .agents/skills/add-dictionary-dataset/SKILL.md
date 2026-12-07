---
name: add-dictionary-dataset
description: Guide end-to-end onboarding of a new historical dictionary dataset in jisho-goi-db (datasets docs, storage/RLS choice, import script, db & app routes, MDX manual, menu registration, E2E contract, and memory/docs sync). Use when adding a new dictionary module or prototype dataset.
---

# 新規古辞書データセット追加（Add Dictionary Dataset）

## Goal
- `jisho-goi-db` に新しい古辞書モジュール（試作プロトタイプまたは正式版）を追加する際、資料整理・スキーマ/RLS・取り込み・検索 UI・E2E 契約・ドキュメント同期を漏れなく実施する。

## Pre-Read
1. `datasets/README.md` と `datasets/template.md`
2. `docs/ARCHITECTURE.md`（新規データセットのデータソース選定基準）
3. `docs/DATABASE_AND_RLS.md`（RLS 必須ルール・安全操作紅線）
4. `docs/UI_AND_MODULE_CONVENTIONS.md`（日本語 UI 語彙・3 段階画面構成・`Suspense` 制約）
5. 最新プロトタイプ実装の参照：`datasets/jiruisho10/README.md`、`supabase/migrations/20261207000000_jiruisho10.sql`、`db/jiruisho10.ts`、`app/jiruisho10/`

## Procedure

1. **受領資料の整理と利用条件の確認**
   - `<slug>`（小文字英数字とハイフン、ルート名と統一）を決定し、`datasets/<slug>/incoming/`（Git 対象外）へ受領ファイルを配置する。
   - `datasets/template.md` を `datasets/<slug>/README.md` にコピーし、出典・版・文字コード・区切り文字・主キーの一意性・欠損や重複の有無・公開/再配布条件を記録する。
   - **公開・再配布条件が未確認の場合、サンプルデータであってもリポジトリにコミットしない。**

2. **データソースの選定（3 択）**
   - 外部 `hdicviewer-rebuild` 側で提供済み → 外部 HDIC API（`lib/hdic-api/client.ts` + `db/<slug>.ts`）。
   - 試作プロトタイプ・項目未確定・部分収録 → 自建 Supabase（`supabase/migrations/<timestamp>_<slug>.sql` + `db/<slug>.ts`）。
   - 定稿済み・主 DB リレーションが必要 → 主 DB PostgreSQL + Prisma（`prisma/schema.prisma` + `bunx prisma generate`）。

3. **スキーマ定義と RLS 保護**
   - 自建 Supabase を使う場合、必ず `enable row level security` を設定し、`anon` / `authenticated` からは `revoke all` のうえ `grant select` のみ付与する（`supabase/migrations/20261207000000_jiruisho10.sql` を雛形にする）。
   - 検索対象列には必要に応じて `pg_trgm` GIN インデックスを検討する。

4. **パースと冪等な取り込みスクリプト（必要な場合）**
   - 解析ロジックは純粋関数として `lib/<slug>/parse.ts` へ切り出し、`lib/<slug>/parse.test.ts` で Vitest 単体テストを書く。
   - 取り込みスクリプトは `scripts/import/<slug>.ts` に作成し、`--dry-run` 検査と再実行時の冪等性を確保する。
   - `SUPABASE_SERVICE_ROLE_KEY` は `scripts/import/` のみで使用し、アプリ本体（`app/`, `db/`, `lib/`, `components/`）には一切含めない。
   - 投入後、anon キーで `SELECT` 可・`INSERT`/`PATCH`/`DELETE` 拒否（401 / 42501）を必ず実測確認する。

5. **データ層と 3 段階 UI の実装**
   - `db/<slug>.ts`：検索・詳細取得関数を分離する（再取り込み対象は `cache: "no-store"` を指定し、`ILIKE` ワイルドカードをエスケープする）。
   - `content/manuals/<slug>.mdx`：凡例ページを作成し、`app/<slug>/page.tsx` から表示する。
   - `app/<slug>/`：`layout.tsx`（`useSearchParams` を使うフォームは必ず `<Suspense>` で包む）、`page.tsx`、`<Slug>Form.tsx`、`results/page.tsx`、`[id]/page.tsx`（または `[recordId]/page.tsx`）を作成する。
   - すべての UI 文言は自然な日本語とし、`docs/UI_AND_MODULE_CONVENTIONS.md` の用語・DaisyUI クラス・試作版バッジ（`components/ui/Shikouban.tsx`）に従う。

6. **ナビゲーションと E2E 契約への登録**
   - 正式公開モジュールなら `constants/db-menu.ts` に登録する（試作非公開の場合は意図的に未登録とし、その旨を README に明記する）。
   - 読み取り専用モジュールは `tests/e2e/database-modules.contract.ts` に 1 行追加する（完全一致検索や `q` 必須などの制約があればコメントに明記）。

7. **ドキュメントと長期記憶の同期**
   - `AGENTS.md` と `README.md` のモジュール一覧表を更新する。
   - `.agents/memory/glossary.md`（および必要なら `decisions.md` / `pitfalls.md`）を `memory-curator` の手順で更新する。
   - `docs/DATABASE_AND_RLS.md`（必要なら `docs/ARCHITECTURE.md` / `docs/API_CONTRACTS.md`）に新テーブルと RLS 状態を追記する。

## Verification
- 必須コマンドをすべて実行し、実際の出力を確認する：
  - `bun run lint`
  - `bunx tsc --noEmit`
  - `bun run test:run`
  - `bun run build`
  - 読み取り専用モジュールの実データ確認が可能なら：`bunx playwright test tests/e2e/database-modules.spec.ts -g "<ModuleName>"`
