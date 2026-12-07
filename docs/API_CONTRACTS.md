# API 与外部接口契约（API Contracts）

> 本文档逐一核查自 `app/api/**/route.ts` 与 `lib/hdic-api/client.ts`，记录本应用对外暴露的 REST API 以及依赖的外部接口契约与已知历史怪癖，防止 Vibe Coding 重构时发生静默破坏。

---

## 一、内部 REST API 总览（`app/api/`）

### 1. 认证与用户管理端点

| 方法与路径 | 源码文件 | 鉴权要求 | 请求参数 / 响应结构 | 约束与测试 |
| --- | --- | --- | --- | --- |
| `GET / POST /api/auth/[...nextauth]` | `app/api/auth/[...nextauth]/route.ts` | NextAuth 内部处理 | Credentials 与 Google OAuth 认证、JWT 会话签发（携带 `role`） | 严禁在 `lib/nextauth-options.ts` 打印 `credentials` 明文日志；密钥统一为 `NEXTAUTH_SECRET ?? SECRET` |
| `GET /api/users` | `app/api/users/route.ts` | **强鉴权**：未登录 `401`；非 `ADMIN` `403` | 返回 `Array<{ id, name, email, role }>`，**显式剥离 `password` 字段** | 由 `app/api/users/route.auth.test.ts` 保护（高危门禁） |

### 2. 公开字典只读端点（`/api/databases/`）

> 注意：以下端点全部为**公开只读 GET**，且**仅覆盖 5 个历史模块**（`hzwm`、`jiruisho-chushaku`、`jiruisho10`、`kwrs`、`racvyoxv-dev`、`tsj-wakun` 均无内部 REST 路由）。

| 方法与路径 | 源码文件 | 查询参数 / 路径参数 | 底层查询函数 | 响应特征与已知历史怪癖 |
| --- | --- | --- | --- | --- |
| `GET /api/databases` | `app/api/databases/route.ts` | 无 | 静态 JSON | 返回 `{ databases: { jiruisho, racvyoxv, wakunnoshiori, bunmeibon, gyokuhentaizen } }`。<br/>**历史误记提示（勿盲改前先确认外部调用方）**：`racvyoxv` 的值当前写为 `"万葉集"`（应为落葉集），`gyokuhentaizen` 写为 `"増続大広益回玉篇大全"`（回→会） |
| `GET /api/databases/bunmeibon` | `app/api/databases/bunmeibon/route.ts` | `entry`, `gokei`, `shouten`, `left_kun`, `def` | `bunmeibonFindMany` (`db/bunmeibon.ts`) | URL 参数名 `def` 映射到查询字段 `definition`；受线上 `bunmei_id = null` 脏数据影响可能抛 500 |
| `GET /api/databases/bunmeibon/[id]` | `app/api/databases/bunmeibon/[id]/route.ts` | `id` | `bunmeibonFindUnique` | 查无记录时返回 `NextResponse.error()`（非标准 404 JSON） |
| `GET /api/databases/gyokuhentaizen` | `app/api/databases/gyokuhentaizen/route.ts` | `entry`, `jion`, `wakun`, `radical`, `remain_strokes`, `maki`, `tyo` | `gyokuhentaizenFindMany` (`db/gyokuhentaizen.ts`) | **`entry` 为完全一致匹配**，非部分一致 |
| `GET /api/databases/gyokuhentaizen/[ghtz_id]` | `app/api/databases/gyokuhentaizen/[ghtz_id]/route.ts` | `ghtz_id` | `gyokuhentaizenFindOne` | 路径参数名为 `ghtz_id`（与其余路由的 `id` 不同）；查无记录时透传 `null` JSON |
| `GET /api/databases/jiruisho` | `app/api/databases/jiruisho/route.ts` | `entry`, `definition`, `char_count`, `hen`, `bu`, `onkun`（另读取但未传递：`gokei_search_original`, `gokei_search_current`） | `jiruishoFindmany` (`db/jiruisho.ts`) | **已知遗留**：`route.ts:8-9` 解析了 `gokei_search_original` / `gokei_search_current`，但调用 `jiruishoFindmany` 时未传入这两个字段 |
| `GET /api/databases/jiruisho/[id]` | `app/api/databases/jiruisho/[id]/route.ts` | `id` | `jiruishoFindOne` | 透传单条 JSON |
| `GET /api/databases/racvyoxv/[id]` | `app/api/databases/racvyoxv/[id]/route.ts` | `id` | `racvyoxvFindOne` (`db/racvyoxv.ts`) | **无集合列表接口**（仅有按 `id` 单条查询） |
| `GET /api/databases/wakunnoshiori` | `app/api/databases/wakunnoshiori/route.ts` | `entry`, `definitions` | `wakunnoshioriFindMany` (`db/wakunnosiori.ts`) | 注意文件名 `db/wakunnosiori.ts` 不含 `h`，但路由拼写含 `h` |
| `GET /api/databases/wakunnoshiori/[id]` | `app/api/databases/wakunnoshiori/[id]/route.ts` | `id` | `wakunnoshioriFindOne` | 透传单条 JSON（含关联释义） |

