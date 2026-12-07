# 用語・モジュール対応表（Glossary）

## データベースモジュール一覧（全 11 ルート）

| ルート (slug) | 書名・名称 | データソース | モデル / テーブル / 参照先 | 備考 |
| --- | --- | --- | --- | --- |
| `/bunmei` | 文明本節用集 | Prisma (PostgreSQL) | `BunmeiSetsuyoshu` | データ層は `db/bunmeibon.ts` |
| `/gyokuhentaizen` | 増続大広益会玉篇大全 | Prisma (PostgreSQL) | `Gyokuhentaizen` | `entry` 完全一致、IIIF 画像あり |
| `/hzwm` | 本草和名 | Prisma (PostgreSQL) | `Hzwm` | |
| `/jiruisho` | 色葉字類抄（三巻本） | Prisma (PostgreSQL) | `Jiruisho` | IIIF 画像あり |
| `/jiruisho-chushaku` | 色葉字類抄注釈 | Prisma (PostgreSQL) | `JiruishoChushaku` | 閲覧: `ADVANCED_USER` / `ADMIN`、書込: `ADMIN` |
| `/jiruisho10` | 十巻本『伊呂波字類抄』 | 自建 Supabase | `public.jiruisho10` | 試作プロトタイプ（伊篇のみ）、取り込み: `scripts/import/jiruisho10.ts` |
| `/kwrs` | 古活字版和名類聚抄 | Prisma (PostgreSQL) | `Wamyouruijyusho` | **注意**: ルート名 `kwrs` とモデル名 `Wamyouruijyusho` が異なる |
| `/racvyoxv` | 落葉集 | Prisma (PostgreSQL) | `Racvyoxv` | 正式版（`app/api/databases/route.ts` の表記は歴史的誤記あり） |
| `/racvyoxv-dev` | 落葉集（試行版） | 自建 Supabase | `racvyoxv-dev` | `jiruisho10` と同一の自建 Supabase インスタンス |
| `/tsj-wakun` | 新撰字鏡和訓 | 外部 HDIC API | `dataset=tsj` (`lib/hdic-api/client.ts`) | `toyjack/hdicviewer-rebuild` 公開 API へ移行済み |
| `/wakunnoshiori` | 版本和訓栞 | Prisma (PostgreSQL) | `Wakunnosiori_Entry` / `Wakunnosiori_Def` | データ層ファイル名は `db/wakunnosiori.ts`（`h` なし） |

## ユーザーロール

- `USER` — 一般登録ユーザー（公開データベース閲覧）
- `ADVANCED_USER` — 内部閲覧権限ユーザー（`/jiruisho-chushaku` 閲覧可）
- `ADMIN` — 管理者（`/admin/:path*`、`/api/users`、ユーザー CRUD、`/jiruisho-chushaku` 書き込み可）
