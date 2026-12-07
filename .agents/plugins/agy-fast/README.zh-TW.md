<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-light.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/logo-dark.svg" />
  <img src="assets/logo.svg" alt="agy-fast logo" width="80" />
</picture>

# agy-fast

**面向 Google Antigravity 的合規延遲、Token 額度與工具呼叫加速外掛**

[![版本](https://img.shields.io/github/v/tag/INK-Q/agy-fast?label=version&sort=semver&style=flat-square&color=38BDF8&labelColor=0F172A)](CHANGELOG.md)
[![npm](https://img.shields.io/npm/v/agy-fast?style=flat-square&logo=npm&logoColor=white&color=CB3837&labelColor=0F172A)](https://www.npmjs.com/package/agy-fast)
[![GitHub Stars](https://img.shields.io/github/stars/INK-Q/agy-fast?style=flat-square&color=FACC15&labelColor=0F172A)](https://github.com/INK-Q/agy-fast/stargazers)
[![Node.js >= 20](https://img.shields.io/badge/node-%3E%3D20-22C55E?style=flat-square&logo=node.js&logoColor=white&labelColor=0F172A)](#快速開始)
[![零執行階段依賴](https://img.shields.io/badge/runtime%20deps-0-38BDF8?style=flat-square&labelColor=0F172A)](#工作原理)
[![支援平台](https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-64748B?style=flat-square&labelColor=0F172A)](#快速開始)
[![MIT 協議](https://img.shields.io/badge/license-MIT-22C55E?style=flat-square&labelColor=0F172A)](LICENSE)
[![Glama MCP Server](https://glama.ai/mcp/servers/INK-Q/agy-fast/badges/score.svg)](https://glama.ai/mcp/servers/INK-Q/agy-fast)
[![HOL Guard Verified](https://img.shields.io/endpoint?url=https%3A%2F%2Fhol.org%2Fapi%2Fregistry%2Fbadges%2Fplugin%3Fslug%3Dink-q%252Fagy-fast%26metric%3Dscore&style=flat-square&labelColor=0F172A)](https://hol.org/registry/plugins/ink-q%2Fagy-fast?utm_source=hol_marketplace&utm_medium=plugins_badge&utm_campaign=plugins&utm_content=ink-q%2Fagy-fast&ref=plugin-author-5dc88d78)
[![Qoder Dev Pass 贊助](https://img.shields.io/badge/sponsored%20by-Qoder%20Dev%20Pass-22C55E?style=flat-square&labelColor=0F172A&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNGRkZGRkYiIHN0cm9rZT0iI0ZGRkZGRiIgc3Ryb2tlLXdpZHRoPSIwLjYiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGQ9Ik0xMi4yIDEuN0wxOS44IDUuN0wyMC41IDYuMkwyMS41IDcuMUwyMi4xIDguNEwyMi40IDkuMUwyMi41IDEwLjdMMjIuNSAyMC4yTDIyLjUgMjAuOEwyMi4zIDIxLjNMMjIgMjEuN0wyMS41IDIyLjFMMjEgMjIuM0wyMC41IDIyLjRMMjAgMjIuNEwxOC4xIDIxLjZMMTYuOCAyMi4zTDE1IDIyLjdMMTMuNyAyMi44TDEyLjQgMjIuNUwxMS43IDIyLjJMMy44IDE4LjFMMi45IDE3LjNMMi4xIDE2LjFMMS43IDE1LjNMMS41IDE0LjRMMS41IDEzLjRMMS41IDkuMkwxLjcgOC4xTDIgN0wyLjUgNi4xTDMuMiA0LjlMNC4xIDMuOEw1IDNMNi4xIDIuM0w3LjIgMS44TDguNyAxLjNMOS45IDEuMkwxMSAxLjNaTTEyLjMgMjAuOEwxMi45IDIxLjFMMTMuNCAyMS4yTDE0LjcgMjEuM0wxNi40IDIwLjhMMTggMjBMMTguNCAyMC4xTDIwLjIgMjAuOUwyMC41IDIwLjlMMjEgMjAuNUwyMSAyMC4yTDIxIDEwLjdMMjAuOSA5LjVMMjAuNiA4LjVMMjAgNy43TDE5LjEgN0wxOC4yIDYuN0wxNy4yIDYuN0wxNi4zIDYuOEwxNC44IDcuM0wxNC44IDEwLjhMMTQuNiAxMkwxNC4yIDEzLjJMMTMuNSAxNC41TDEyLjcgMTUuNkwxMS42IDE2LjdMMTAuNSAxNy41TDEwLjYgMTguNkwxMSAxOS41TDExLjUgMjAuM1pNOS4zIDE5LjNMOSAxNy44TDkgMTMuNkw5LjMgMTJMOS44IDEwLjRMMTAuOSA4LjdMMTEuNiA3LjhMMTIuMyA3LjJMMTMuMSA2LjZMMTQgNi4xTDE0LjggNS43TDE1LjkgNS40TDExLjQgM0wxMC44IDIuOEwxMC4xIDIuN0w5IDIuOEw3LjUgMy4zTDYuNCAzLjhMNS4zIDQuN0w0LjQgNS44TDMuNiA3LjFMMy4yIDguNEwzIDkuN0wzIDE0LjFMMy4xIDE0LjhMMy40IDE1LjRMMy43IDE1LjlMNC4yIDE2LjRMNC43IDE2LjhaTTEwLjUgMTUuN0wxMS4zIDE0LjlMMTIgMTQuMUwxMi41IDEzLjJMMTIuOSAxMi4zTDEzLjIgMTEuNEwxMy4zIDEwLjdMMTMuMyA4LjNMMTIuNiA5TDExLjkgOS45TDExLjQgMTAuN0wxMC45IDExLjZMMTAuNyAxMi41TDEwLjUgMTMuNFoiLz48L3N2Zz4%3D)](https://qoder.com/zh/open-source-activity)

<p>
  <a href="https://trendshift.io/repositories/369092?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-369092" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/369092/daily?language=TypeScript" alt="INK-Q%2Fagy-fast | Trendshift" width="250" height="55"/></a>
  <a href="https://trendshift.io/repositories/369092?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-369092" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/369092/weekly?language=TypeScript" alt="INK-Q%2Fagy-fast | Trendshift" width="250" height="55"/></a>
</p>

[English](README.md) · [簡體中文](README.zh-CN.md) · 繁體中文 · [日本語](README.ja.md) · [快速開始](#快速開始) · [實測資料](#實測資料) · [MCP 工具](#5-個核心-mcp-工具) · [效能分析報告](docs/ANALYSIS_REPORT.zh-CN.md) · [安全審批分析](docs/SAFETY_MONITOR_ANALYSIS.zh-CN.md) · [更新日誌](CHANGELOG.md)

</div>

<br />

**`agy-fast`** 是一款面向 **Google Antigravity**（CLI `agy`、Desktop 2.0 與 IDE）的零依賴、合規本機 [MCP](https://modelcontextprotocol.io/) 加速外掛。它透過單次本機呼叫合併高頻程式碼搜尋、多語言符號大綱擷取、跨檔案原子編輯與並行建置／測試，並在工作階段啟動時注入 `<50 ms` 的工作區快照，顯著降低任務耗時、Token 折算額度與上傳流量——僅基於官方擴充介面運作，不修改用戶端程式，也不繞過 Antigravity 的內建安全驗證。

| 每 10 次操作所需的模型回合數 | 綜合折算 Token 額度 | 工具回傳的上傳位元組 | 磁碟寫入溢出與用戶端侵入 |
| :---: | :---: | :---: | :---: |
| **-33.7%**<br><sub>`≥150k` 長上下文 `-38.2%` · 子代理 `-58.8%`</sub> | **-31.5%**<br><sub>`≥150k` 長上下文 `-36.5%` · 子代理 `-54.0%`</sub> | **-39.7%**<br><sub>未命中快取新增輸入 `-53.7%`</sub> | **0**<br><sub>`≤8.8 KB` 硬上限 · 零用戶端補丁</sub> |

<p align="center">
  <img src="assets/demo-before-after-zh.gif" alt="agy-fast 加速前後多檔案任務實測比較：6 輪 48.2s 降至 2 輪 14.1s，零磁碟溢寫" width="100%" />
</p>

## 快速開始

**環境要求：Node.js >= 20**（無需執行 `npm install`，儲存庫已附帶未混淆的零依賴單一檔案 ESM 產物 `dist/*.mjs`）。可選安裝 [`ripgrep` (`rg`)](https://github.com/BurntSushi/ripgrep) 進一步加速程式碼搜尋（未安裝時自動回退至純 Node.js 並行遍歷）。

### 一行指令安裝（推薦）

自動將必要執行檔案安裝至 `~/.gemini/config/plugins/agy-fast`，若本機存在 `agy` CLI 則自動執行嚴格驗證與啟用，並完成 MCP 與 `SessionStart` 即時自檢：

**macOS / Linux：**
```bash
curl -fsSL https://raw.githubusercontent.com/INK-Q/agy-fast/main/install.sh | sh
```

**Windows（PowerShell）：**
```powershell
irm https://raw.githubusercontent.com/INK-Q/agy-fast/main/install.ps1 | iex
```

**跨平台通用（透過 npm / `npx`）：**
```bash
npx -y agy-fast install
```

> [!TIP]
> **Desktop 2.0 / IDE 啟用提示：** 開啟 Antigravity 側邊欄的 **Customizations → Installed**，確認 `agy-fast` 已處於開啟狀態，然後開啟一個**新工作階段**即可啟用啟動快照鉤子與 MCP 工具。
>
> **以無需審批模式啟動 `agy` CLI（可選）：** 如果希望在 CLI 中連續呼叫 `agy-fast` 等工具而不必每次手動確認審批，可使用官方參數啟動：
>
> ```bash
> agy --dangerously-skip-permissions
> ```
>
> *（該參數會自動批准所有工具權限請求且不再彈窗詢問，建議僅在受信任的程式碼儲存庫中使用，或配合 `--sandbox` 一起啟用。）*

### 更新方式（預設手動更新）

> [!IMPORTANT]
> **預設處於手動更新（僅 `notify` 提醒）模式：** `agy-fast` 會在背景檢查新版本並在有更新時顯示一行提醒，**不會**在未經允許的情況下靜默覆寫你的本機檔案。

- **隨時手動更新：**
  ```bash
  node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs update
  # 或透過 npx：
  npx -y agy-fast update
  ```
- **開啟背景自動更新：**
  ```bash
  node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs config --auto-update auto
  # 或透過 npx：
  npx -y agy-fast config --auto-update auto
  ```
  *（開啟自動更新後，替換前仍會先完成 `SHA256SUMS.txt` 校驗與 MCP 即時冒煙驗證，再原子切換。隨時可用 `--auto-update notify` 切回僅提醒，或用 `--auto-update off` 關閉更新檢查。）*

<details>
<summary>更多安裝方式（<code>npx</code> 獨立 MCP 服務、本機複製、直接複製至外掛目錄、<code>agy</code> 官方 CLI、按專案團隊共享、讓 Antigravity 自動安裝）</summary>

#### 獨立純 MCP 服務（任意標準 MCP 用戶端）
`agy-fast` 以 Antigravity 為一等公民（完整外掛含 `SessionStart` 鉤子、`rules/AGENTS.md` 與自動更新）；其他標準 MCP 用戶端也可透過 `npx` 直接掛載純 MCP Stdio 服務：

```json
{
  "mcpServers": {
    "agy-fast": {
      "command": "npx",
      "args": ["-y", "agy-fast", "mcp"]
    }
  }
}
```

可選參數：傳入 `"--tools", "batch_search,quick_outline,run_checks"` 按需暴露工具子集，傳入 `"--schema-compat=minimal"` 配合嚴格 JSON Schema 子集宿主，或執行 `npx -y agy-fast mcp-config --rules` 輸出宿主無關的精簡路由規則。

#### 本機複製安裝（跨平台通用）
```bash
git clone https://github.com/INK-Q/agy-fast.git
cd agy-fast
node scripts/install.mjs install
```

#### 直接複製到 Antigravity 外掛目錄（無需腳本）
Antigravity 會自動發現 `~/.gemini/config/plugins/` 下的外掛：

```bash
# macOS / Linux
git clone https://github.com/INK-Q/agy-fast.git ~/.gemini/config/plugins/agy-fast
```

```powershell
# Windows (PowerShell)
git clone https://github.com/INK-Q/agy-fast.git "$env:USERPROFILE\.gemini\config\plugins\agy-fast"
```

#### 使用 `agy` 官方 CLI 安裝
```bash
agy plugin install /path/to/agy-fast
agy plugin enable agy-fast
```

#### 按專案安裝（適合團隊儲存庫共享）
僅安裝到指定程式碼儲存庫的 `.agents/plugins/agy-fast`：
```bash
node scripts/install.mjs install --project /path/to/your-repo
```

#### 直接讓 Antigravity 自動安裝
將以下指令直接傳送給 Antigravity：
```text
請將 https://github.com/INK-Q/agy-fast.git 複製到 ~/.gemini/config/plugins/agy-fast，執行 `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs doctor` 驗證可用性，並啟用 agy-fast 外掛。
```

</details>

## 工作原理

基於 **55 個真實 Antigravity 工作階段**（**8,446 輪模型呼叫**、**17,302 次工具呼叫**、**55.25 小時**純單 Agent 活躍時間，詳見脫敏報告 [docs/ANALYSIS_REPORT.zh-CN.md](docs/ANALYSIS_REPORT.zh-CN.md)）的定量分析，任務慢的根因通常並非模型解碼速度，而是 4 項結構性開銷：

| 實測效能瓶頸 | 定量開銷 | `agy-fast` 的解決方案 |
| :--- | :--- | :--- |
| **每輪固定首字等待（TTFT）** | 中位數 `~6.1 秒`（佔中位數輪次約 `79%`；`68.1%` 輪次輸出 `<700` tokens） | 單次 MCP 呼叫平均打包 **4.89** 個邏輯操作（子代理達 **5.95×**），大幅削減無效往返輪次（每輪 `~6–8 秒`） |
| **工具序列驗證與細粒度拆分** | `52.5%` 的 `edit_file` 是同輪同檔案拆分；`46.3%` 的 `run_command` 是唯讀搜尋（中位數 `~2.0 秒` vs 本機 `rg` `2.1 ms`） | 在本機常駐 Stdio MCP 中一次合併最多 20 條搜尋、50 個檔案編輯 + `verify` 或 12 條並行檢查指令 |
| **工作階段冷啟動探索耗時** | 前 3 輪平均花費 **49.2 秒**檢查目錄結構、git 狀態與腳本 | `SessionStart` 鉤子僅在啟動時執行一次（`~35–50 ms`），注入 `≤1.5 KB` 精簡工作區快照 |
| **上下文膨脹與快取失效** | `read_file` 佔工具回傳體積的 **81.9%**；`>60 秒` 間隔使快取失效比例從 `1.4%` 飆升至 `15.9%–93.8%` | 先擷取符號大綱再並行精確讀取、全工具維持 `≤8.8 KB` UTF-8 內聯上限（杜絕 `output.txt` 磁碟溢寫）並隔離多模態截圖 |

### 混合執行架構

`agy-fast` 不會取代原本就極快的內建讀取，而是將「批次合併型操作」交給本機 MCP，同時把小檔案與已知行段直接路由給本機白名單內建 `read_file`（`~7 ms`、單次 `46 KB` 內聯、無需遠端驗證）：

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/architecture-zh-light.svg" />
    <img alt="agy-fast 混合執行架構圖" src="assets/architecture-zh-light.svg" width="100%" />
  </picture>
</p>

### 外掛組成

| 模組 | 檔案路徑 | 作用 |
| :--- | :--- | :--- |
| **原生外掛清單** | [`plugin.json`](plugin.json) | 符合官方規範的中繼資料，通過 `agy plugin validate --strict` 零警告驗證 |
| **本機常駐 MCP 服務** | [`mcp_config.json`](mcp_config.json) → [`dist/mcp-server.mjs`](dist/mcp-server.mjs) | 在本機常駐執行，在 `agy-fast_fast` 下以急載入（`"eager": true`）暴露 5 個強型別合併工具 |
| **工作階段啟動快照鉤子** | [`hooks.json`](hooks.json) → [`dist/session-start.mjs`](dist/session-start.mjs) | 僅在 `SessionStart` 執行一次（`~35–50 ms`，內建 `250 ms` 掃描熔斷與系統/使用者目錄黑名單），注入 `≤1.5 KB` 專案/Git/目錄快照 |
| **工具路由與衛生規則** | [`rules/AGENTS.md`](rules/AGENTS.md) | 約 `6.3 KB` 精簡路由規則，內聯參數簽名（支援自訂 `rules/AGENTS.local.md`，需帶 `trigger: always_on` frontmatter，更新與重新安裝自動保留） |
| **背景更新檢查器** | [`dist/updater.mjs`](dist/updater.mjs) | 4 小時分離式背景檢查（**預設僅 `notify` 提醒**，按需顯式開啟 `auto` 並先執行暫存 MCP 冒煙驗證再原子替換） |
| **離線基準測試工具** | [`dist/benchmark.mjs`](dist/benchmark.mjs) | 本機解析 `transcript.jsonl` 並輸出單次指標或前後 A/B 比較 |

## 實測資料

基於連續 **10 天脫敏真實編碼軌跡** 統計（**14 場基線主工作階段 / 5,771 輪** vs. **7 場啟用 `agy-fast` 主工作階段 / 901 輪**，以及 **104 場基線 vs. 4 場外掛子代理工作階段**；已剝離全部儲存庫名、路徑與工作階段標識），`agy-fast` 單次呼叫平均打包 **4.89 個邏輯操作**（子代理達 **5.95×**）：

| 核心指標 *（按「單位有效操作」正規化）* | 主工作階段 · 基線 | 主工作階段 · `agy-fast` | 變化 | `≥150k` 長上下文主工作階段 | 子代理 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **每 10 操作所需模型輪次** | 5.23 輪 | **3.47 輪** | **-33.7%** | **-38.2%** | **-58.8%** |
| **每 10 操作上行請求數** *（LLM + 遠端驗證）* | 9.82 次 | **6.05 次** | **-38.4%** | **-42.6%** | **-62.0%** |
| **Prompt Cache 命中率** *（失效尖峰佔比）* | 89.6% *(7.5%)* | **94.0%** *(4.8%)* | **+4.4 pp** | **95.0%** *(3.3%)* | 92.4% *(2.8%)* |
| **每操作全價新增輸入（未命中快取）** | 10,413 tok | **4,822 tok** | **-53.7%** | **-61.5%** | **-51.3%** |
| **每操作綜合折算額度** *（權重 1 : 0.1 : 5）* | 22,458 eq | **15,387 eq** | **-31.5%** | **-36.5%** | **-54.0%** |
| **每操作工具回傳的上傳位元組** *（本機實測）* | 5.06 KB | **3.05 KB** | **-39.7%** | **-42.6%** | **-13.3%** |
| **每操作增量新增文字上傳** *（增量同步口徑）* | 35.6 KB | **16.5 KB** | **-53.7%** | **-61.6%** | **-51.3%** |
| **每操作全量歷史文字上傳** *（無狀態重傳估算）* | 342.2 KB | **276.2 KB** | **-19.3%** | **-21.9%** | **-58.9%** |

**`v0.2.x` 生產實測亮點：**
- **連續 134 次 MCP 呼叫 `0` 次磁碟溢寫**：所有工具輸出均限制在 `≤8.8 KB` UTF-8 內嵌上限內，徹底消除輸出寫入檔案 `output.txt` 帶來的二次讀取損耗。
- **有效吞吐 `+75%`（`35.1 → 61.5 tok/s`），`>60s` 嚴重卡頓從 `31.2%` 降至 `7.4%`**：在同一場跨版本長工作階段前後對照（99 輪 vs. 374 輪）中，啟用多模態隔離規則後主編碼工作階段載入截圖數降至 `0`，避開 `>180k` 上下文多模態 TTFT 懸崖。
- **`0` 次懶載入 Schema 盲讀**：在 [`rules/AGENTS.md`](rules/AGENTS.md) 內聯緊湊 Schema，跳過額外讀取 `mcp/agy-fast_fast/*.json` 的輪次。

<details>
<summary>統計口徑、多權重敏感性驗證與固定 Prompt 開銷說明</summary>

- **邏輯操作正規化**：1 次含 5 個查詢的 `batch_search` 計 5 個操作，1 次含 6 處 hunk + `verify` 的 `apply_edits` 計 7 個操作，內建 `read_file`/`edit_file`/`run_command` 計 1 個操作，確保按「同等實際工作量」公平比較。
- **多權重敏感性驗證**：標準權重（未快取輸入 `1.0` : 快取讀 `0.1` : 輸出 `5.0`）下主工作階段省 **31.5%**（`≥150k` 長上下文省 **36.5%**）；換用保守快取折扣（`1 : 0.25 : 4` → **-25.8%**）或高輸出權重（`1 : 0.1 : 8` → **-29.4%**）結論一致。
- **固定 Prompt 開銷**：`rules/AGENTS.md`（`~6.3 KB`）+ 5 個急載入工具 Schema（`~5.2 KB`）+ `SessionStart` 快照（`≤1.5 KB`）每工作階段合計增加 **~3k tokens**（第 2 輪起命中快取，每輪約 `300` eq tokens）；只要省掉 **1 次多餘輪次**（`~44k` eq tokens）或 1 次大檔案盲讀即可回本 **10 倍以上**。

</details>

<details>
<summary>Prompt Cache 前綴對齊實測（628 工作階段 / 27,423 連續輪次，含圖+文並行與多模態對照）</summary>

基於本機 **628 場脫敏真實工作階段** 中 **27,423 輪連續對話**（同模型、非壓縮、輪次間隔 `≤60s`、上輪上下文 `≥10k`；**前綴對齊率** = `sum(cache_read_tokens) / sum(上輪總上下文)`）：

| 場景分類（`gap ≤ 60s`，非壓縮） | 樣本輪數 (`n`) | **前綴對齊率** | 快取命中率 | `≥95%` 對齊 | 部分斷檔 (`<90%`) | 歸零失效 (`0%`) | 回應耗時 P50 / P90 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **啟用 `agy-fast` · 全部連續輪次** | 7,247 | **99.1%** | 96.8% | 95.7% | **0.4%** | **0.5%** | 14.0s / 65.0s |
| **未啟用 `agy-fast` · 全部連續輪次** | 20,176 | **97.9%** | 95.2% | 73.8% | **5.1%** | **1.1%** | 10.0s / 34.0s |
| 啟用 `agy-fast` · 純文字 | 6,227 | **99.1%** | 96.8% | 98.4% | 0.4% | 0.6% | 14.0s / 64.0s |
| 未啟用 `agy-fast` · 純文字 | 14,739 | **98.2%** | 95.3% | 82.8% | 6.5% | 0.9% | 9.0s / 30.0s |
| **啟用 `agy-fast` · 圖+文並行輪次** | **74** | **100.0%** | 91.1% | **100.0%** | **0.0%** | **0.0%** | 17.0s / 125.0s |
| **未啟用 `agy-fast` · 圖+文並行輪次** | **190** | **97.6%** | 93.9% | 96.3% | 0.5% | 2.1% | 23.0s / 64.0s |
| 啟用 `agy-fast` · 進圖後後續輪（`<150k` / `≥150k`） | 258 / 528 | **99.4% / 99.5%** | 92.3% / 98.3% | 91.9% / 99.6% | 1.6% / 0.0% | 0.0% / 0.4% | 19.0s / 20.0s *(P50)* |
| 未啟用 `agy-fast` · 進圖後後續輪（`<150k` / `≥150k`） | 2,083 / 2,953 | **97.3% / 97.2%** | 92.1% / 95.7% | 93.6% / 97.0% | 2.0% / 0.8% | 1.5% / 1.8% | 12.0s / 15.0s *(P50)* |

- **無 MCP 引入的前綴失配**：固定 `tools/list` 順序 + 僅在 `USER_INPUT` 之後觸發一次的 `SessionStart` 快照，使工作階段內前綴對齊率保持在 **99.1%–100.0%**，即便同輪並行呼叫 `read_file(圖片)` 與文字工具也不會打斷前綴對齊。
- **為什麼 Rule 3 仍按 `150k` 分級**：圖+文並行會顯著拉高尾部耗時（`P50 19–26s`，`P90 74–125s`），進而推高後續跨過 `60s` 快取窗的失效機率（全間隔 `≥150k` 含圖輪次歸零失效率 `6.0%` vs 純文字 `3.2%`），並在批次多圖 `>180k` 時誘發連續歸零雪崩。建議 `<150k` 看圖時避免與慢速 `run_checks` 同輪並行，且視覺微調結束轉入長編碼前執行一次 `/compact`。完整 `T+1` 與 `<150k / ≥150k` 細分資料見 [`docs/ANALYSIS_REPORT.zh-CN.md`](docs/ANALYSIS_REPORT.zh-CN.md)。

</details>

### 本機離線驗證你自己的日誌（零資料上傳）

```bash
# 統計本機全部 Antigravity 歷史軌跡的基線指標
node dist/benchmark.mjs analyze --local

# 僅分析最近修改的 10 個本機工作階段
node dist/benchmark.mjs analyze --local --recent 10

# 按外掛安裝時間切分（相容舊對話續聊），比較「已用 vs 未用 agy-fast」
node dist/benchmark.mjs analyze --local --since 2026-11-19T12:51:00+08:00 --split-usage

# 比較同一任務啟用外掛前後的指標變化
node dist/benchmark.mjs compare --before ./before/transcript.jsonl --after ./after/transcript.jsonl
```

## 5 個核心 MCP 工具

| 任務場景 | 推薦工具 | 核心原因 |
| :--- | :--- | :--- |
| 執行 ≥2 條文字、正則、Glob、模糊路徑或唯讀 Git 查詢 | **`batch_search`** | 1 次呼叫並行跑最多 20 條查詢（本機 `<70 ms`） |
| 摸清未知大檔案結構（單檔案 `>800` 行，或 `≥3` 個 `>300` 行檔案） | **`quick_outline`** *（或 **`read_slices`**）* | 扁平 `paths` 參數一次擷取最多 40 個檔案符號大綱，避免盲讀整檔案 |
| 讀取 `1–2` 個檔案（`<=800` 行）或已知行號區間 | 內建 `read_file` | 本機白名單直放（`~7 ms`、單次 `46 KB / 800 行`、無需安全驗證） |
| 同輪多處/跨檔案編輯，或「編輯 + 驗證」 | **`apply_edits`** | 原子或 `bestEffort` 寫入檔案 + 可選內聯 `verify` |
| 執行 ≥2 條獨立建置、檢查、測試或診斷指令 | **`run_checks`** | 受控並行執行，頭尾折疊擷取核心報錯與測試彙總 |

> [!NOTE]
> **Antigravity 急載入：** Antigravity 是一等外掛目標——`agy-fast` 為其提供 `hooks.json` 鉤子、`rules/AGENTS.md` 規則、安裝腳本與零延遲自動更新器。急載入模式下，宿主會為每次 `mcp_agy-fast_fast_*` 呼叫注入必填參數 `toolSummary`（詳見 [`rules/AGENTS.md` Rule 1](rules/AGENTS.md)）；該注入是 Antigravity 急載入行為——懶載入 `call_mcp_tool` 呼叫與獨立 MCP 宿主不受影響。請附帶該參數（一段簡短的呼叫目的說明），否則首輪呼叫會直接報 `missing property 'toolSummary'`。
>
> **標準 MCP 宿主（Codex、Claude Code 等）：** 透過 `npx -y agy-fast mcp`（或 `node <外掛目錄>/scripts/install.mjs mcp`）自助掛載同一服務，並透過 `npx -y agy-fast mcp-config --rules` 輸出宿主無關的路由規則（或參見「快速開始」中的獨立 MCP 小節）——無需手動接線 `dist/mcp-server.mjs`——並可選傳 `--tools`（工具子集）與/或 `--schema-compat=minimal`（配合嚴格 JSON Schema 子集宿主；執行階段驗證不受影響）。

### 1. `batch_search` — 並行程式碼檢索、模糊路徑與唯讀 Git 查詢
- **單次最多 20 條混合查詢**：支援 `text`、`regex`、`glob`、`fuzzy` 與唯讀 `git`（`status`、`diff`、`log`、`show`、`branch`、`rev-parse`、`ls-files`、`blame`、`shortlog`、`describe`、`tag --list`、`remote -v`），並支援按條傳入 `path` 跨目錄/跨儲存庫查詢。
- **精細控制**：支援 `fileType`（如 `typescript`、`python`、`gdscript`）與 `glob` 過濾、`outputMode`（`content` | `files_with_matches` | `count`）、跨行匹配 `multiline: true`（此時 `count` 統計各檔案的匹配次數）、`type: "fuzzy"` 忽略大小寫模糊路徑查詢以及 `glob` 的 `sortBy: "mtime"` 最新修改優先排序。
- **高容錯與內聯防磁碟溢寫**：優先呼叫 `rg`（缺失自動回退 Node.js），對常見 `glob` 誤傳（正則 `|` 與裸關鍵詞）自動修正並恢復，預設維持 `≤8.8 KB` UTF-8 內聯上限。

### 2. `apply_edits` — 原子多處/跨檔案編輯 + 內聯驗證
- **單次最多 50 個檔案**：預設全記憶體預驗證後原子寫入（任意失配或重疊均不改動磁碟）；大批次可傳 `bestEffort: true` 按檔案原子提交成功項，並對失敗項自動回傳最相近程式碼行與行號漂移提示，便於精準重試。
- **工作區寫入邊界與屬性保留**：預設強制寫入路徑與 `verify.cwd` 位於目前工作區 `cwd` 內（攔截 `../`、工作區外絕對路徑、軟連結逃逸與 `.git` 中繼資料；確需跨工作區寫入可顯式設 `AGY_FAST_ALLOW_OUTSIDE_CWD=1`）；無損保留 CRLF/混合換行符、UTF-8 BOM、檔案權限與工作區內軟連結；支援 `startLine`/`endLine`（全檔案唯一匹配且偏移 `≤50` 行時自動糾偏）、`replaceAll`、`create`/`overwrite`、`dryRun` 與可選 `+-2` 行緊湊差異輸出 `diff: true`。
- **可選內聯 `verify`**：寫入檔案後直接執行建置/型別檢查/測試指令，自動過濾 Pino/Bunyan info JSON 與 Maven 尾註噪聲，保留核心報錯根因。

### 3. `quick_outline` — 極簡多語言符號大綱擷取
- **扁平參數，單次最多 40 個檔案** *（推薦 10–20 個/批）*：僅需傳入扁平 `paths: string[]` 即可擷取起止行號，覆蓋 **TypeScript / JavaScript** *（含 Fastify/Express 路由與測試塊）*、**HTML / Vue / Svelte**、**CSS / SCSS / Less**、**Python**、**Godot GDScript（`.gd`）**、**Go**、**Rust**、**Java / Kotlin / C# / Swift / C / C++**、**Shell**、**Markdown** 與 **JSON / YAML**，搭配並行呼叫的內建 `read_file` 使用。*（零依賴正規表達式/詞法啟發式索引，非完整 AST/LSP；遇到複雜巨集或動態語法可能漏符號，定位為快速導覽索引，修改關鍵耦合程式碼請搭配 `read_file` 完整閱讀上下文。）*

### 4. `read_slices` — 符號大綱 + 精確行段切片
- **大綱與小切片合一**：支援同等 15 種格式符號大綱（支援單檔案廣度優先水填充分配），並可在同一次請求中順帶讀取少量小行段（總輸出維持 `≤8.8 KB` UTF-8 上限）；大段正文讀取自動引導至並行內建 `read_file`。

### 5. `run_checks` — 並行建置、規範檢查、測試與診斷執行器
- **單次最多 12 條指令**：在受控的並行工作池（`concurrency: 1..8`）中並行執行獨立非互動指令，支援單條逾時強制終止（`1..150 s`，單次呼叫共享 `150 s` 預算以適配 Antigravity `180 s` MCP 上限）、ANSI 跳脫字元清理，並在 Windows 下自動透明解包針對白名單 CLI（`git`/`npm`/`node`/`rg`/`pytest`/`cargo` 等）的冗餘 `powershell -Command "..."` 包裝，免去 PowerShell 冷啟動開銷（PowerShell cmdlet、別名與管線完全原樣保留）。
- **頭尾折疊（Head-Tail）雙輸出模式**：預設 `compact` 模式將通過項折疊為 1 行摘要、超長失敗日誌採用**頭尾折疊**（同時保留第一個根因錯誤與末尾測試彙總/堆疊尾部）；`full` 模式在 `≤8.8 KB` 預算內保留標準輸出，超限時同樣採用頭尾折疊。

<details>
<summary>批次 MCP 呼叫示例（JSON 參數）</summary>

**`batch_search` — 單次並行執行 3 類異構查詢：**
```json
{
  "queries": [
    { "type": "regex", "pattern": "export (async )?function", "fileType": "typescript", "outputMode": "files_with_matches" },
    { "type": "fuzzy", "pattern": "mcp server" },
    { "type": "git", "pattern": "status --short" }
  ]
}
```

**`apply_edits` — 跨檔案編輯 + 內聯型別檢查一步完成：**
```json
{
  "edits": [
    { "path": "src/a.ts", "hunks": [{ "target": "oldCall()", "replacement": "newCall()" }] },
    { "path": "src/b.ts", "hunks": [{ "target": "v1", "replacement": "v2", "startLine": 10, "endLine": 25 }] }
  ],
  "bestEffort": true,
  "verify": "npm run typecheck"
}
```

</details>

## 日常維護與更新

### 常用維護指令

| 操作 | 指令 |
| :--- | :--- |
| **健康檢查** *（Node 版本、`rg`、MCP 即時握手、`SessionStart` 延遲、嚴格清單驗證、唯讀本機儲存盤點）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs doctor` |
| **僅檢查更新** *（不修改檔案）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs update --check` |
| **立即更新並自檢** *（先暫存冒煙驗證再替換）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs update` |
| **互動式更新 / 略過指定版本** *（`[y]es/[n]o/[s]kip`，傳 `none` 清除）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs update --prompt` *（或 `update --skip-version <ver\|none>`）* |
| **開啟 / 設定自動更新** *（`auto` \| `notify` [預設] \| `off`）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs config --auto-update auto` *（或 `--auto-update notify --interval 24`）* |
| **切換 MCP 載入模式 / 編輯參數格式** *（`--tool-loading eager\|lazy`、`--edits-format auto\|array\|string`，自動更新保留）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs config --tool-loading lazy` *（或 `config --edits-format array`）* |
| **CLI 直調模式** *（供 Swarm Worker 及無 MCP 環境透過 `run_command` 呼叫）* | `node ~/.gemini/config/plugins/agy-fast/dist/mcp-server.mjs --cli <search\|outline\|slice\|edit\|check>` |
| **獨立 MCP Stdio 服務** *（供標準 MCP 用戶端掛載；透傳 `--tools`、`--schema-compat=minimal`、`--cli`）* | `npx -y agy-fast mcp` *（或 `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs mcp`）* |
| **產生 MCP 設定 / 通用規則** *（`--host mcp-only\|json\|generic\|antigravity`、`--tools`、`--rules`）* | `npx -y agy-fast mcp-config --rules` *（或 `node .../scripts/install.mjs mcp-config`）* |
| **一鍵乾淨解除安裝** | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs uninstall` |

> 在本機複製目錄中，也可直接使用 `./install.sh <子指令>`（macOS/Linux）或 `.\install.ps1 <子指令>`（Windows）執行相同的外掛管理子指令（`doctor`、`update`、`config`、`uninstall`）。

### 零啟動延遲的背景更新檢查（預設僅提醒）

- **0 ms 啟動阻塞，預設絕不靜默替換程式碼**：每 **4 小時**在 `SessionStart` 輸出快照*之後*，非同步拉起完全分離的背景檢查行程（`dist/updater.mjs`）。預設處於 **`notify`（僅提醒）模式**——僅偵測 GitHub Release 標籤並在下一次新工作階段開頭顯示一次性提醒，**不會**在背景靜默覆蓋本機 `dist/*.mjs` 或 `rules/AGENTS.md`；需更新時手動執行 `update` / `update --prompt`，或顯式執行 `config --auto-update auto` 開啟自動更新。
- **先驗證、再原子替換（更新時）**：剝離 annotated tag（`^{}`）取得真實 commit SHA 並持久化 `knownTagCommits` 防 tag 劫持（強制攔截同版本 force re-tag，含 `--force`），在隔離暫存目錄強制 LF 檢出後 fail-closed 驗證複製的 `HEAD`、核對 GitHub Release `SHA256SUMS.txt` 摘要並完成 **MCP 即時冒煙驗證**，最後按檔案原子替換；損壞或遭竄改的版本會被自動攔截，且使用者自訂的 `rules/AGENTS.local.md`（需帶 `---\ntrigger: always_on\n---` YAML frontmatter 以便 Antigravity 載入，已加入 `.gitignore`）在更新與手動重新安裝時均會被完整保留。
- **安全保護**：即使開啟 `auto`，`--link` 開發軟連結與有未提交改動的儲存庫也**絕不覆蓋**（僅提示）。隨時可透過 `config --auto-update off` 或 `AGY_FAST_AUTO_UPDATE=off` 完全關閉聯網檢查。

<details>
<summary>環境變數覆蓋與更新生效說明</summary>

| 環境變數 | 可選值 / 預設值 | 說明 |
| :--- | :--- | :--- |
| `AGY_FAST_AUTO_UPDATE` | `notify` *（預設）* \| `auto` \| `off` | 覆蓋已儲存的更新模式（`notify` 僅檢查提醒；`auto` 顯式開啟背景自動更新；`off` 關閉檢查） |
| `AGY_FAST_REQUIRE_CHECKSUMS` | `0` *（預設）* \| `1` | 設為 `1` 時，強制要求目標 GitHub Release 必須提供並通過 `SHA256SUMS.txt` 驗證（只要 Release 附帶了 `SHA256SUMS.txt`，預設一律嚴格校對全部執行階段檔案與 commit SHA） |
| `AGY_FAST_UPDATE_INTERVAL_HOURS` | `4` *（預設；`0.01..720`；CLI `--interval` 為 `1..720`）* | 背景檢查間隔（小時） |
| `AGY_FAST_UPDATE_CHANNEL` | `release` *（預設）* \| `main` | 跟蹤穩定發版標籤或 `main` 分支 |
| `AGY_FAST_REPO` | Git 儲存庫網址 | 自訂鏡像或 Fork 儲存庫網址 |
| `AGY_FAST_TOOL_LOADING` | `eager` *（預設）* \| `lazy` | 覆蓋安裝/更新時寫入 `mcp_config.json` 的 MCP 工具載入模式（亦支援 `config --tool-loading`） |
| `AGY_FAST_CACHE_DIR` | 目錄路徑 *（預設 `~/.gemini/cache/agy-fast`）* | 覆蓋本機快取目錄（存放 `config.json`、更新狀態、鎖檔與超限 `spills/` 溢寫檔案） |
| `AGY_FAST_SPILL` | `1` *（預設）* \| `0` \| `off` | 開啟/關閉超限結果自動溢寫至 `<cache>/spills/`（針對截斷的 `run_checks` / `apply_edits(verify)` / `batch_search` 保存完整輸出；單檔上限 2 MiB、最多保留 20 份 FIFO 輪替） |
| `AGY_FAST_ALLOW_OUTSIDE_CWD` | `0` *（預設）* \| `1` | 預設禁止 `apply_edits` 向工作區 `cwd` 之外寫入檔案或指定 `verify.cwd`（含軟連結逃逸）；僅在確需跨工作區寫入時顯式設為 `1` |
| `AGY_FAST_EDITS_FORMAT` | `auto` *（預設）* \| `array` \| `string` | 控制 `apply_edits.edits` 參數格式策略（`auto` 在支援 `"eager": true` 的 CLI ≥1.5.8、桌面版 2.0、IDE 與第三方用戶端統一走省 token 的強型別原生陣列，在舊版懶載入 CLI 1.5.0–1.5.7 自動切換為 JSON 陣列字串以防 `[]` 丟參；伺服器端一律相容兩種格式） |
| `AGY_FAST_HOST` | 如 `cli@1.5.14`、`ide@2.7.0`、`desktop@2.34.0` | 手動覆蓋自動探測到的 Antigravity 宿主端型別與版本 |
| `AGY_FAST_TOOLS` | 逗號分隔工具名 *（預設全部 5 個）* | 僅暴露指定的 MCP 工具子集（亦支援 `--tools <列表>`；如 `batch_search,quick_outline,read_slices` 純唯讀模式） |
| `AGY_FAST_SCHEMA_COMPAT` | `standard` *（預設）* \| `minimal` | 從 `tools/list` 剝離數值/陣列範圍約束關鍵字（`minimum`/`maximum`/`minItems`/`maxItems`），配合嚴格 JSON Schema 子集宿主（亦支援 `--schema-compat=minimal`，執行階段驗證不受影響） |

**更新生效提示：** 新版 `rules/AGENTS.md` 與 `dist/session-start.mjs` 在下一次開啟新工作階段時自動生效；Antigravity Desktop 2.0 / IDE 若需立即重新整理常駐 MCP 伺服器，重新載入視窗或重啟一次即可。

</details>

## 合規與安全

- **嚴格遵守官方介面**：僅使用 Antigravity 官方文件定義的外掛擴充功能機制（`plugin.json`、`mcp_config.json`、`hooks.json`、`rules/AGENTS.md`）。
- **工作區寫入邊界、`.git` 防護與安全原子寫盤**：`apply_edits` 預設將寫入路徑與 `verify.cwd` 嚴格限制在目前工作區 `cwd` 內（攔截 `../`、工作區外絕對路徑、軟連結／目錄軟連結逃逸與 `.git` 內部中繼資料；跨工作區寫入需顯式設定 `AGY_FAST_ALLOW_OUTSIDE_CWD=1`），行程內提交嚴格序列化並在寫盤前拒絕外部並行修改或軟連結掉包，同時在 `rules/AGENTS.md` 中明示唯讀 Plan Mode 禁止呼叫寫入工具。
- **防 Tag 劫持、`SHA256SUMS.txt` 驗證與 SLSA 建置溯源（`v0.3.4+`）**：背景更新檢查預設 **`notify` 僅提醒**（`auto` 需顯式開啟，`off` 可完全關閉聯網檢查）並顯示目標 commit SHA 與 GitHub compare diff 連結；更新器剝離 annotated tag（`^{}`）並持久化 `knownTagCommits` 硬攔截同版本 tag 劫持／force re-tag（含 `--force`），複製後 fail-closed 核驗 `HEAD` 並以常數時間 `timingSafeEqual` 驗證 Release `SHA256SUMS.txt` 摘要（跨平台強制 LF 檢出，支援 `AGY_FAST_REQUIRE_CHECKSUMS=1` 強制模式）；CI／Release 工作流程將全部 Action 鎖定為 40 位元 commit SHA 並自動發布 SLSA 建置溯源證明（`actions/attest-build-provenance`）。
- **最小權限純唯讀與專案級隔離**：隨時可透過 `--tools batch_search,quick_outline,read_slices`（或 `AGY_FAST_TOOLS`）將 MCP 伺服器收斂為純唯讀工具集，或以 `--project` 僅在指定儲存庫啟用。
- **不篡改安全與程式檔案**：不修改用戶端程式檔案，不繞過、不停用任何內建安全評估機制或認證流程。
- **零每步阻塞鉤子與失敗放行啟動**：不註冊 `PreToolUse`、`PostToolUse`、`PreInvocation`、`PostInvocation` 或 `Stop` 鉤子；`SessionStart` 遇到不可讀目錄或異常輸入時回傳 `{}` 並正常退出，絕不阻斷工作階段啟動。
- **本機優先、零執行階段依賴與 2 分鐘獨立自查**：全部 MCP 工具與基準測試均在本機離線執行，零程式碼或日誌上傳且零執行階段 `dependencies`；預建置 `dist/*.mjs` 不混淆且可由 `src/` 逐位元組重現。完整 2 分鐘獨立審計指南見 [`SECURITY.md`](SECURITY.md)（`npm run build && git diff --exit-code -- dist/`、`SHA256SUMS.txt` 與 `gh attestation verify`）。

## 常見問題

### 安裝 `agy-fast` 會影響 Antigravity 的原生介面、Diff 視窗、檔案修改列表或檢查點嗎？
- **原生介面、Git Diff 與檔案修改列表**：`agy-fast` 不修改用戶端程式，寫入磁碟的改動會被 Antigravity 基於 Git／檔案系統的**檔案修改列表**與 **Git Diff 差異比較視窗**正常感知。
- **原生 `edit_file` 單步 Diff 與工具級檢查點（重要權衡）**：由於 `apply_edits` 在外部標準 MCP Node 行程中直接透過 `fs.writeFile` + 原子 `fs.rename` 寫盤，**不會**與內建 `edit_file` 同等粒度地掛接每一步的 inline diff 卡片、逐 hunk 接受／拒絕介面或工具步級檢查點。若你更看重原生逐處審閱或僅需純唯讀加速，可透過 `--tools batch_search,quick_outline,read_slices`（或加上 `run_checks`）排除 `apply_edits`，讓全部寫入操作留在原生 `edit_file`。

### 已知權衡與安全邊界：哪些場景適合安裝、哪些建議自訂？
`agy-fast` 面向**中大型多檔案編碼工作階段**設計，安裝前建議了解以下明確權衡：
- **全域常駐上下文稅（`~11.5 KB` / 約 3k tokens）**：`rules/AGENTS.md`（`~6.3 KB`）+ 5 個急載入工具 Schema（`~5.2 KB`）會常駐系統提示詞。若你的 Antigravity 日常包含大量純寫作／閒聊等非編碼對話，建議改用 **`--project /path/to/repo` 按專案安裝**而非全域安裝，或搭配 `--tool-loading lazy` / `--tools` 按需裁剪。
- **最小權限純唯讀模式**：如果不希望 MCP 行程擁有寫檔案或執行 Shell 指令權限，可用 `--tools batch_search,quick_outline,read_slices`（或 `AGY_FAST_TOOLS`）僅暴露唯讀工具。
- **啟發式大綱定位與日誌防遺失**：`quick_outline` 為零依賴正規表達式／詞法快速索引（非完整 AST/LSP，複雜巨集或動態語法可能漏符號，關鍵修改請搭配 `read_file` 看上下文）；`run_checks` / `verify` / `batch_search` 超過 `8.8 KB` 內聯上限時會自動將完整原文溢寫至 `<cache>/spills/`（末尾附 `Full output saved:` 路徑），不會因中段折疊遺失關鍵排錯線索。
- **預設無靜默更新**：背景檢查預設僅 `notify` 提醒，不會靜默拉取遠端程式碼覆蓋本機檔案，除非手動執行 `update` 或主動執行 `config --auto-update auto`。

### 除了提速，`agy-fast` 還能省 Token 額度和上傳流量嗎？
可以。在連續 10 天脫敏真實編碼日誌實測中，單次 MCP 呼叫平均打包約 4.9 個操作，使每 10 次操作的模型輪次降低 **33.7%**、綜合折算 Token 額度降低 **31.5%**（`≥150k` 長上下文省 **36.5%**，子代理省 **54.0%**）、工具回傳的上傳位元組降低 **39.7%**，且 `>60s` 卡頓輪次從 **31.2% 降至 7.4%**。

### `agy-fast` 會替代 Antigravity 內建的 `read_file` 或 `edit_file` 嗎？
不會，兩者是互補的混合協作模式。Antigravity 內建 `read_file` 屬於本機白名單放行（`~7 ms`、單次 `46 KB / 800 行`、無需遠端/安全驗證），因此單檔案 `<=800` 行與已知行段仍直接並行使用內建 `read_file`；而批次搜尋、超大/多檔案大綱擷取、跨檔案/多處原子編輯（含 `verify`）以及並行檢查則交由 `agy-fast` 合併執行。

### `agy-fast` 會觸發自訂 Agent 4x 扣額或增加背景安全複審開銷嗎？為什麼極小任務沒呼叫 MCP 工具？
- **不觸發 4x 自訂 Agent 扣額**：`agy-fast` **不含任何自訂 Agent**（`agents 0`），僅提供 5 個 MCP 工具、零審查的 `SessionStart` 鉤子與路由規則。
- **將序列安全審查壓成 `1/N`（適用 Antigravity Desktop `v2.35–v2.36` / CLI `v1.5.x`）**：Antigravity 採用三級串聯安全審核（第一層本機白名單 `agy_tool_safety` `~15 µs` → 第二層雲端輕量 LLM `sir_flash_lite` `~1.1–1.5 s` → 高風險升級第三層 `severe_internal_risks_agy` `~5–6 s`）。內建 `read_file` 命中第一層本機白名單（0 次雲端審核），而**官方內建寫入／代理工具（`edit_file` / `write_file` / `webview_browser` / `invoke_subagent`）與 MCP 工具一樣**均在第一層標記為 `unsupported_tool` 並由第二層 `sir_flash_lite` 完整解析參數語意後放行。`agy-fast` 將 N 次編輯／檢查合併為 1 次 `apply_edits` 或 `run_checks`，同步將延遲、雲端審查次數與升級第三層風險壓成 `1/N`。完整脫敏實測見 [`docs/SAFETY_MONITOR_ANALYSIS.zh-CN.md`](docs/SAFETY_MONITOR_ANALYSIS.zh-CN.md)。
- **小任務 vs 多檔案任務**：在僅 1–2 個檔案、5–6 次工具呼叫的極小任務裡，規則會主動留在免審 `read_file` 與原生單條工具上，主要靠 `SessionStart` 快照與並行讀取提速；多檔案、多查詢或跨處修改工作階段才會自動啟動 MCP 批次處理。

### 前端 / UI 開發者須知：`agy-fast` 會禁止主代理直接看截圖或設計稿嗎？
不會——Rule 3 採用的是**按上下文長度與場景分級**策略，而非一刀切禁圖：
- **中短工作階段（`<150k` tokens）與像素級 UI / 設計稿還原**：允許主代理**直接檢視 1–2 張介面截圖或設計稿**，確保對齊、留白、色彩層次與視覺細節不因純文字轉述而失真。完成視覺微調、準備轉入長鏈路多檔案編碼前，建議順手執行一次 `/compact`（或新開工作階段）將歷史圖片從上下文中剝離。
- **長工作階段（`>150k` tokens）與批次截圖 / 多頁 QA / 單據 OCR**：在超過 `150k` tokens 的長工作階段中直接載入 `.png`/`.jpg`/`.webp` 會觸發快取失效與 **3–7× TTFT 懸崖（`40–97 秒/輪`）**，因此這類場景會自動委派子代理僅回傳結構化**純文字結論**（選擇器、數值、具體待修項目）。
- **視覺密集型專案的個人覆寫**：如果你的前端工作流希望主代理始終無限制直接看圖，只需在 `<外掛目錄>/rules/AGENTS.local.md` 加入個人覆寫規則（已加入 `.gitignore`，自動更新與重新安裝時永久保留）：

```markdown
---
trigger: always_on
---
Override Rule 3: Always allow direct image reads in the main session for UI/design review.
```

### 支援哪些 Antigravity 用戶端與作業系統？
同時支援 **Antigravity CLI（`agy`）**、**Antigravity Desktop 2.0** 與 **Antigravity IDE**，相容 **macOS、Linux 與 Windows**。僅需 **Node.js >= 20** 且零執行階段依賴（可選安裝 `ripgrep`/`rg`，缺失時自動回退純 Node.js）。

### `agy-fast` 會向外部上傳程式碼或工作階段日誌嗎？
不會。全部 5 個 MCP 工具、`SessionStart` 快照以及離線基準測試均 100% 在本機執行。唯一的可選外網動作是預設僅提醒（`notify`）的背景更新檢查，每 4 小時檢查一次 GitHub 公開 Release 標籤（除非手動執行 `update` 或顯式開啟 `config --auto-update auto`，絕不更動本機檔案），也可隨時透過 `config --auto-update off` 或 `AGY_FAST_AUTO_UPDATE=off` 完全關閉。

### 如何驗證本機加速效果或徹底解除安裝？
執行 `node dist/benchmark.mjs analyze --local --split-usage` 即可純離線統計本機日誌的前後比較。隨時可執行 `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs uninstall` 一鍵乾淨解除安裝。

### 為什麼長思考或大程式碼輪次（`>60s–120s`）在代理環境下容易報 `unexpected EOF` / `broken pipe` / `stream interrupted`？
深度思考或跨檔案編碼輪次會讓單條 SSE 連線持續 1–5 分鐘；代理軟體的自動測速切節點（`url-test` / `fallback`）、UDP/QUIC 靜默封包遺失或過短的閒置讀取逾時，都會在串流中途切斷連線（可透過 `benchmark.mjs` 的 `Network/SSE disconnect errors` 指標直接定位）。為守住隱私與零侵入邊界，`agy-fast` **不會**讀取或改寫第三方代理設定；建議在你的代理用戶端將以下 Antigravity API 網域固定分流到**手動選定的穩定 TCP 節點**並開啟 TCP KeepAlive：

<details>
<summary>可直接複製的代理分流範本（Clash / Mihomo 合併覆寫、Surge、sing-box）</summary>

**Clash / Mihomo（Clash Verge Rev / Mihomo Party 等 GUI 的 YAML 合併覆寫請務必使用 `prepend-rules:`，切勿寫頂層 `rules:` 以免覆蓋訂閱原有全部規則；若直接編輯獨立 `mihomo` 核心主設定 `config.yaml`，請將這 4 條放到頂層 `rules:` 最上方，原生核心會靜默忽略 `prepend-rules:`；請將 `Static-TCP-Node` 替換為你的手動穩定 TCP 節點或策略組名稱）：**
```yaml
keep-alive-idle: 15
keep-alive-interval: 15
prepend-rules:
  - DOMAIN,daily-cloudcode-pa.googleapis.com,Static-TCP-Node
  - DOMAIN,cloudcode-pa.googleapis.com,Static-TCP-Node
  - DOMAIN,oauth2.googleapis.com,Static-TCP-Node
  - DOMAIN,aicode.googleapis.com,Static-TCP-Node
```

**Surge（放在 `[Rule]` 靠前位置，高於通用 Google / `FINAL` 規則）：**
```ini
DOMAIN,daily-cloudcode-pa.googleapis.com,Static-TCP-Node
DOMAIN,cloudcode-pa.googleapis.com,Static-TCP-Node
DOMAIN,oauth2.googleapis.com,Static-TCP-Node
DOMAIN,aicode.googleapis.com,Static-TCP-Node
```

**sing-box（加入 `route.rules` 靠前位置，高於通用 Google / `final` 規則）：**
```json
{
  "domain": [
    "daily-cloudcode-pa.googleapis.com",
    "cloudcode-pa.googleapis.com",
    "oauth2.googleapis.com",
    "aicode.googleapis.com"
  ],
  "outbound": "Static-TCP-Node"
}
```

> 提示：自建節點或反向代理請將 `read_timeout` / `idle_timeout` 調至 `≥ 300s–600s`，並設定穩定上游 DNS（DoH/DoT），避免 OAuth 重新整理逾時連帶斷流。

</details>

## 本機開發與測試

```bash
npm install
npm run typecheck   # TypeScript 嚴格型別檢查
npm run build       # 使用 esbuild 打包 src/*.ts -> dist/*.mjs
npm test            # 執行單元測試、MCP 協議測試、Hook 測試、基準測試與安裝器測試
npm run bench:stress # 執行 11 場景端對端壓測與效能基準套件（傳入 --real-repo=<path> 可啟用第 12 實倉場景）
npm run validate    # 執行 `agy plugin validate --strict .`
```

## MCP 目錄收錄

<a href="https://glama.ai/mcp/servers/INK-Q/agy-fast">
  <img width="380" src="https://glama.ai/mcp/servers/INK-Q/agy-fast/badge" alt="agy-fast MCP server on Glama" />
</a>

## Star History

<a href="https://www.star-history.com/#INK-Q/agy-fast&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=INK-Q/agy-fast&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=INK-Q/agy-fast&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=INK-Q/agy-fast&type=Date" />
  </picture>
</a>

## 贊助支持

本專案獲得 [**Qoder Dev Pass**](https://qoder.com/zh/open-source-activity) 開源貢獻者計畫贊助支持：

<a href="https://qoder.com/zh/open-source-activity" target="_blank" rel="noopener noreferrer">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/sponsor-qoder-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/sponsor-qoder-light.svg" />
    <img src="assets/sponsor-qoder-dark.svg" alt="Qoder Dev Pass 贊助支持" width="360" height="72" />
  </picture>
</a>

## 開源協議

[MIT](LICENSE)

## 致謝

感謝以下社群精選清單收錄 **`agy-fast`**：

[![Mentioned in Awesome Harness Engineering](https://img.shields.io/badge/awesome-harness--engineering-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/ai-boost/awesome-harness-engineering)
[![Mentioned in Awesome MCP Servers](https://img.shields.io/badge/awesome-mcp--servers-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/TensorBlock/awesome-mcp-servers)
[![Mentioned in Awesome AI Plugins](https://img.shields.io/badge/awesome-ai--plugins-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/hashgraph-online/awesome-ai-plugins)
[![Mentioned in Awesome Antigravity Plugins](https://img.shields.io/badge/awesome-antigravity--plugins-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/biTQ-m/awesome-antigravity-plugins)
[![Mentioned in Awesome Antigravity](https://img.shields.io/badge/awesome-antigravity-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/MichaelZelbel/awesome-antigravity)
[![Mentioned in Awesome Antigravity Tools](https://img.shields.io/badge/awesome-antigravity--tools-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/wllzhang/awesome-antigravity-tools)
