---
name: handover
description: Prepare a structured cross-agent handover snapshot in .agents/memory/handover.md and update durable memory before switching between AI coding agents (Antigravity, Claude Code, Codex, Cursor) or pausing a long-running task.
---

# Cross-Agent Handover

## Goal
- Antigravity / Claude Code / Codex / Cursor の間で作業を引き継ぐ際に、文脈・変更状況・検証結果・残課題を欠落なく共有し、次のエージェントが最短手順で再開できるようにする。

## Procedure
1. **客観的な作業ツリーを確認する**
   - `git branch --show-current`、`git status --short`、`git log -n 5 --oneline` を実行し、現在のブランチ・未コミット変更・直近コミットを把握する。
2. **長期メモリを先に更新する**
   - 今回得た再利用可能な決定事項・地雷・用語があれば、`.agents/skills/memory-curator/SKILL.md` に従って `.agents/memory/{decisions,pitfalls,glossary}.md` に反映する。
3. **`.agents/memory/handover.md` を最新スナップショットで上書きする**
   - 以下の必須項目を漏れなく記載する：
     - **ステータス**：途中引き継ぎなら `in_progress`、区切り完了なら `idle`
     - **最終更新**：日付と引き継ぎ元のエージェント名
     - **目的**：何のための作業か
     - **現在のブランチと作業ツリー**：ブランチ名、基準コミット、変更・新規ファイル一覧
     - **完了したこと**：ファイル単位の変更点と、実際に実行した検証コマンドの結果（未実行のものは未実行と明記）
     - **未解決・ブロッカー**：残課題・未確認事項・理由
     - **次の一手（別 Agent での最短再開手順）**：次のエージェントが最初に実行すべき 1〜3 手順
     - **更新したメモリ**：`.agents/memory/` のどのファイルを更新したか
4. **ユーザーへ引き継ぎ要約を提示する**
   - 秘密情報（`.env` の値・トークン等）が含まれていないことを確認したうえで、チャットに簡潔な引き継ぎサマリーを返す。

## Resuming From a Handover (Incoming Agent)
- `.agents/memory/handover.md` のステータスが `in_progress` の場合：
  1. `git status --short` で作業ツリーがスナップショットと一致しているか確認する。
  2. ズレがあればユーザーに確認してから作業を再開する。
  3. 引き継いだタスクを完了したら、ステータスを `idle` に更新する。
