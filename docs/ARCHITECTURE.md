# 全站架构与数据流全景（Architecture）

> 本文档基于当前仓库源码整理，帮助开发者与 AI Agent 快速理解 `jisho-goi-db` 的三数据源拓扑、全部页面路由、内容/图像管线与鉴权边界。

## 一、系统总体架构（三数据源并存拓扑）

本应用是面向日本古辞書与语料库的 Next.js 14（App Router）全栈应用，目前在运行时并存**三类数据源**与**三类外部图像源**：

```mermaid
flowchart TB
    User["浏览器 / 研究者"] --> NextApp["Next.js 14 App Router<br/>React 18 + Tailwind + DaisyUI"]

    subgraph AuthLayer["认证与权限层"]
        MW["middleware.ts<br/>拦截 /admin/:path*"]
        NextAuth["NextAuth.js (JWT + role)<br/>lib/nextauth-options.ts"]
        Guard["lib/auth-guard.ts<br/>requireAdmin / requireAdvancedUserOrAdmin"]
    end

    NextApp --> AuthLayer

    subgraph DataSources["三类数据来源"]
        PrismaDB[("主库 PostgreSQL<br/>Prisma ORM (lib/prisma.ts)<br/>8 个生产模块 + User/Account")]
        SelfSupa[("自建 Supabase<br/>supabase.kojisho.com<br/>/racvyoxv-dev, /jiruisho10")]
        HdicAPI["外部 HDIC REST API<br/>hdic-app.kojisho.com/api/v1<br/>/tsj-wakun"]
    end

    NextApp -->|"db/*.ts"| PrismaDB
    NextApp -->|"lib/supabase/server.ts<br/>或 db/jiruisho10.ts"| SelfSupa
    NextApp -->|"lib/hdic-api/client.ts"| HdicAPI

    subgraph ContentMedia["静态内容与图像管线"]
        MDX["content/ (MDX)<br/>manuals / news / articles"]
        IIIF["OpenSeadragon + getTiles()<br/>Waseda / NDL / S3 IIIF Manifest"]
    end

    NextApp --> MDX
    NextApp --> IIIF
```

### 新古辞書数据集选型决策树

当收到新古辞書数据集准备接入时，按以下原则确定数据源归属（参见 [datasets/README.md](../datasets/README.md)）：

1. **是否已由外部 `hdicviewer-rebuild` 后端托管？**
   - 是 → 走外部 HDIC REST API（参考 `lib/hdic-api/client.ts` 与 `db/tsj_wakun.ts`）。
2. **是否处于“試作プロトタイプ（原型验证 / 字段尚未定稿 / 仅含部分篇目）”阶段？**
   - 是 → 优先放入自建 Supabase（参考 `datasets/jiruisho10/README.md`、`supabase/migrations/20261207000000_jiruisho10.sql`、`db/jiruisho10.ts`），开启只读 RLS，避免污染主库 Prisma schema。
3. **是否已定稿并需要与主站稳定模型或关系表（如注释表）协同？**
   - 是 → 纳入主库 PostgreSQL + Prisma（`prisma/schema.prisma` + `db/<slug>.ts`）。

---

## 二、全站路由地图（全部 18 个 `app/` 一级目录）

### 1. 古辞書数据库模块（11 个路由）

完整字段与术语映射参见 [.agents/memory/glossary.md](../.agents/memory/glossary.md) 与 [AGENTS.md](../AGENTS.md)。

