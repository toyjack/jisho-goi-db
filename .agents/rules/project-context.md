---
trigger: always_on
---

# Project Context & Quality Gates

- このリポジトリの単一情報源はルート直下の `AGENTS.md` です。開発コマンド・データソース構成・テスト方針は `AGENTS.md` を参照してください。
- Vitest の実行には必ず `bun run test:run` を使用し、裸の `bun test` は使わないでください。
- 認証・認可・書き込み系 Server Actions（`lib/nextauth-options.ts`、`lib/auth-guard.ts`、`middleware.ts`、`app/api/users/route.ts`、`app/admin/users/actions.ts`、`app/auth/register/actions.ts`、`app/jiruisho-chushaku/**actions.ts`）を変更した場合は、必ず自動テストと `bunx tsc --noEmit` の実行結果で検証してから完了としてください。
- 別エージェントへ作業を引き継ぐ際は `.agents/skills/handover/SKILL.md` に従い `.agents/memory/handover.md` を更新してください。
