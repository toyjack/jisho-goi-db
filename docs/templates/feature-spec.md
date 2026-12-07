# 轻量需求规格模板（Feature Spec）

> 在让 AI 开始实现中等以上需求（如新增古辞書模块、抽取共享组件、改造 API 或调整鉴权）前，建议先用本模板对齐 1 页纸边界，减少长对话漂移与返工。

## 1. 背景与目标（Goal）
- 要解决什么问题 / 服务哪类研究者或管理员场景？
- 成功的最小判定标准是什么？

## 2. 非目标（Non-Goals）
- 本轮明确**不做**的事情（避免 AI 顺手扩大改动范围）。

## 3. 数据源、模型与权限边界
- **涉及数据源**：[ ] 主库 Prisma (PostgreSQL) / [ ] 自建 Supabase / [ ] 外部 HDIC API / [ ] 纯静态 MDX
- **表结构 / RLS 变更**：是否需要新建表、索引或调整 RLS？（新公开表默认仅允许 `anon` `SELECT`）
- **访问权限要求**：[ ] 公开只读 / [ ] `ADVANCED_USER` + `ADMIN` / [ ] 仅 `ADMIN`
- **是否涉及写入型 Server Action 或 API 变更**：是 / 否（若为“是”，必须独立 `actions.ts` 并附带 Vitest 权限契约测试）

## 4. 界面与交互要点（日语 UI）
- 涉及路由：
- 关键日语术语与文案（如词头称谓：`見出語` / `見出し語` / `掲出字`）：
- 空结果与异常态表现：
- 是否需要 IIIF 图像查看器或 MDX 凡例（`content/manuals/<slug>.mdx`）：

## 5. 验证方式（Verification）
- 静态与单测：`bun run lint && bunx tsc --noEmit && bun run test:run && bun run build`
- E2E / 手工核对点（例如具体搜索关键词、预期记录 ID、详情页字段展示）：
