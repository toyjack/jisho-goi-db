# 辞書語彙データベース（jisho-goi-db）

日本の古辞書・文献語彙データおよび IIIF 原本画像を検索・閲覧するための Web アプリケーションです。

## 主な技術スタック

- **フレームワーク**: Next.js 14（App Router）, React 18, TypeScript
- **スタイル**: TailwindCSS + DaisyUI
- **データソース**:
  - 主データベース: PostgreSQL + Prisma ORM
  - 試作モジュール用: 自建 Supabase（`/racvyoxv-dev`, `/jiruisho10`）
  - 外部 API: `hdicviewer-rebuild` 公開 API（`/tsj-wakun`）
- **認証**: NextAuth.js（Credentials / Google OAuth, JWT ロール制御）
- **画像ビューア**: OpenSeadragon（IIIF マニフェスト対応）
- **コンテンツ**: MDX（`content/`）
- **パッケージマネージャ / テスト**: Bun / Vitest / Playwright

## ローカル開発の始め方

1. 環境変数テンプレートをコピーして `.env` を設定します。
   ```bash
   cp .env.example .env
   ```
2. 依存関係をインストールします。
   ```bash
   bun install
   ```
3. 開発サーバーを起動します（Prisma Client の生成も自動実行されます）。
   ```bash
   bun dev
   ```

## 主なコマンド

| コマンド | 用途 |
| --- | --- |
| `bun dev` | Prisma Client 生成＋Next.js 開発サーバー起動 |
| `bun run build` | Prisma Client 生成＋本番ビルド |
| `bun run lint` | ESLint チェック |
| `bunx tsc --noEmit` | TypeScript 型チェック |
| `bun run test:run` | Vitest 単体・権限契約テスト実行（※裸の `bun test` は使用しない） |
| `bun run test:e2e` | Playwright E2E 契約テスト実行 |

## 収録データベースモジュール

| ルート | 名称 | データソース | 公開状態 |
| --- | --- | --- | --- |
| `/bunmei` | 文明本節用集 | Prisma (PostgreSQL) | 公開 |
| `/gyokuhentaizen` | 増続大広益会玉篇大全 | Prisma (PostgreSQL) | 公開 |
| `/hzwm` | 本草和名 | Prisma (PostgreSQL) | 公開 |
| `/jiruisho` | 色葉字類抄（三巻本） | Prisma (PostgreSQL) | 公開 |
| `/jiruisho-chushaku` | 色葉字類抄注釈 | Prisma (PostgreSQL) | 内部閲覧（`ADVANCED_USER` / `ADMIN`） |
| `/jiruisho10` | 十巻本『伊呂波字類抄』 | 自建 Supabase | 試作プロトタイプ |
| `/kwrs` | 古活字版和名類聚抄 | Prisma (PostgreSQL) | 公開 |
| `/racvyoxv` | 落葉集 | Prisma (PostgreSQL) | 公開 |
| `/racvyoxv-dev` | 落葉集（試行版） | 自建 Supabase | 試作プロトタイプ |
| `/tsj-wakun` | 新撰字鏡和訓 | 外部 HDIC API | 公開 |
| `/wakunnoshiori` | 版本和訓栞 | Prisma (PostgreSQL) | 公開 |

## データベースの追加

凡例の原稿やサンプルを受け取ったら、[データベース追加ガイド](datasets/README.md) に沿って `datasets/<slug>/` に取り込み資料をまとめます。

## 開発・AI 協業ドキュメント

- [AGENTS.md](AGENTS.md) — 開発コマンド・アーキテクチャ・テストゲート・マルチエージェント協業の単一情報源
- [docs/README.md](docs/README.md) — 設計・DB/RLS・API 契約・UI 規約・デプロイ運用の詳細ドキュメント索引
- [.agents/memory/MEMORY.md](.agents/memory/MEMORY.md) — 決定事項・地雷・用語集・引き継ぎスナップショット
- [.agents/skills/README.md](.agents/skills/README.md) — プロジェクト専用 AI スキル一覧（5 スキル）
- [docs/IMPROVEMENT_PLAN.md](docs/IMPROVEMENT_PLAN.md) — プロジェクト改善計画
- [docs/TESTING_PLAN.md](docs/TESTING_PLAN.md) — テスト戦略と E2E 契約テスト計画
- [docs/UPDATES_2025-2026.md](docs/UPDATES_2025-2026.md) — 2025-2026 年更新まとめ

## 開発ロードマップ

- [ ] 原本画像閲覧ギャラリー
- [ ] スタイル改修
- [x] TinaCMS の削除
