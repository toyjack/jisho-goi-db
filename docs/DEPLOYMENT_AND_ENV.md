# 部署、环境变量与排障运维手册（Deployment & Env Runbook）

> 本文档面向本地开发、GitHub Actions CI、Vercel 生产部署与离线数据导入场景，提供统一的环境变量矩阵、构建机制与常见故障排查路径。

---

## 一、环境变量完整矩阵

完整模板见根目录 [.env.example](../.env.example)。**严禁将真实 `.env` 或任何密钥/Token 提交至 Git 或写入 `.agents/memory/`**。

| 分组 | 变量名 | 本地开发 (`bun dev`) | GitHub Actions CI | Vercel 生产 | 导入脚本 / 工具 | 说明与风险提示 |
| --- | --- | :---: | :---: | :---: | :---: | --- |
| **主库 Prisma** | `DATABASE_URL` | 必填（当前指向生产库，**仅只读操作**） | 占位值即可（不连库） | 必填 | `prisma generate` 不连库；`migrate` 连库 | PostgreSQL 连接串 |
| **认证** | `NEXTAUTH_SECRET` | 必填 | 占位值 | **必填（务必确认已配置）** | — | JWT 签发与 `middleware.ts` 校验统一使用；代码保留 `?? process.env.SECRET` 旧兼容回退 |
| **认证** | `NEXTAUTH_URL` | 必填（`http://localhost:3000`） | 非必填 | Vercel 通常自动推导，自定义域名建议显式配置 | — | 回调 URL 基准 |
| **OAuth** | `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | 仅测试 Google 登录时必填 | 占位值 | 启用 Google 登录时必填 | — | NextAuth Google Provider |
| **自建 Supabase** | `NEXT_PUBLIC_SUPABASE_URL` | 必填（访问 `/racvyoxv-dev`, `/jiruisho10`） | 占位值 | 必填 | `scripts/import/jiruisho10.ts` | 推荐使用 `https://`（`http://` 会 308 跳转且丢失 `Authorization` 头） |
| **自建 Supabase** | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 必填 | 占位值 | 必填 | — | 仅允许只读 `SELECT`（受 RLS 约束） |
| **自建 Supabase** | `SUPABASE_DB_URL` | 无需 | 无需 | 无需 | `supabase:gen` 专用 | 仅用于生成 `lib/supabase/types.ts` |
| **自建 Supabase** | `SUPABASE_SERVICE_ROLE_KEY` | **不要配置到前端/不要在应用代码引用** | 无需 | **严禁放入运行时应用代码** | 仅 `scripts/import/*.ts` 建表/导入 | 绕过 RLS，最高权限密钥 |
| **外部 API** | `HDIC_API_BASE_URL` | 必填（访问 `/tsj-wakun`） | 占位值 | 必填（`https://hdic-app.kojisho.com`） | — | `lib/hdic-api/client.ts` |
| **缓存（闲置）** | `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | 可留空 | 无需 | 可留空 | — | `lib/redis.ts` 当前未被业务代码使用 |

---

## 二、构建、CI 与 Vercel 部署机制

### 1. 包管理器与构建命令
- 仓库统一使用 **Bun**（`bun.lock` + `package.json` 中的 `trustedDependencies` 控制原生依赖后安装脚本，包括 `@prisma/client`、`@prisma/engines`、`bcrypt`、`esbuild`、`prisma`、`supabase` 等）。
- **构建命令**：`bun run build`（等价于 `prisma generate && next build`）。
- **Vercel 注意事项**：
  - 根目录目前无 `vercel.json`，部署参数由 Vercel 控制台管理（纳入版本控制列在 [IMPROVEMENT_PLAN.md](./IMPROVEMENT_PLAN.md) P1）。
  - 升级依赖或调整 `trustedDependencies` 后，务必确认 Vercel 构建日志识别了 `bun.lock` 且成功完成 `prisma generate` 与 `next build`。

### 2. GitHub Actions CI（`.github/workflows/ci.yml`）
- 触发条件：push 到 `main` 与所有 Pull Request（同一分支并发自动取消旧运行）。
- 执行门禁（串行 4 关）：
  1. `bun run lint`
  2. `bunx tsc --noEmit`
  3. `bun run test:run`
  4. `bun run build`（注入安全占位环境变量，不连接真实数据库）
- **未在 CI 中运行的项**：Playwright E2E（`bun run test:e2e`）因依赖真实只读数据与外部服务，目前仅在本地按需执行。

---

## 三、常见故障排障 Runbook

| 现象 / 报错 | 常见原因 | 排查与解决步骤 |
| --- | --- | --- |
| Windows 执行 `bun run build` / `prisma generate` 报 `EPERM: operation not permitted, rename ... query_engine-windows.dll.node` | 后台仍有 `next dev` 或其他 Node/Bun 进程锁定了 Prisma 引擎 DLL | 停止运行中的开发服务器进程后重新执行 `bunx prisma generate` 或 `bun run build` |
| `next build` 报 `squoosh` WASM `RuntimeError: unreachable` | 在组件中用 ES 静态 `import` 导入了超大尺寸 PNG（未安装 `sharp`） | 改为字符串路径 `src="/images/..."` + 显式 `width`/`height`（参考 `components/landing/Shukai-2026.tsx`） |
| 访问 `/bunmei/results` 返回 500，日志含 `Error converting field "bunmei_id" of expected non-nullable type "String", found incompatible value of "null"` | 已知生产库脏数据问题（`BunmeiSetsuyoshu` 存在 `bunmei_id IS NULL` 的行） | 见 [DATABASE_AND_RLS.md](./DATABASE_AND_RLS.md) 与 [IMPROVEMENT_PLAN.md](./IMPROVEMENT_PLAN.md)；切勿在未确认数据来源前静默跳过 E2E 断言 |
| 访问 `/tsj-wakun/results` 或详情页报错或超时 | `HDIC_API_BASE_URL` 未配置、上游 `hdic-app.kojisho.com` 不可达或超过 3000ms 超时 | 检查 `.env` / Vercel 环境变量 `HDIC_API_BASE_URL`；手动请求 `${HDIC_API_BASE_URL}/api/v1/search?dataset=tsj&q=一` 验证上游状态 |
| 访问 `/jiruisho10` 或 `/racvyoxv-dev` 报错 `URL and Key are required` | 缺少 `NEXT_PUBLIC_SUPABASE_URL` 或 `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 对照 `.env.example` 补齐两项环境变量并重启服务 |
| 登录后访问 `/admin` 仍被重定向回登录页，或 `/api/users` 返回 401 | `NEXTAUTH_SECRET` 未配置或与历史 `SECRET` 不一致，导致 `next-auth/middleware` 无法解码 JWT | 确认本地与 Vercel 均配置了统一的 `NEXTAUTH_SECRET`（清空浏览器旧 cookie 后重新登录） |
| Windows PowerShell 执行 `bun run supabase:gen` 失败 | `package.json` 使用 POSIX 的 `source .env` 语法 | 改用 Git Bash/WSL，或在 PowerShell 手动加载 `$env:SUPABASE_DB_URL` 后执行 `supabase gen types`（命令见 [DATABASE_AND_RLS.md](./DATABASE_AND_RLS.md)） |
| 裸运行 `bun test` 报错找不到 Vitest API / jsdom | `bun test` 启动的是 Bun 内置测试运行器，不读取 `vitest.config.ts` | 始终使用 `bun run test:run`（单次）或 `bun run test`（监听） |
