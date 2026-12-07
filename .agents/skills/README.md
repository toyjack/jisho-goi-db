# Project-Specific Skills (`.agents/skills/`)

このディレクトリは `jisho-goi-db` 専用の再利用可能な AI スキルを配置する**正規の単一場所**です。

## マルチエージェント互換性

| Agent | 検出方法 |
| --- | --- |
| **Antigravity** | `.agents/skills/*/SKILL.md` を自動検出 |
| **Codex** | `.agents/skills/*/SKILL.md` を自動検出 |
| **Cursor** | `.agents/skills/*/SKILL.md` を自動検出（`.cursor/rules/project.mdc` からも参照） |
| **Claude Code** | `CLAUDE.md`（`@AGENTS.md`）の案内により、該当タスク時に `.agents/skills/<name>/SKILL.md` を直接参照 |

> Windows 環境での Git symlink トラブルや二重管理によるドリフトを避けるため、スキル本体は `.agents/skills/` に 1 つだけ置きます。

## 現在のスキル一覧

| スキル名 | パス | 用途 |
| --- | --- | --- |
| `memory-curator` | [memory-curator/SKILL.md](./memory-curator/SKILL.md) | 決定事項・地雷・用語を `.agents/memory/` に整理して蓄積する |
| `handover` | [handover/SKILL.md](./handover/SKILL.md) | 別エージェントへの切り替え・作業中断時に `.agents/memory/handover.md` と長期記憶を更新して引き継ぐ |
| `add-dictionary-dataset` | [add-dictionary-dataset/SKILL.md](./add-dictionary-dataset/SKILL.md) | `datasets/README.md` に沿った新辞書モジュール追加（凡例整理 → データソース選定・RLS → 取り込み → `db/` & `app/` → E2E 契約・ドキュメント同期） |
| `audit-server-actions` | [audit-server-actions/SKILL.md](./audit-server-actions/SKILL.md) | 全 `"use server"`・API ルート・`middleware.ts`・認証設定の権限抜け・秘密漏洩監査と契約テスト点検 |
| `release-preflight` | [release-preflight/SKILL.md](./release-preflight/SKILL.md) | マージ・本番デプロイ前の lint / 型 / テスト / ビルド / 環境変数 / RLS 確認チェックリスト |

## 新規スキルの追加方針

プロジェクト固有の反復作業が増えたら、以下の最小テンプレートで `.agents/skills/<kebab-case-name>/SKILL.md` を追加し、上の表へ追記します。

新しいスキルは `.agents/skills/<kebab-case-name>/SKILL.md` に作成し、先頭に YAML frontmatter を必ず含めます：

```markdown
---
name: <kebab-case-name>
description: <いつ・何のためにこのスキルを使うかを 1〜2 文で明記>
---

# <Skill Title>

## Goal
- ...

## Procedure
1. ...
2. ...

## Verification
- 実行すべきコマンドと期待結果
```
