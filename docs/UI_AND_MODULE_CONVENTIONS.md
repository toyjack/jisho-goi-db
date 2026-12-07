# UI 与数据库模块开发规范（UI & Module Conventions）

> 本文档为 Vibe Coding 跨会话前端开发提供统一约束，确保新建古辞書模块与共享组件改写时，日语界面风格、DaisyUI 主题、页面骨架与 E2E 测试钩子保持一致。

---

## 一、语言与日语文案规范

1. **界面一律使用自然日语**（参见根目录 `AGENTS.md`）。禁止在用户可见 UI、按钮、空状态、错误提示中混入中文或未本地化的英文占位符。
2. **标准日语文案词库（优先复用以下措辞，避免同义词漂移）**：

| 场景 | 推荐日语文案 | 参考实现 |
| --- | --- | --- |
| 检索结果标题 | `検索結果：{count}件` | `app/jiruisho10/results/page.tsx` |
| 检索按钮 | `検索` | 各模块 `*Form.tsx` |
| 零结果提示 | `該当する見出語はありません。` 或 `該当するデータはありません。` | `app/jiruisho10/results/page.tsx` |
| 检索异常提示 | `検索中にエラーが発生しました: {message}`（使用 `alert alert-error`） | `app/jiruisho10/results/page.tsx` |
| 分页按钮 | `前へ` / `{page} / {lastPage}` / `次へ` | `app/jiruisho10/results/page.tsx` |
| 空字段占位 | `（空欄）` 或 `—` | `app/jiruisho10/results/page.tsx` |
| 返回按钮 | `戻る`（复用 `components/ui/BackButton.tsx`） | `components/ui/BackButton.tsx` |
| 试作版提示徽章 | 复用 `components/ui/Shikouban.tsx` | `components/ui/Shikouban.tsx` |
| 鉴权拒绝提示 | `この操作には管理者権限が必要です` / `この操作には閲覧権限が必要です` | `lib/auth-guard.ts` |

> 注意古辞書学界术语差异：不同典籍对“词头”的称谓不同（如 `見出し語` / `見出語` / `掲出字` / `見出し`），应**忠实遵循该典籍的凡例（`content/manuals/<slug>.mdx`）**，不可强行改名。

---

## 二、样式体系与 DaisyUI 主题

- **技术栈**：TailwindCSS 3 + **DaisyUI v3**（`daisyui@^3.9.4`）+ `@tailwindcss/typography`（用于 MDX 凡例排版）。
- **自定义主题 `mytheme`**（定义于 `tailwind.config.js`）：
  - `primary: "#F2E96D"`
  - `secondary: "#D9C896"`
  - `accent: "#A69472"`
  - `neutral: "#514859"`
  - `base-100: "#F2F2EB"`
  - `error: "#f26d6d"`
  - 暗色备用主题：`"dracula"`（`darkMode: "class"`）。
- **样式原则**：
  - 优先使用 DaisyUI 语义类（`btn`, `btn-primary`, `btn-sm`, `table`, `input input-bordered`, `select select-bordered`, `alert alert-info`, `alert alert-error`, `divider`, `kbd`, `link link-primary`），避免硬编码与 `mytheme` 冲突的裸颜色。
  - 长表格必须包在 `overflow-x-auto` 容器中，保证窄屏不撑破布局。

---

## 三、数据库模块标准三段式骨架

新建古辞書模块（`app/<slug>/`）默认采用与 [app/jiruisho10/](../app/jiruisho10/) 一致的清晰结构：

```text
app/<slug>/
├── layout.tsx          # 模块外壳：标题、试作版标记（如适用）、检索表单（注意：含 useSearchParams 的客户端表单必须用 <Suspense> 包裹）
├── page.tsx            # 渲染凡例 MDX（import Manual from "@/content/manuals/<slug>.mdx"）
├── <Slug>Form.tsx      # "use client" 检索表单，提交跳转至 /<slug>/results?<params>
├── results/
│   └── page.tsx        # Server Component：解析 searchParams → 调用 db/<slug>.ts → 展示件数/空状态/表格/分页
└── [id]/               # 或 [recordId]/（外部 API 条目型）
    └── page.tsx        # Server Component：按主键读取单条详情，可选挂载 components/iiif/Viewer.tsx
```

### 关键工程约束
1. **Suspense 边界**：如果 `layout.tsx` 挂载的客户端表单使用了 `useSearchParams()`，**必须用 `<Suspense>` 包裹**，否则 `next build` 会报 CSR bailout 失败（曾发生在 `racvyoxv-dev`）。
2. **数据抓取无旧缓存**：对于会离线重新导入的数据源（如自建 Supabase `jiruisho10` 或外部 HDIC API），查询请求需使用 `cache: "no-store"`，防止重导后看到陈旧缓存。
3. **禁止直接 `import` 巨型静态 PNG**：`next.config.js` 虽设了 `images.unoptimized: true`，但静态 `import foo from "@/public/images/huge.png"` 仍会在 `next build` 阶段触发 `squoosh` WASM 解析元数据，在无 `sharp` 环境下遇到超大 PNG（如海报图）会以 `RuntimeError: unreachable` 崩溃。**务必使用字符串路径 `src="/images/..."` 并显式声明 `width` / `height`**。

---

## 四、共享组件复用现状与注意事项

| 组件路径 | 用途 | 已知注意事项 |
| --- | --- | --- |
| `components/common/GenericResultsTable.tsx` | 通用结果表格雏形（支持 `text` / `link` / `button` 与自定义 `render`） | 新建简单列表页优先评估复用；修改其 DOM 结构前务必跑 Playwright 契约测试 |
| `components/common/TextInput.tsx` | 集成 `react-hook-form` 的文本输入框 | **历史拼写警告**：prop 名为 `labelLeftUppon` / `labelRightUppon`（保留拼写勿随意重命名，否则会破坏已有调用方） |
| `components/common/Select.tsx` | 集成 `react-hook-form` 的下拉框 | 同上，prop 为 `labelLeftUppon` / `labelRightUppon` |
| `components/iiif/Viewer.tsx` | 客户端 OpenSeadragon IIIF 查看器 | 需确保 Manifest 域名已在 `next.config.js` 的 `images.remotePatterns` 白名单中（或支持 CORS） |
| `components/mdx/*` | MDX 凡例/说明排版组件 | 凡例文件统一放 `content/manuals/<slug>.mdx`，通过 `prose` 排版类包裹 |

---

## 五、E2E 契约与 `data-testid` 推荐约定

Playwright 参数化契约测试（`tests/e2e/database-modules.spec.ts` + `tests/e2e/database-modules.contract.ts`）通过以下结构断言守护全站模块不静默损坏：

1. **当前既有契约要求（所有只读模块必须满足）**：
   - 结果列表渲染在标准 `<table><tbody><tr>...</tr></tbody></table>` 中，每行包含指向详情页的 `<a href="/<slug>/<id>">`；
   - 无结果时渲染友好空状态提示，页面 `body` 不包含未捕获的 `Error` 或 500 堆栈；
   - 详情页包含明确的日语见出语/条目字段标签，且内容非空。
2. **新模块与重构推荐 `data-testid` 命名**（逐步落实时保持统一，避免样式重构打碎选择器）：
   - 检索表单：`data-testid="search-form"`
   - 结果列表行：`data-testid="result-row"`
   - 详情页链接：`data-testid="result-detail-link"`
   - 空结果容器：`data-testid="empty-results"`
   - 详情主字段：`data-testid="detail-entry"`、`data-testid="detail-definition"`
