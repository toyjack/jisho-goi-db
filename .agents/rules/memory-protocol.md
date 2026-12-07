---
trigger: always_on
---

# Memory Protocol

- 作業開始時に必ず `.agents/memory/MEMORY.md` を読み、今回のタスクに関係する前提と地雷を短く列挙してから計画を作ってください。
- `.agents/memory/handover.md` が `in_progress` の場合、内容と `git status --short` を確認してから作業を引き継いでください。
- 作業完了時に、今回得た再利用可能な知見を `.agents/memory/` に追記してください。
- `MEMORY.md` は索引として保ち、詳細は `decisions.md` / `pitfalls.md` / `glossary.md` / `handover.md` に書いてください。
- 推測は決定事項として保存しないでください。根拠としてファイルパスかコマンド、またはコミットハッシュを添えてください。
