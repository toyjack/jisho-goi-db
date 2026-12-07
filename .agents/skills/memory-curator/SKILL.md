---
name: memory-curator
description: Update durable project memory under .agents/memory (MEMORY.md, decisions.md, pitfalls.md, glossary.md). Use when the user asks to remember decisions, prevent recurrence, record domain terms, or curate repository conventions across Antigravity, Claude Code, Codex, and Cursor.
---

# Memory Curator

## Goal
- プロジェクトの再利用可能な知見を `.agents/memory/` に整理して蓄積し、どの AI エージェントから再開しても同じ前提と地雷を共有できる状態を保つ。

## Instructions
1. `.agents/memory/MEMORY.md` を読み、今回のタスクに関係する項目と重複の有無を確認する。
2. 確認済みの変更や学びがあれば該当ファイルに追記する：
   - アーキテクチャ・運用上の決定事項 → `.agents/memory/decisions.md`
   - 再発防止・環境制約・実装の地雷 → `.agents/memory/pitfalls.md`
   - 辞書モジュール名・データソース・ロール定義 → `.agents/memory/glossary.md`
3. `.agents/memory/MEMORY.md` は索引専用として保ち、新規カテゴリファイルを作った場合のみリンクを追加する。
4. 推測・未検証の仮説は書かない。必ず根拠（ファイルパス、実行コマンド、またはコミットハッシュ）を添える。
5. シークレット・実パスワード・トークン・個人情報は絶対に書き込まない。

## Output Format
- 箇条書き
- 1 行 1 要点
- なぜ必要か＋根拠（パス／コマンド／コミット）を同じ行に簡潔に添える