| 路由 | 日语名称 | 数据源 | 页面模式 | 特殊说明 |
| --- | --- | --- | --- | --- |
| `/bunmei` | 文明本節用集 | Prisma (`BunmeiSetsuyoshu`) | `page` → `results` → `[id]` | 存在已知生产脏数据问题（见 [DATABASE_AND_RLS.md](./DATABASE_AND_RLS.md)） |
| `/gyokuhentaizen` | 増続大広益会玉篇大全 | Prisma (`Gyokuhentaizen`) | `page` → `results` → `[id]` | `entry` 为**完全一致**查询；含 IIIF 图像查看器 |
| `/hzwm` | 本草和名 | Prisma (`Hzwm`) | `page` → `results` → `[id]` | 公开只读 |
| `/jiruisho` | 色葉字類抄（三巻本） | Prisma (`Jiruisho`) | `page` → `results` → `[id]` | 含 IIIF 图像；与 `JiruishoChushaku` 1:1 关联 |
| `/jiruisho-chushaku` | 色葉字類抄注釈 | Prisma (`JiruishoChushaku`) | 含查看/检索/创建/编辑 | **受限模块**：读需 `ADVANCED_USER`/`ADMIN`，写需 `ADMIN` |
| `/jiruisho10` | 十巻本『伊呂波字類抄』 | 自建 Supabase (`public.jiruisho10`) | `page` → `results` → `[id]` | 试作原型（伊篇 2,261 行），未挂入顶部正式菜单 |
| `/kwrs` | 古活字版和名類聚抄 | Prisma (`Wamyouruijyusho`) | `page` → `results` → `[id]` | 路由 slug `kwrs` ≠ 模型名 `Wamyouruijyusho`；含 IIIF |
| `/racvyoxv` | 落葉集 | Prisma (`Racvyoxv`) | `page` → `results` → `[id]` | 正式生产版 |
| `/racvyoxv-dev` | 落葉集（試行版） | 自建 Supabase (`racvyoxv-dev`) | `page` → `results` → `[id]` | 实验版（技术债待收敛，见 [IMPROVEMENT_PLAN.md](./IMPROVEMENT_PLAN.md)） |
| `/tsj-wakun` | 新撰字鏡和訓 | 外部 HDIC API (`dataset=tsj`) | `page` → `results` → `[recordId]` | 详情主键为条目级 `recordId`；`/search` 要求 `q` 非空 |
| `/wakunnoshiori` | 版本和訓栞 | Prisma (`Wakunnosiori_Entry` / `_Def`) | `page` → `results` → `[id]` | 数据层文件名为 `db/wakunnosiori.ts`（无 `h`）；含 IIIF |

> 注意：首页/导航栏显示的正式数据库列表由 [constants/db-menu.ts](../constants/db-menu.ts) 与 [constants/nav-menu.ts](../constants/nav-menu.ts) 控制。目前 `jiruisho10`、`racvyoxv-dev`、`tsj-wakun` 的导航可见性与其余 8 个模块存在差异，新增正式模块时务必检查 `constants/db-menu.ts`。

### 2. 非数据库功能与内容路由（7 个目录）

| 路由目录 | 职责 | 权限控制 | 关键文件 |
| --- | --- | --- | --- |
| `/admin` | 管理后台（仪表盘、用户 CRUD、数据/凡例/新闻管理入口） | `middleware.ts` 拦截 `/admin/:path*` + `app/admin/users/actions.ts` 强制 `requireAdmin()` | `app/admin/layout.tsx`, `app/admin/users/actions.ts` |
| `/auth` | 登录与公开注册页面 | 公开；注册动作强制写死 `role: "USER"` 并校验重复邮箱 | `app/auth/login/page.tsx`, `app/auth/register/actions.ts` |
| `/user` | 登录用户个人资料与密码页（`/user/profile/*`） | 登录用户会话 | `app/user/profile/layout.tsx` |
| `/api` | 内部 REST API 与 NextAuth 端点 | `/api/users` 强制 `ADMIN`；`/api/databases/*` 公开只读 | 详见 [API_CONTRACTS.md](./API_CONTRACTS.md) |
| `/gallery` | 原本图像画廊页 | 公开 | `app/gallery/page.tsx` |
| `/news` | 历史公告列表与详情展示 | 公开 | `app/news/page.tsx`, `app/news/NewsListPanel.tsx` |
| `/references` | 项目相关论文与文献列表 | 公开 | `app/references/page.tsx` |

---

## 三、目录分层与代码职责

