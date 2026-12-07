# jisho-goi-db 文档中心（`docs/`）

> 本文件是仓库深层工程文档的总地图。
> 全局规范、命令与测试红线的单一事实源仍在根目录 [AGENTS.md](../AGENTS.md)；跨会话记忆与踩坑索引在 [.agents/memory/MEMORY.md](../.agents/memory/MEMORY.md)。

## 一、核心工程文档（按需阅读）

| 文档 | 内容摘要 | 何时必读 | 何时必须同步更新 |
| --- | --- | --- | --- |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | 全站三数据源拓扑、全部 `app/` 路由职责、新数据集选型决策树、MDX 内容管线、IIIF 图像管线与鉴权层次 | 接手陌生模块、新增页面/字典、规划架构重构前 | 新增/移除路由、变更数据源拓扑、改动 IIIF 或鉴权链路时 |
| [DATABASE_AND_RLS.md](./DATABASE_AND_RLS.md) | 主库 PostgreSQL（Prisma 11 模型）与自建 Supabase 运维红线、RLS 策略清册、`0_init` MySQL 历史背景、`Bunmei` 脏数据状态 | 修改 `prisma/schema.prisma`、编写 SQL 迁移、操作 Supabase/数据导入前 | 增改表结构、更新 RLS 策略、重建迁移历史或清理脏数据时 |
| [API_CONTRACTS.md](./API_CONTRACTS.md) | 全部 12 个 `app/api/**` 路由与外部 HDIC API（`/api/v1`）的参数、鉴权、响应格式与历史怪癖 | 修改任意 `route.ts`、调整 `db/*.ts` 查询参数或排查外部 API 集成时 | 新增/修改 API 路由、变更查询参数或外部接口升级时 |
| [UI_AND_MODULE_CONVENTIONS.md](./UI_AND_MODULE_CONVENTIONS.md) | 日语 UI 词库、DaisyUI v3 主题与组件规范、三段式模块骨架、共享组件、`data-testid` 契约、`next/image` 约束 | 新增或修改前端页面、抽取通用搜索/表格组件、编写 Playwright 断言前 | 调整共享组件 Props、确立新的 `data-testid` 约定或主题变更时 |
| [DEPLOYMENT_AND_ENV.md](./DEPLOYMENT_AND_ENV.md) | 4 组环境变量在不同环境的必填矩阵、Vercel + Bun 构建机制、Windows 排障与线上故障 Runbook | 配置本地 `.env`、调整 Vercel/CI 环境变量、排查构建或线上 500 时 | 新增环境变量、修改构建脚本或更新部署平台配置时 |

## 二、规划与测试文档

| 文档 | 内容摘要 |
| --- | --- |
| [IMPROVEMENT_PLAN.md](./IMPROVEMENT_PLAN.md) | 中长期工程改善清单（P1–P4 及已知高优先级 Bug 追踪） |
| [TESTING_PLAN.md](./TESTING_PLAN.md) | Vibe Coding 测试哲学、Vitest 单测清单、Playwright 参数化 E2E 契约测试计划 |
| [UPDATES_2025-2026.md](./UPDATES_2025-2026.md) | 2025–2026 年阶段性更新记录 |

## 三、模板与数据集接入文档

| 文档 | 内容摘要 |
| --- | --- |
| [templates/feature-spec.md](./templates/feature-spec.md) | 1 页纸 Vibe Coding 轻量需求规格模板（开发中等以上需求前对齐边界） |
| [datasets/README.md](../datasets/README.md) | 新古辞書数据集的目录约定与接入说明 |
| [datasets/template.md](../datasets/template.md) | `datasets/<slug>/README.md` 资料与字段映射模板 |
| [.github/PULL_REQUEST_TEMPLATE.md](../.github/PULL_REQUEST_TEMPLATE.md) | PR 自证清单模板（风险分级、验证命令与文档同步） |

## 四、专项研究与迁移案例

| 文档 | 内容摘要 |
| --- | --- |
| [TSJ_WAKUN_DEV_PLAN.md](./TSJ_WAKUN_DEV_PLAN.md) | 新撰字鏡和訓（`/tsj-wakun`）从 Supabase 迁移至外部 HDIC API 的开发方案 |
| [TSJ_WAKUN_API_MIGRATION_CASE_STUDY.md](./TSJ_WAKUN_API_MIGRATION_CASE_STUDY.md) | `Tsj-Wakun` API 迁移案例复盘 |
| [TSJ_CONFERENCE_ABSTRACT.md](./TSJ_CONFERENCE_ABSTRACT.md) | 学会发表摘要稿 |

## 五、相关 AI 协作与可执行 Skills

- 规范总入口：[AGENTS.md](../AGENTS.md)
- 长期记忆索引：[.agents/memory/MEMORY.md](../.agents/memory/MEMORY.md)
- 项目级 Skills 目录：[.agents/skills/README.md](../.agents/skills/README.md)（含 `memory-curator`、`handover`、`add-dictionary-dataset`、`audit-server-actions`、`release-preflight`）
