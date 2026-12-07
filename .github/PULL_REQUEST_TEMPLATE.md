## 变更目标

<!-- 用 1–3 句话说明本次变更要解决的问题或实现的功能；如涉及中大型需求，可附上 Feature Spec 链接 -->

## 风险分级（必选）

- [ ] 低风险（纯文档、静态文案、局部样式调整）
- [ ] 中风险（只读字典模块新增/改动、共享组件调整、依赖/配置变更）
- [ ] 高风险（触及认证 `nextauth` / `middleware.ts` / `auth-guard.ts`、写入型 Server Actions、`/api/**`、数据库 Schema / RLS）

> 若勾选“高风险”，请确认已按 `.agents/skills/audit-server-actions/SKILL.md` 完成权限与秘密信息审计并附带通过的自动化测试。

## 实跑验证证据（禁止仅口头描述）

<!-- 请贴上实际执行过的命令与通过结果摘要 -->

- [ ] `bun run lint`
- [ ] `bunx tsc --noEmit`
- [ ] `bun run test:run`（记录通过用例数：___）
- [ ] `bun run build`
- [ ] （如改动共享搜索/结果组件或新增字典模块）只读 Playwright E2E：`bunx playwright test ...`

## 文档、环境与记忆同步

- [ ] 如新增/修改环境变量，已同步 `.env.example`、`docs/DEPLOYMENT_AND_ENV.md` 及 `.github/workflows/ci.yml`
- [ ] 如新增字典模块或修改表结构/RLS，已同步 `AGENTS.md`、`docs/DATABASE_AND_RLS.md`、`.agents/memory/glossary.md`
- [ ] 如产生新的架构决策或踩坑记录，已按 `memory-curator` 同步至 `.agents/memory/`
- [ ] 确认无 `.env`、真实密码、Token 或未授权原始数据集文件被提交