| 目录 | 职责边界 | 注意事项 |
| --- | --- | --- |
| `app/` | App Router 页面、布局、Route Handlers 与 Server Actions | 写入型/敏感 Server Action 必须抽离到独立 `actions.ts`，禁止内联写在 `page.tsx` |
| `db/` | 数据访问层（按模块拆分，隔离 Prisma / Supabase / HDIC 查询） | `db/manuals.ts` 当前为空文件（历史残留）；`db/jiruisho10.ts` 使用无 Cookie 的纯只读 `@supabase/supabase-js` 客户端 |
| `lib/` | 基础设施客户端与纯逻辑工具（Prisma 单例、NextAuth 配置、权限守卫、Supabase 客户端、HDIC API 客户端、IIIF 瓦片解析、数据解析器） | `lib/redis.ts`（Upstash Redis）目前未被业务代码调用 |
| `components/` | 复用 UI 组件：`common/`（表单输入、表格、页头页脚）、`iiif/`（OpenSeadragon 封装）、`landing/`（首页与学会区块）、`mdx/`（MDX 渲染块）、`ui/`（按钮与徽章） | `components/tina/` 为历史 TinaCMS 遗留目录 |
| `constants/` | 菜单配置（`db-menu.ts`, `nav-menu.ts`, `adminRoute.ts`, `profileRoute.ts`）与古辞書常量表（`gyokuhentaizen_maki_tyo.ts`, `kwrs-manifest.ts`, `radicalList.ts`） | 修改导航或新增正式字典时需同步检查 |
| `content/` | MDX 静态内容（`manuals/*.mdx`、`news/*.mdx`、`articles/*.mdx`） | 通过 `@next/mdx` 在 `next.config.js` 中作为模块直接导入渲染 |
| `datasets/` | 新数据集的凡例、字段映射说明与本地 `incoming/` 原始文件（gitignored） | 不可将未确认再分发许可的原始数据提交到 Git |
| `scripts/import/` | 一次性或幂等数据导入脚本（当前含 `jiruisho10.ts`） | 被 `tsconfig.json` `exclude` 排除，可用 `bun scripts/import/...` 直接执行 |
| `supabase/migrations/` | 自建 Supabase 的表结构、索引与 RLS SQL 脚本 | 变更后需同步更新 [DATABASE_AND_RLS.md](./DATABASE_AND_RLS.md) |
| `tests/e2e/` | Playwright 冒烟测试与参数化数据库模块契约测试 | 仅执行只读断言（因本地 `.env` 直连生产库） |

---

## 四、专项子系统管线

### 1. MDX 内容管线
- 配置：`next.config.js` 启用 `@next/mdx` 并将 `pageExtensions` 扩展为 `['ts', 'tsx', 'js', 'jsx', 'md', 'mdx']`，配合根目录 `mdx-components.tsx` 与 `components/mdx/` 下的自定义组件（`Alert`、`CCLicense`、`ContentBlock`、`Divider`、`MembersList`、`SiteDescription`）。
- 凡例存放：每个字典模块的说明/凡例放在 `content/manuals/<slug>.mdx`（现有 8 份：`bunmei`, `gyokuhentaizen`, `hzwm`, `jiruisho`, `jiruisho10`, `kwrs`, `racvyoxv`, `wakunnoshiori`），由对应模块的 `app/<slug>/page.tsx` 直接静态 `import` 渲染。

### 2. IIIF 图像查看管线
- 入口组件：`components/iiif/Viewer.tsx`（`"use client"`）接收 `manifestUrl`、`page`、`className`，在客户端通过 `lib/getTiles.ts` 拉取 IIIF Presentation API v2 Manifest JSON，提取 `sequences[].canvases[].images[].resource.service["@id"] + "/info.json"` 后交给 `components/iiif/Osd.tsx`（OpenSeadragon）渲染。
- 允许的远程图像域名（配置于 `next.config.js` `images.remotePatterns`）：
  - `archive.wul.waseda.ac.jp`（早稻田大学古典籍综合数据库）
  - `dl.ndl.go.jp`（日本国立国会图书馆数字收藏）
  - `jisho-goi.s3.ap-northeast-1.amazonaws.com`（项目自有 S3 存储桶）

### 3. 三层鉴权防线
1. **边缘/路由层**：`middleware.ts` 使用 `next-auth/middleware` 拦截 `/admin/:path*`。
2. **RSC 页面与布局层**：受限模块（如 `app/jiruisho-chushaku/layout.tsx` 与子页面）在服务端校验会话角色（`isAdvancedOrAdmin`）。
3. **动作与接口层（硬底线）**：
   - 全部写入型/管理员 Server Actions 首行调用 `requireAdmin()`（`lib/auth-guard.ts`）；
   - 内部只读 Server Actions 首行调用 `requireAdvancedUserOrAdmin()`；
   - `/api/users` 通过 `getToken({ req, secret: process.env.NEXTAUTH_SECRET ?? process.env.SECRET })` 校验 `401` / `403`；
   - **铁律**：绝不单独依赖 `layout.tsx` 或隐藏 UI 按钮来保护 Server Actions（Next.js 允许直接 POST 调用 Server Action，且 `layout.tsx` 与 `page.tsx` 并行渲染）。
