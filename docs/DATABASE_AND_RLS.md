# 数据库 Schema、迁移与 RLS 策略手册（Database & RLS）

> 本文档汇总本仓库涉及的两套 PostgreSQL 数据库（主库 Prisma + 自建 Supabase）的表清册、RLS 状态、历史迁移陷阱与安全操作红线。
> **核心铁律：当前本地 `.env` 的 `DATABASE_URL` 指向生产数据库，仓库尚无独立测试库；禁止对生产库执行破坏性迁移、清表或写入型 E2E 测试。**

---

## 一、双数据库实例分工

| 实例 | 用途 | 运行时连接方式 | 环境变量 | 变更/迁移入口 |
| --- | --- | --- | --- | --- |
| **主库 PostgreSQL** | 8 个正式字典模块、注释模块、`User` / `Account` | Prisma Client (`lib/prisma.ts`)，直连 DB | `DATABASE_URL` | `prisma/schema.prisma`（详见第三节迁移注意事项） |
| **自建 Supabase**（`https://supabase.kojisho.com`） | 试作原型模块（`/racvyoxv-dev`、`/jiruisho10`） | `/racvyoxv-dev` 用 `@supabase/ssr`（`lib/supabase/server.ts`）；`/jiruisho10` 用无 Cookie 纯客户端（`db/jiruisho10.ts`） | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_DB_URL`（仅类型生成）, `SUPABASE_SERVICE_ROLE_KEY`（仅导入脚本） | `supabase/migrations/*.sql` + API Gateway（`/pg/query`）或 Supabase Studio SQL Editor |

> **自建 Supabase 网络特性**：5432 / 6543 数据库端口不对外开放（见 `datasets/jiruisho10/README.md`），因此建表与批量导入均通过 API 网关完成；且 `http://` 访问会被 308 重定向到 `https://` 并丢失 `Authorization` 头，导入脚本必须先解析最终 HTTPS Origin。

---

## 二、数据模型清册与 RLS 策略登记表

### 1. 主库 Prisma 模型（11 个模型，见 `prisma/schema.prisma`）

`prisma/schema.prisma` 中除 `Hzwm` 外，其余 **10 个模型**均带有 Prisma introspection 生成的注释：
`/// This model contains row level security and requires additional setup for migrations.`

这说明这些表在数据库/托管平台侧启用了 RLS（策略定义未保存在本仓库的迁移文件中）。Prisma 通过服务端 `DATABASE_URL` 连接（通常为高权限 DB 角色，可能绕过 RLS），但任何经 PostgREST/Supabase 客户端的访问均受 RLS 约束。

| Prisma 模型 | 主键类型 | 关联 / 特殊约束 | 对应路由 | Schema RLS 标记 | 线上 RLS 策略明细（来源与规则） |
| --- | --- | --- | --- | :---: | --- |
| `Hzwm` | `id: String` | 无 | `/hzwm` | 无标记 | 待核对（建议确认是否允许 anon 只读或仅 Prisma 访问） |
| `Account` | `id: String` | OAuth 账号关联（`userId`, `provider`） | NextAuth 内部 | 有 RLS 标记 | **待从数据库/控制台核对补充**（敏感表：严禁 `anon` 读写） |
| `User` | `id: String` | 含 `password` 哈希与 `role` 字段 | `/admin/users`, `/auth/*`, `/api/users` | 有 RLS 标记 | **待从数据库/控制台核对补充**（敏感表：严禁 `anon` 读写） |
| `BunmeiSetsuyoshu` | `id: BigInt` | `bunmei_id String @unique`（**线上存在 `null` 脏数据**） | `/bunmei` | 有 RLS 标记 | **待从数据库/控制台核对补充** |
| `Gyokuhentaizen` | `id: BigInt` | `ghtz_id String @unique` | `/gyokuhentaizen` | 有 RLS 标记 | **待从数据库/控制台核对补充** |
| `Jiruisho` | `id: BigInt` | 1:1 关联 `JiruishoChushaku?` | `/jiruisho` | 有 RLS 标记 | **待从数据库/控制台核对补充** |
| `JiruishoChushaku` | `id: BigInt` | `jiruisho_id BigInt @unique` → `Jiruisho.id` | `/jiruisho-chushaku` | 有 RLS 标记 | **待从数据库/控制台核对补充**（内部受限表：严禁 `anon` 直接读写） |
| `Racvyoxv` | `id: String` | 含 8 组 `nikkoku*_entry/url` | `/racvyoxv` | 有 RLS 标记 | **待从数据库/控制台核对补充** |
| `Wakunnosiori_Entry` | `id: BigInt` | 1:N 关联 `Wakunnosiori_Def[]` | `/wakunnoshiori` | 有 RLS 标记 | **待从数据库/控制台核对补充** |
| `Wakunnosiori_Def` | `id: BigInt` | `@@index([entry_id])` → `Wakunnosiori_Entry.id` | `/wakunnoshiori` | 有 RLS 标记 | **待从数据库/控制台核对补充** |
| `Wamyouruijyusho` | `id: BigInt` | 路由 slug 为 `/kwrs` | `/kwrs` | 有 RLS 标记 | **待从数据库/控制台核对补充** |

> [!NOTE]
> 上表中标注“待从数据库/控制台核对补充”的项，表示仓库源码中无法直接核实具体 SQL Policy。后续在数据库侧运行如下只读 SQL 后，可将结果回填至上表（切勿靠猜测填写）：
> ```sql
> SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
> FROM pg_policies
> WHERE schemaname = 'public'
> ORDER BY tablename, policyname;
> ```

### 2. 自建 Supabase 表（受控于 `supabase/migrations/` 与 `lib/supabase/types.ts`）

| 表名 | 对应路由 | SQL 迁移来源 | 索引 | RLS 策略（已验证） |
| --- | --- | --- | --- | --- |
| `public.jiruisho10` | `/jiruisho10` | `supabase/migrations/20261207000000_jiruisho10.sql` | `jiruisho10_midashi_trgm`（`pg_trgm` GIN） | **已开启 RLS**：`revoke all` from `anon, authenticated`；仅授予 `select` + 策略 `jiruisho10_public_read (for select using true)`；`service_role` 仅在导入脚本中用于写入（2026-12-07 已实测 `POST`/`PATCH`/`DELETE` 返回 401/42501） |
| `public.racvyoxv-dev` | `/racvyoxv-dev` | 早期控制台手工建表（仓库无对应 SQL 迁移） | 待核对 | **待从自建 Supabase 控制台核对补充**（建议确认 `anon` 仅允许 `SELECT`） |

---

## 三、历史遗留与已知数据隐患

1. **`prisma/migrations/0_init/migration.sql` 为旧 MySQL 语法**
   - 早期项目曾使用 MySQL（PlanetScale 风格），`0_init/migration.sql` 保留了反引号表名、`ENUM`、`utf8mb4` 字符集语法，而 `prisma/schema.prisma` 当前声明 `provider = "postgresql"`。
   - **后果**：在全新 PostgreSQL 实例上直接执行 `prisma migrate deploy` 会失败。重放或搭建独立测试库前，需按 [IMPROVEMENT_PLAN.md](./IMPROVEMENT_PLAN.md) P2 计划基于线上真实 PostgreSQL schema 重建 baseline 迁移。
2. **`relationMode = "prisma"`**
   - 声明于 `prisma/schema.prisma:8`，源于 MySQL/PlanetScale 时代在应用层模拟外键。当前已切至 PostgreSQL，数据库层不强制外键约束（修改或删除关联表记录如 `Jiruisho` / `JiruishoChushaku`、`Wakunnosiori_Entry` / `_Def` 时需格外小心）。
3. **`BunmeiSetsuyoshu` 生产脏数据（高优先级未解 Bug）**
   - `prisma/schema.prisma:33` 声明 `bunmei_id String @unique`（非空），但生产库至少存在一条 `bunmei_id IS NULL` 的记录，导致 `/bunmei/results` 命中该行时 Prisma 抛 `PrismaClientKnownRequestError` 并返回 500。
   - 详情与修复前置确认见 [IMPROVEMENT_PLAN.md](./IMPROVEMENT_PLAN.md) 与 [TESTING_PLAN.md](./TESTING_PLAN.md)。
4. **常用模糊搜索字段缺少索引**
   - 主库中 `BunmeiSetsuyoshu`、`Gyokuhentaizen`、`Jiruisho`、`Racvyoxv` 的高频搜索列（`entry`、`definition`、`bu` 等）在 schema 中未定义索引；自建 Supabase 的 `jiruisho10` 已采用 `pg_trgm` GIN 索引作为新表范例。
5. **类型生成脚本的 Windows 兼容性**
   - `package.json` 的 `supabase:gen` 使用 `source .env`（POSIX 语法），Windows PowerShell 无法直接运行；请在 Git Bash/WSL 中执行，或先在 PowerShell 注入 `$env:SUPABASE_DB_URL` 后执行：
     ```powershell
     supabase gen types typescript --db-url "$env:SUPABASE_DB_URL" --schema public | Out-File -Encoding utf8 lib/supabase/types.ts
     ```

---

## 四、AI 与开发者操作数据库的红线

- **禁止**在未获用户明确指令且未确认指向非生产库的情况下运行 `prisma migrate reset`、`prisma db push --force-reset` 或任意批量 `DELETE`/`UPDATE` SQL。
- **禁止**在应用运行时代码（`app/`、`components/`、`db/`、`lib/`）中引用 `SUPABASE_SERVICE_ROLE_KEY`——该密钥只允许出现在 `scripts/import/` 离线脚本中。
- **必须**在修改 `prisma/schema.prisma` 后运行 `bunx prisma generate`（Windows 下若遇 `query_engine-windows.dll.node` `EPERM` 错误，先关闭正在运行的 `next dev` 再重试）。
- **必须**为任何新公开字典表（尤其是自建 Supabase 表）默认开启 RLS 并显式撤销 `anon` / `authenticated` 的 `INSERT`/`UPDATE`/`DELETE` 权限，参照 `supabase/migrations/20261207000000_jiruisho10.sql` 并在导入后实测权限拒绝。