---

## 二、内部 Server Actions 契约（全部 `"use server"` 入口）

全仓库共 **4 个** `"use server"` 文件（任何新增写入型或敏感读取型 Server Action 必须遵循同样的独立文件与守卫规范）：

| 文件路径 | 暴露动作类型 | 服务端权限门禁 | 对应自动化测试 |
| --- | --- | --- | --- |
| `app/admin/users/actions.ts` | 管理员用户增删改查 | 每项写操作首行强制 `requireAdmin()`；更新用户时若密码为空字符串则删除该字段避免覆盖哈希 | `app/admin/users/actions.auth.test.ts` |
| `app/auth/register/actions.ts` | 公开用户注册 | 公开访问；强校验必填项与邮箱去重，**始终强制写入 `role: "USER"`** | `app/auth/register/actions.test.ts` |
| `app/jiruisho-chushaku/actions.ts` | 色葉字類抄注釈读写 | 读取动作强制 `requireAdvancedUserOrAdmin()`；写入/更新动作强制 `requireAdmin()` | `app/jiruisho-chushaku/actions.auth.test.ts` |
| `app/jiruisho-chushaku/create/actions.ts` | 新建色葉字類抄注釈 | 强制 `requireAdmin()` | `app/jiruisho-chushaku/actions.auth.test.ts` |

---

## 三、外部依赖接口：HDIC API（`/tsj-wakun` 专用）

- **服务来源**：`toyjack/hdicviewer-rebuild` 公开 API（生产默认地址：`https://hdic-app.kojisho.com`，经由环境变量 `HDIC_API_BASE_URL` 配置）。
- **客户端封装**：`lib/hdic-api/client.ts`（超时 `REQUEST_TIMEOUT_MS = 3000` ms，`cache: "no-store"`，非 JSON 响应转友好错误，非 2xx 抛出 `HdicApiError` 携带 RFC-7807 风格 `ApiV1Problem`）。
- **使用端点**：
  1. `GET /api/v1/search`（`searchHdic`）
     - 参数：`dataset`（必填，本模块传 `"tsj"`）、`q`（**必填**，空串会报错）、`match`（`exact | prefix | contains`）、`characterMode`（`literal | variants`，异体字展开仅 TSJ 支持）、`field`（`all | headword | definition | reading`）、`entryType`、`charCount`、`kanaCount`、`posCategory`、`limit`、`cursor`。
     - 响应：`ApiV1CollectionEnvelope<HdicSearchHit>`（含 `data[]`、`meta`、`links`、`page: { nextCursor, hasMore, total?, estimatedTotal? }`）。
  2. `GET /api/v1/datasets/:datasetId/records/:recordId`（`getHdicRecord`）
     - 响应：`ApiV1Envelope<T>`。
- **业务适配注意事项**（见 `db/tsj_wakun.ts` 与 `docs/TSJ_WAKUN_DEV_PLAN.md`）：
  - 和訓检索需在查询前做平假名归一化；
  - 详情页路由为条目粒度的 `/tsj-wakun/[recordId]`（而非旧版 `wakunId`）；
  - 返回数据中 `nikkokuId` 可能包含字面量字符串 `"N/A"`，渲染外部链接前必须过滤。

---

## 四、修改 API 时的变更原则

1. **禁止未经确认破坏已有公开 JSON 字段名或类型**；若要修复 `/api/databases/route.ts` 的历史错别字或 `/api/databases/jiruisho` 漏传参数，请先与维护者确认是否有外部脚本依赖旧值。
2. **新增或修改任意带鉴权的 API / Server Action**，必须同步补充或更新 Vitest 权限契约测试，并执行 `bun run test:run && bunx tsc --noEmit` 验证通过。
3. **新增只读字典 API（若需要）**，应明确 404 返回 `{ error: "..." }`（status `404`）而非 `NextResponse.error()`，并同步登记到本文档。
