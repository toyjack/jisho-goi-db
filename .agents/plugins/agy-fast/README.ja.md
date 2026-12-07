<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-light.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/logo-dark.svg" />
  <img src="assets/logo.svg" alt="agy-fast logo" width="80" />
</picture>

# agy-fast

**Google Antigravity 向けレイテンシ／トークンクォータ／ツール呼び出し高速化プラグイン**

[![Version](https://img.shields.io/github/v/tag/INK-Q/agy-fast?label=version&sort=semver&style=flat-square&color=38BDF8&labelColor=0F172A)](CHANGELOG.md)
[![npm](https://img.shields.io/npm/v/agy-fast?style=flat-square&logo=npm&logoColor=white&color=CB3837&labelColor=0F172A)](https://www.npmjs.com/package/agy-fast)
[![GitHub Stars](https://img.shields.io/github/stars/INK-Q/agy-fast?style=flat-square&color=FACC15&labelColor=0F172A)](https://github.com/INK-Q/agy-fast/stargazers)
[![Node.js >= 20](https://img.shields.io/badge/node-%3E%3D20-22C55E?style=flat-square&logo=node.js&logoColor=white&labelColor=0F172A)](#クイックスタート)
[![Runtime Dependencies: 0](https://img.shields.io/badge/runtime%20deps-0-38BDF8?style=flat-square&labelColor=0F172A)](#仕組み)
[![Platforms](https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-64748B?style=flat-square&labelColor=0F172A)](#クイックスタート)
[![MIT License](https://img.shields.io/badge/license-MIT-22C55E?style=flat-square&labelColor=0F172A)](LICENSE)
[![Glama MCP Server](https://glama.ai/mcp/servers/INK-Q/agy-fast/badges/score.svg)](https://glama.ai/mcp/servers/INK-Q/agy-fast)
[![HOL Guard Verified](https://img.shields.io/endpoint?url=https%3A%2F%2Fhol.org%2Fapi%2Fregistry%2Fbadges%2Fplugin%3Fslug%3Dink-q%252Fagy-fast%26metric%3Dscore&style=flat-square&labelColor=0F172A)](https://hol.org/registry/plugins/ink-q%2Fagy-fast?utm_source=hol_marketplace&utm_medium=plugins_badge&utm_campaign=plugins&utm_content=ink-q%2Fagy-fast&ref=plugin-author-5dc88d78)
[![Sponsored by Qoder Dev Pass](https://img.shields.io/badge/sponsored%20by-Qoder%20Dev%20Pass-22C55E?style=flat-square&labelColor=0F172A&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNGRkZGRkYiIHN0cm9rZT0iI0ZGRkZGRiIgc3Ryb2tlLXdpZHRoPSIwLjYiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGQ9Ik0xMi4yIDEuN0wxOS44IDUuN0wyMC41IDYuMkwyMS41IDcuMUwyMi4xIDguNEwyMi40IDkuMUwyMi41IDEwLjdMMjIuNSAyMC4yTDIyLjUgMjAuOEwyMi4zIDIxLjNMMjIgMjEuN0wyMS41IDIyLjFMMjEgMjIuM0wyMC41IDIyLjRMMjAgMjIuNEwxOC4xIDIxLjZMMTYuOCAyMi4zTDE1IDIyLjdMMTMuNyAyMi44TDEyLjQgMjIuNUwxMS43IDIyLjJMMy44IDE4LjFMMi45IDE3LjNMMi4xIDE2LjFMMS43IDE1LjNMMS41IDE0LjRMMS41IDEzLjRMMS41IDkuMkwxLjcgOC4xTDIgN0wyLjUgNi4xTDMuMiA0LjlMNC4xIDMuOEw1IDNMNi4xIDIuM0w3LjIgMS44TDguNyAxLjNMOS45IDEuMkwxMSAxLjNaTTEyLjMgMjAuOEwxMi45IDIxLjFMMTMuNCAyMS4yTDE0LjcgMjEuM0wxNi40IDIwLjhMMTggMjBMMTguNCAyMC4xTDIwLjIgMjAuOUwyMC41IDIwLjlMMjEgMjAuNUwyMSAyMC4yTDIxIDEwLjdMMjAuOSA5LjVMMjAuNiA4LjVMMjAgNy43TDE5LjEgN0wxOC4yIDYuN0wxNy4yIDYuN0wxNi4zIDYuOEwxNC44IDcuM0wxNC44IDEwLjhMMTQuNiAxMkwxNC4yIDEzLjJMMTMuNSAxNC41TDEyLjcgMTUuNkwxMS42IDE2LjdMMTAuNSAxNy41TDEwLjYgMTguNkwxMSAxOS41TDExLjUgMjAuM1pNOS4zIDE5LjNMOSAxNy44TDkgMTMuNkw5LjMgMTJMOS44IDEwLjRMMTAuOSA4LjdMMTEuNiA3LjhMMTIuMyA3LjJMMTMuMSA2LjZMMTQgNi4xTDE0LjggNS43TDE1LjkgNS40TDExLjQgM0wxMC44IDIuOEwxMC4xIDIuN0w5IDIuOEw3LjUgMy4zTDYuNCAzLjhMNS4zIDQuN0w0LjQgNS44TDMuNiA3LjFMMy4yIDguNEwzIDkuN0wzIDE0LjFMMy4xIDE0LjhMMy40IDE1LjRMMy43IDE1LjlMNC4yIDE2LjRMNC43IDE2LjhaTTEwLjUgMTUuN0wxMS4zIDE0LjlMMTIgMTQuMUwxMi41IDEzLjJMMTIuOSAxMi4zTDEzLjIgMTEuNEwxMy4zIDEwLjdMMTMuMyA4LjNMMTIuNiA5TDExLjkgOS45TDExLjQgMTAuN0wxMC45IDExLjZMMTAuNyAxMi41TDEwLjUgMTMuNFoiLz48L3N2Zz4%3D)](https://qoder.com/open-source-activity)

<p>
  <a href="https://trendshift.io/repositories/369092?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-369092" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/369092/daily?language=TypeScript" alt="INK-Q%2Fagy-fast | Trendshift" width="250" height="55"/></a>
  <a href="https://trendshift.io/repositories/369092?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-369092" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/369092/weekly?language=TypeScript" alt="INK-Q%2Fagy-fast | Trendshift" width="250" height="55"/></a>
</p>

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · 日本語 · [クイックスタート](#クイックスタート) · [ベンチマーク](#実環境ベンチマーク) · [MCPツール](#5つのmcpツール) · [分析レポート](docs/ANALYSIS_REPORT.md) · [安全性レビュー分析](docs/SAFETY_MONITOR_ANALYSIS.md) · [更新履歴](CHANGELOG.md)

</div>

<br />

**`agy-fast`** は、**Google Antigravity**（CLI `agy`、Desktop 2.0、IDE）向けの、依存関係ゼロでポリシーに準拠したローカル [MCP](https://modelcontextprotocol.io/) プラグインです。高頻度の検索、多言語シンボルアウトライン、アトミックな複数ファイル編集、ビルド／テストチェックを、バッチ化されたローカル呼び出しに集約し、さらにセッションごとに1回、50 ms 未満のワークスペーススナップショットを注入することで、エージェントの実時間レイテンシ、課金対象のトークンクォータ、アップロードトラフィックを削減します。クライアントバイナリへのパッチや、Antigravity に組み込まれた安全性評価のバイパスは行いません。

| LLM ターン数 / 10 アクション | 推定課金クォータ | ツール戻り値のアップロード | スピル＆クライアントへの介入 |
| :---: | :---: | :---: | :---: |
| **-33.7%**<br><sub>`-38.2%` ≥150k コンテキスト · `-58.8%` サブエージェント</sub> | **-31.5%**<br><sub>`-36.5%` ≥150k コンテキスト · `-54.0%` サブエージェント</sub> | **-39.7%**<br><sub>`-53.7%` キャッシュされていない新規入力</sub> | **0**<br><sub>`≤8.8 KB` インライン上限 · クライアントへのパッチなし</sub> |

<p align="center">
  <img src="assets/demo-before-after.gif" alt="agy-fast 導入前後の複数ファイルワークフロー比較：6 ターン（48.2 秒）が 2 ターン（14.1 秒）に短縮され、ディスクスピルは 0" width="100%" />
</p>

## クイックスタート

**要件：** **Node.js >= 20**（`npm install` は不要 — ビルド済み・非圧縮・依存関係ゼロの ESM バンドルが `dist/` に含まれています）。任意：コード検索を高速化する [`ripgrep` (`rg`)](https://github.com/BurntSushi/ripgrep)（無い場合は自動的に純粋な Node.js 実装にフォールバックします）。

### ワンコマンドインストール（推奨）

ランタイムファイルを `~/.gemini/config/plugins/agy-fast` にインストールし、`agy` がインストールされている場合は `agy plugin validate --strict` と `agy plugin enable agy-fast` を実行して、MCP サーバーと `SessionStart` フックの両方が生きていることを確認します：

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/INK-Q/agy-fast/main/install.sh | sh
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/INK-Q/agy-fast/main/install.ps1 | iex
```

**任意の OS（npm / `npx` 経由）:**
```bash
npx -y agy-fast install
```

> [!TIP]
> **Desktop 2.0 / IDE での有効化：** Antigravity で **Customizations → Installed** を開き、`agy-fast` が有効になっていることを確認して、**新しいセッション**を開始すると `SessionStart` フックと MCP ツールが読み込まれます。
>
> **承認プロンプトなしで `agy` CLI を起動する（任意）：** `agy-fast` の MCP 呼び出しとツール権限をステップごとに確認されず自動承認するには、CLI を次のように起動します：
>
> ```bash
> agy --dangerously-skip-permissions
> ```
>
> *（すべてのツール権限リクエストをプロンプトなしで自動承認する `agy` の公式フラグです。信頼できるリポジトリでのみ使用するか、`--sandbox` と併用してください。）*

### アップデート（デフォルトは手動更新）

> [!IMPORTANT]
> **デフォルトは手動更新（`notify` 通知のみ）モードです：** `agy-fast` はバックグラウンドで新しいリリースを確認し、更新がある場合に一度だけ通知を表示します。明示的に有効化しない限り、ローカルファイルを無言で上書きすることはありません。

- **手動で今すぐ更新する：**
  ```bash
  node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs update
  # または npx 経由：
  npx -y agy-fast update
  ```
- **バックグラウンド自動更新を有効にする：**
  ```bash
  node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs config --auto-update auto
  # または npx 経由：
  npx -y agy-fast config --auto-update auto
  ```
  *（自動更新でも、ファイルの原子的な入れ替え前に `SHA256SUMS.txt` の検証とライブ MCP スモークテストを実行します。`--auto-update notify` で通知のみに戻す、`--auto-update off` でチェック自体を無効化できます。）*

<details>
<summary>その他のインストール方法（<code>npx</code> 経由のスタンドアロン MCP、ローカルクローン、直接 git clone、<code>agy</code> CLI、リポジトリ単位のチームインストール、Antigravity に頼む）</summary>

#### スタンドアロンの純粋な MCP サーバー（標準 MCP ホスト全般）
`agy-fast` は Antigravity を第一に設計されています（`SessionStart` フック、`rules/AGENTS.md`、自動アップデーターを含む完全なプラグイン）。標準的なサードパーティ MCP ホストでも、`npx` 経由で純粋な MCP stdio サーバーを直接マウントできます（ホスト固有のセットアップは不要）：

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

任意のフラグ：ツールの一部だけを公開するには `"--tools", "batch_search,quick_outline,run_checks"` を渡し、厳格な JSON Schema サブセットホスト向けには `"--schema-compat=minimal"` を渡します。ホストに依存しないルーティングルールを表示するには `npx -y agy-fast mcp-config --rules` を実行します。

#### ローカルクローン（全 OS）
```bash
git clone https://github.com/INK-Q/agy-fast.git
cd agy-fast
node scripts/install.mjs install
```

#### Antigravity プラグインディレクトリへの直接クローン（スクリプト不要）
Antigravity は `~/.gemini/config/plugins/` に置かれたプラグインを自動的に検出します：

```bash
# macOS / Linux
git clone https://github.com/INK-Q/agy-fast.git ~/.gemini/config/plugins/agy-fast
```

```powershell
# Windows (PowerShell)
git clone https://github.com/INK-Q/agy-fast.git "$env:USERPROFILE\.gemini\config\plugins\agy-fast"
```

#### Antigravity 純正 CLI（`agy`）
```bash
agy plugin install /path/to/agy-fast
agy plugin enable agy-fast
```

#### リポジトリ単位のインストール（チーム共有）
単一のリポジトリだけにインストールします（`<repo>/.agents/plugins/agy-fast` に書き込みます）：
```bash
node scripts/install.mjs install --project /path/to/your-repo
```

#### Antigravity に直接頼む
このプロンプトを Antigravity に貼り付けてください：
```text
Clone https://github.com/INK-Q/agy-fast.git to ~/.gemini/config/plugins/agy-fast, run `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs doctor`, and enable the agy-fast plugin.
```

</details>

## 仕組み

**実際の Antigravity セッション 55 件**（**8,446 LLM ターン**、**17,302 回のツール呼び出し**、単一エージェントのアクティブ時間 **55.25 時間**。[docs/ANALYSIS_REPORT.md](docs/ANALYSIS_REPORT.md) を参照）の実証分析により、タスクが遅い原因はトークン生成速度であることはまれで、代わりに4つの構造的なボトルネックが実時間を支配していることが分かりました：

| 計測されたボトルネック | 実証コスト | `agy-fast` による解消方法 |
| :--- | :--- | :--- |
| **ターンごとの TTFT フロア** | TTFT の中央値 `~6.1 s`（中央値ターンの `79%`。ターンの `68.1%` は `<700` トークンしか出力しない） | MCP 呼び出し1回あたり平均 **4.89** 件の論理アクションをバッチ化（サブエージェントでは `5.95×`）し、不要な往復ターン（1回あたり `~6–8 s`）を削減 |
| **逐次チェックと断片化した操作** | `edit_file` 呼び出しの `52.5%` が同一ファイルの分割編集。`run_command` 呼び出しの `46.3%` が読み取り専用検索（中央値 `~2.0 s` 対 ローカル `rg` の `2.1 ms`） | 最大20件の検索、50件のファイル編集＋`verify`、または12件のビルド／テストコマンドを、永続的なローカル Stdio MCP サーバー1つの中に集約 |
| **コールドスタート時の探索** | 最初の3ターンはディレクトリ構成、git の状態、スクリプトの確認に平均 **49.2 秒** | `SessionStart` フックが `≤1.5 KB` のスナップショット（git の状態、2階層ツリー、複数モジュールのスクリプト）を `~35–50 ms` で1回だけ注入 |
| **コンテキストの肥大化とキャッシュ劣化** | `read_file` がツール戻り値バイト数の **81.9%** を占める。`>60 s` の間隔でキャッシュミスが `1.4%` から `15.9%–93.8%` へ跳ね上がる | シンボルアウトライン優先＋対象を絞った並列 `read_file`、厳格な `≤8.8 KB` UTF-8 インライン上限（`output.txt` のディスクスピルはゼロ）、マルチモーダルの分離ルール |

### ハイブリッド実行アーキテクチャ

`agy-fast` は高速なネイティブ読み取りを決して置き換えません。バッチ化されたローカル MCP ツールと、Antigravity でローカルに許可リスト登録された `read_file`（`~7 ms`、`46 KB/呼び出し` をインライン、リモートチェックなし）を組み合わせます：

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/architecture-light.svg" />
    <img alt="agy-fast ハイブリッド実行アーキテクチャ" src="assets/architecture-light.svg" width="100%" />
  </picture>
</p>

### プラグインの構成要素

| 構成要素 | パス | 役割 |
| :--- | :--- | :--- |
| **プラグインマニフェスト** | [`plugin.json`](plugin.json) | 標準の Antigravity マニフェスト。`agy plugin validate --strict` を通過 |
| **ローカル Stdio MCP サーバー** | [`mcp_config.json`](mcp_config.json) → [`dist/mcp-server.mjs`](dist/mcp-server.mjs) | `agy-fast_fast` の下で、eager に読み込まれる5つの複合ツール（`"eager": true`）を公開する永続的なローカルプロセス |
| **起動スナップショットフック** | [`hooks.json`](hooks.json) → [`dist/session-start.mjs`](dist/session-start.mjs) | `SessionStart` 時に1回だけ実行（`~35–50 ms`、`250 ms` のスキャンサーキットブレーカー＋OS／ホームディレクトリのスキップリスト）し、`≤1.5 KB` のワークスペーススナップショットを出力 |
| **ルーティング＆衛生ルール** | [`rules/AGENTS.md`](rules/AGENTS.md) | スキーマをインライン化したコンパクトな（`~6.3 KB`）ルーティングガイド（ユーザー所有の `rules/AGENTS.local.md` に対応。`trigger: always_on` フロントマター付きで、更新後も保持される） |
| **バックグラウンド更新チェッカー** | [`dist/updater.mjs`](dist/updater.mjs) | デタッチされた4時間ごとのリリースチェッカー（デフォルトは **`notify` のみ**。ステージングされた MCP スモーク検証付きの任意オプトイン `auto` も可） |
| **オフライン ベンチマーク CLI** | [`dist/benchmark.mjs`](dist/benchmark.mjs) | ローカルの `transcript.jsonl` アナライザーと導入前後の A/B 比較ツール |

## 実環境ベンチマーク

**サニタイズされた実際のコーディングトランスクリプト10日分**（**ベースラインのメインセッション14件／5,771 ターン** 対 **`agy-fast` のメインセッション7件／901 ターン**、さらに **ベースラインのサブエージェントセッション104件 対 `agy-fast` の4件**。リポジトリ名、パス、識別子はすべて除去）を通じて、各 `agy-fast` 呼び出しは平均 **4.89 件の論理操作** をバッチ化しました（サブエージェントでは `5.95×`）：

| 指標 *（論理アクションあたりに正規化）* | メインセッション（ベースライン） | メインセッション（`agy-fast`） | 差分 | `≥150k` ロングコンテキスト | サブエージェント |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **LLM ターン数 / 10 アクション** | 5.23 | **3.47** | **-33.7%** | **-38.2%** | **-58.8%** |
| **アップストリームリクエスト数 / 10 アクション** *（LLM＋リモートチェック）* | 9.82 | **6.05** | **-38.4%** | **-42.6%** | **-62.0%** |
| **プロンプトキャッシュ ヒット率** *（ミスの急増）* | 89.6% *(7.5%)* | **94.0%** *(4.8%)* | **+4.4 pp** | **95.0%** *(3.3%)* | 92.4% *(2.8%)* |
| **キャッシュされていない新規入力 / アクション** | 10,413 tok | **4,822 tok** | **-53.7%** | **-61.5%** | **-51.3%** |
| **推定課金クォータ / アクション** *（1 : 0.1 : 5）* | 22,458 eq | **15,387 eq** | **-31.5%** | **-36.5%** | **-54.0%** |
| **ツール戻り値のアップロード / アクション** *（実際のローカルバイト数）* | 5.06 KB | **3.05 KB** | **-39.7%** | **-42.6%** | **-13.3%** |
| **増分テキストアップロード / アクション** *（新規入力の推定）* | 35.6 KB | **16.5 KB** | **-53.7%** | **-61.6%** | **-51.3%** |
| **全コンテキスト テキストアップロード / アクション** *（ステートレス再送信の推定）* | 342.2 KB | **276.2 KB** | **-19.3%** | **-21.9%** | **-58.9%** |

**本番 hardening のハイライト（`v0.2.x`）：**
- `v0.2.x` の連続134回の MCP 呼び出しを通じて **ディスクスピル 0** — 厳格な `≤8.8 KB` UTF-8 インライン上限により、Antigravity の `output.txt` へのスピルに伴う余分なターンを防止。
- マルチモーダルのスクリーンショットを `>180k` トークンのメインセッションから分離した結果（アップグレード後のメインコーディングセッションではスクリーンショットの読み込み `0`）、同一セッションでの `v0.2.1` 導入前後比較（99 ターン 対 374 ターン）で **実効スループットが +75%（`35.1 → 61.5 tok/s`）**、**`>60s` のストールターンが `31.2% → 7.4%` に減少**。
- **遅延読み込みのスキーマ読み取りターンは 0** — コンパクトなスキーマは [`rules/AGENTS.md`](rules/AGENTS.md) に直接インライン化されています。

<details>
<summary>手法、クォータ感度、固定プロンプトオーバーヘッド</summary>

- **論理アクションの正規化：** クエリ5件の `batch_search` 1回は5アクション、6ハンクに触れる `apply_edits` ＋ `verify` は7アクション、組み込みの `read_file`／`edit_file`／`run_command` は1アクションとして数えます。これにより、生のツール呼び出し回数ではなく、作業単位あたりの公平な比較が保証されます。
- **クォータ重み付けの感度：** 標準の重み付け（キャッシュされていない入力 `1.0×`、キャッシュ読み取り `0.1×`、出力 `5.0×`）ではメインセッションで **-31.5%**（`≥150k` セッションでは **-36.5%**）となります。結果は、保守的なキャッシュ割引（`1 : 0.25 : 4` → **-25.8%**）でも、高出力の重み付け（`1 : 0.1 : 8` → **-29.4%**）でも維持されます。
- **固定プロンプトオーバーヘッド：** `rules/AGENTS.md`（`~6.3 KB`）＋ 5つの eager MCP スキーマ（`~5.2 KB`）＋ `SessionStart` スナップショット（`≤1.5 KB`）で、セッションごとに1回 **~3k トークン** が追加されます（2ターン目以降はキャッシュされ、1ターンあたり `~300` eq トークン）。冗長なターン1回（`~44k` eq トークン）や無計画なファイル全体の読み取りを1回避けるだけで、このオーバーヘッドは **10倍以上** 回収できます。

</details>

<details>
<summary>プロンプトキャッシュのプレフィックス整合監査（628 セッション／27,423 連続ターン、並列の画像＋テキストを含む）</summary>

**サニタイズされたローカルセッション628件**（同一モデル、非圧縮、`gap ≤ 60 s`、前コンテキスト `≥ 10k` の **連続ターン27,423件**。**Prefix Align** = `sum(cache_read_tokens) / sum(prev_total_ctx)`）で計測：

| シナリオ（`gap ≤ 60 s`、非圧縮） | ターン数（`n`） | **Prefix Align** | キャッシュヒット | `≥95%` 整合 | 部分的な崩れ（`<90%`） | ゼロキャッシュミス | 応答 P50 / P90 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **`agy-fast` あり · すべての連続ターン** | 7,247 | **99.1%** | 96.8% | 95.7% | **0.4%** | **0.5%** | 14.0s / 65.0s |
| **`agy-fast` なし · すべての連続ターン** | 20,176 | **97.9%** | 95.2% | 73.8% | **5.1%** | **1.1%** | 10.0s / 34.0s |
| `agy-fast` あり · 純粋なテキスト | 6,227 | **99.1%** | 96.8% | 98.4% | 0.4% | 0.6% | 14.0s / 64.0s |
| `agy-fast` なし · 純粋なテキスト | 14,739 | **98.2%** | 95.3% | 82.8% | 6.5% | 0.9% | 9.0s / 30.0s |
| **`agy-fast` あり · 並列の画像＋テキスト** | **74** | **100.0%** | 91.1% | **100.0%** | **0.0%** | **0.0%** | 17.0s / 125.0s |
| **`agy-fast` なし · 並列の画像＋テキスト** | **190** | **97.6%** | 93.9% | 96.3% | 0.5% | 2.1% | 23.0s / 64.0s |
| `agy-fast` あり · 画像の後（`<150k` / `≥150k`） | 258 / 528 | **99.4% / 99.5%** | 92.3% / 98.3% | 91.9% / 99.6% | 1.6% / 0.0% | 0.0% / 0.4% | 19.0s / 20.0s *(P50)* |
| `agy-fast` なし · 画像の後（`<150k` / `≥150k`） | 2,083 / 2,953 | **97.3% / 97.2%** | 92.1% / 95.7% | 93.6% / 97.0% | 2.0% / 0.8% | 1.5% / 1.8% | 12.0s / 15.0s *(P50)* |

- **MCP 起因の不整合なし：** 静的な `tools/list` の順序と、`USER_INPUT` の後に1回だけ行われる `SessionStart` 注入により、セッション内のプレフィックス整合は、`read_file(image)` がテキストツールと並列に実行される場合でも **99.1%–100.0%** に保たれます。
- **それでも Rule 3 が画像を `150k` で階層化する理由：** 並列の画像＋テキストターンはテールレイテンシを引き上げ（`P50 19–26 s`、`P90 74–125 s`）、下流の `>60 s` TTL ミスを増やします（`≥150k` の画像後ターン全体でゼロキャッシュ `6.0%` 対 純粋なテキストの `3.2%`）。さらに、`>180k` のメディアセッションが大量にある場合、複数ターンにわたるキャッシュ崩壊のリスクがあります。`<150k` のセッションでは、`read_file(image)` と低速な `run_checks` を同じターンで組み合わせることを避け、長いコーディングに移る前に `/compact` を実行してください。`T+1` と `<150k / ≥150k` の完全な内訳は [`docs/ANALYSIS_REPORT.md`](docs/ANALYSIS_REPORT.md) を参照してください。

</details>

### 自分のトランスクリプトで検証（100% オフライン）

自分の Antigravity セッションをローカルで計測できます — データがマシンの外に出ることは一切ありません：

```bash
# すべてのローカル Antigravity トランスクリプトを要約
node dist/benchmark.mjs analyze --local

# 直近に変更されたローカルトランスクリプト10件だけを分析
node dist/benchmark.mjs analyze --local --recent 10

# インストール時刻以降のセッションを切り分け、agy-fast の有無で比較
node dist/benchmark.mjs analyze --local --since 2026-11-19T12:51:00+08:00 --split-usage

# 2つのタスク実行（導入前 vs. 導入後）を比較
node dist/benchmark.mjs compare --before ./run-before/transcript.jsonl --after ./run-after/transcript.jsonl
```

## 5つのMCPツール

| シナリオ | 推奨ツール | 理由 |
| :--- | :--- | :--- |
| テキスト、正規表現、glob、fuzzy、または読み取り専用の git クエリを2件以上実行 | **`batch_search`** | 最大20件の並行クエリを1回の呼び出しで（ローカルで `<70 ms`） |
| 未知の大きなファイル（`>800` 行、または `>300` 行のファイルが `≥3` 件）を把握 | **`quick_outline`** *（または **`read_slices`**）* | ファイル全体のダンプなしに、最大40ファイル分のフラットな `paths` のみのシンボルアウトライン |
| `1–2` ファイル（`<=800` 行）または既知の行範囲を読む | 組み込み `read_file` | ローカルで許可リスト登録済み（`~7 ms`、`46 KB / 800 行`、安全性チェック0） |
| 1ターンで2つ以上のハンク／ファイルを編集、または編集＋検証 | **`apply_edits`** | アトミックまたは `bestEffort` な複数ファイル編集＋任意のインライン `verify` |
| 独立したビルド、lint、テスト、診断コマンドを2件以上実行 | **`run_checks`** | 並行実行と、head-tail 折りたたみによるエラー重視の出力 |

> [!NOTE]
> **Antigravity の eager 読み込み：** Antigravity は第一級のプラグイン対象です — `agy-fast` はそのために `hooks.json` フック、`rules/AGENTS.md` ルール、インストーラー、ゼロレイテンシの自動アップデーターを同梱しています。eager 読み込みでは、ホストがすべての `mcp_agy-fast_fast_*` 呼び出しに必須の `toolSummary` 引数を注入します（[`rules/AGENTS.md` の Rule 1](rules/AGENTS.md) を参照）。この注入は Antigravity の eager 読み込みの挙動であり、遅延読み込みの `call_mcp_tool` 呼び出しやスタンドアロンの MCP ホストには適用されません。これ（その呼び出しが何をするかの短い要約）を含めないと、最初の呼び出しが `missing property 'toolSummary'` で失敗します。
>
> **標準 MCP ホスト（Codex、Claude Code など）：** `npx -y agy-fast mcp`（または `node <plugin-dir>/scripts/install.mjs mcp`）で同じサーバーをマウントし、`npx -y agy-fast mcp-config --rules` でホストに依存しないルーティングルールを表示します（またはクイックスタートのスタンドアロン MCP の節を参照）。`dist/mcp-server.mjs` を手作業で配線する必要はありません。任意で `--tools`（ツールのサブセット）や `--schema-compat=minimal`（厳格な JSON Schema サブセットホスト向け。ランタイム検証は不変）を渡せます。

### 1. `batch_search` — コード・パス・読み取り専用 Git 検索の並行実行
- **1回の呼び出しで最大20件の混在クエリ：** `text`、`regex`、`glob`、`fuzzy`、読み取り専用の `git`（`status`、`diff`、`log`、`show`、`branch`、`rev-parse`、`ls-files`、`blame`、`shortlog`、`describe`、`tag --list`、`remote -v`）。クエリごとの `path` によるリポジトリ横断の検索も含みます。
- **精密な制御：** `fileType`（例：`typescript`、`python`、`gdscript`）や `glob` でフィルタ、`outputMode`（`content` | `files_with_matches` | `count`）の切り替え、行をまたぐ `multiline: true` の有効化（`count` はファイルごとの出現回数を報告）、大文字小文字を区別しないパス照合のための `type: "fuzzy"`、`glob` クエリで新しい順に結果を得る `sortBy: "mtime"` の指定ができます。
- **堅牢でインライン安全：** `rg` がインストールされていればそれを使い、自動的に Node.js にフォールバックします。LLM がよくする `glob` の間違い（`|` による選択肢や裸のキーワード）を自動復旧し、`≤8.8 KB` の UTF-8 上限を強制します。

### 2. `apply_edits` — アトミックな複数ハンク・複数ファイル編集＋検証
- **1回の呼び出しで最大50ファイル：** ディスクに触れる前に、すべてのハンクと重なりをメモリ上で検証します（エラー時は変更されるファイルは `0`）。大きなバッチでは `bestEffort: true` を渡すと、有効なファイルはファイル単位でアトミックにコミットされ、失敗したファイルは最も近い行／ずれた行のスニペットを返し、対象を絞った再試行ができます。
- **忠実なファイル処理とワークスペース境界：** デフォルトでは書き込みと `verify.cwd` をワークスペースの `cwd` 内に強制します（`../`、ワークスペース外の絶対パス、シンボリックリンクによる脱出、`.git` 内部をブロック。`AGY_FAST_ALLOW_OUTSIDE_CWD=1` でオプトアウト可）。CRLF／混在する行末、UTF-8 BOM、ファイル権限、ワークスペース内のシンボリックリンクを保持し、`startLine`／`endLine`（グローバルに一意な `<=50` 行までのずれは自動復旧）、`replaceAll`、`create`／`overwrite`、`dryRun`、任意のコンパクトな `+-2` 行 `diff: true` 出力に対応します。
- **インライン `verify`：** 書き込み直後にビルド／型チェック／テストコマンドを任意で実行し、ノイズの多いログ（例：Pino/Bunyan の info JSON、Maven のフッター）を除去して、根本原因を予算内に収めます。

### 3. `quick_outline` — フラットな多言語シンボルアウトライン
- **1回の呼び出しで最大40ファイル** *（1バッチあたり10–20件を推奨）*：フラットな `paths: string[]` 配列を受け取り、正確な `[startLine, endLine]` のシンボル／セクションマップを抽出します。対象は **TypeScript / JavaScript** *（Fastify/Express のルートやテストブロックを含む）*、**HTML / Vue / Svelte**、**CSS / SCSS / Less**、**Python**、**Godot GDScript (`.gd`)**、**Go**、**Rust**、**Java / Kotlin / C# / Swift / C / C++**、**Shell**、**Markdown**、**JSON / YAML** です。組み込み `read_file` の並列実行の前に、アウトライン優先の探索が容易になります。*（依存関係ゼロの正規表現／字句ヒューリスティクスによるインデックスであり、完全な AST/LSP ではありません。複雑なマクロや動的構文ではシンボルを取りこぼす場合があるため、完全な文脈には `read_file` と併用する高速な地図として使ってください。）*

### 4. `read_slices` — シンボルアウトライン＋対象行スライス
- **アウトライン＋便乗スライス：** 同じ15形式のアウトライン（ファイルごとに幅優先のウォーターフィリング）に対応し、さらに任意の小さな `[startLine, endLine]` スライスを、`≤8.8 KB` UTF-8 予算の範囲内で1回の呼び出しに含められます。一方で、大きな範囲の読み取り（`>150` 行）は組み込み `read_file` の並列実行へ誘導します。

### 5. `run_checks` — ビルド・Lint・テスト・診断の並行ランナー
- **1回の呼び出しで最大12コマンド：** 独立した非対話型シェルコマンドを、有界なワーカープール（`concurrency: 1..8`）で実行します。コマンドごとのタイムアウト（`1..150 s`、Antigravity の `180 s` MCP 上限の下で呼び出し予算 `150 s` を共有）、ANSI エスケープの除去、許可リスト登録済みバイナリ（`git`、`npm`、`node`、`rg`、`pytest`、`cargo` など）を包む自明な `powershell -Command "..."` ラッパーの透過的な Windows アンラップを行い、PowerShell のコールドスタートのオーバーヘッドを回避します（PowerShell のコマンドレット／エイリアスには触れません）。
- **Head-Tail 適応型の出力モード：** `compact`（デフォルト）は、成功したコマンドを1行の要約に畳み、大きな失敗には **Head-Tail 折りたたみ** を使って、冒頭の根本原因エラーと末尾の要約／スタックの両方を `≤8.8 KB` インライン上限内に残します。`full` は診断用・監査用スクリプトのために stdout を保持し、上限に達した場合は Head-Tail 折りたたみを行います。

<details>
<summary>バッチ化された MCP 呼び出しの例（JSON ペイロード）</summary>

**`batch_search` — 3種類の異種クエリを1回の呼び出しで：**
```json
{
  "queries": [
    { "type": "regex", "pattern": "export (async )?function", "fileType": "typescript", "outputMode": "files_with_matches" },
    { "type": "fuzzy", "pattern": "mcp server" },
    { "type": "git", "pattern": "status --short" }
  ]
}
```

**`apply_edits` — 複数ファイル編集＋インライン型チェックを1回の呼び出しで：**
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

## 更新・診断・アンインストール

### 日常的な CLI リファレンス

| タスク | コマンド |
| :--- | :--- |
| **ヘルスチェック** *（Node、`rg`、ライブ MCP ハンドシェイク、`SessionStart` レイテンシ、マニフェスト検証、読み取り専用のローカルストレージ健全性）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs doctor` |
| **更新の確認** *（読み取り専用）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs update --check` |
| **今すぐ更新** *（ステージングし、入れ替え前に MCP スモークテストを実行）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs update` |
| **対話的な更新／バージョンのスキップ** *（`[y]es/[n]o/[s]kip`、または解除するには `none`）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs update --prompt` *（または `update --skip-version <ver\|none>`）* |
| **自動更新の有効化／設定** *（`auto` \| `notify` [デフォルト] \| `off`）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs config --auto-update auto` *（または `--auto-update notify --interval 24`）* |
| **MCP ツールの読み込み方法／編集形式の切り替え** *（`--tool-loading eager\|lazy`、`--edits-format auto\|array\|string`。更新後も保持される）* | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs config --tool-loading lazy` *（または `config --edits-format array`）* |
| **直接 CLI モード** *（Swarm ワーカーや非 MCP スクリプト向け）* | `node ~/.gemini/config/plugins/agy-fast/dist/mcp-server.mjs --cli <search\|outline\|slice\|edit\|check>` |
| **スタンドアロン MCP stdio サーバー** *（標準 MCP ホスト。`--tools`、`--schema-compat=minimal`、`--cli` を転送）* | `npx -y agy-fast mcp` *（または `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs mcp`）* |
| **MCP 設定／汎用ルールの生成** *（`--host mcp-only\|json\|generic\|antigravity`、`--tools`、`--rules`）* | `npx -y agy-fast mcp-config --rules` *（または `node .../scripts/install.mjs mcp-config`）* |
| **クリーンなアンインストール** | `node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs uninstall` |

> ローカルリポジトリのクローンからは、`./install.sh <command>`（macOS/Linux）と `.\install.ps1 <command>`（Windows）が同じサブコマンド（`doctor`、`update`、`config`、`uninstall`）を受け付けます。

### ゼロレイテンシのバックグラウンド更新チェッカー（デフォルトは通知のみ）

- **セッション起動コスト 0 ms、デフォルトでは無言のコード置き換えなし：** **4時間** ごとに、`SessionStart` がワークスペーススナップショットを出力した*後*に、デタッチされたバックグラウンドチェッカー（`dist/updater.mjs`）を起動します。デフォルト（`notify` モード）では、GitHub のリリースタグを**確認するだけ**で、次の新しいセッションで1回だけ通知を表示します。明示的に `update` / `update --prompt` を実行するか、`config --auto-update auto` でオプトインしない限り、ローカルの `dist/*.mjs` や `rules/AGENTS.md` を無言で上書きすることは**決してありません**。
- **入れ替え前に検証（更新時）：** 注釈付きタグ（`^{}`）を実際のコミット SHA に展開し、`knownTagCommits` を固定して強制再タグ／乗っ取りリリースを拒否（`--force` 指定時も含む）。隔離されたステージングディレクトリへ LF 正規化でクローンし、クローン後の `HEAD` をフェイルクローズ検証および GitHub Release の `SHA256SUMS.txt` ダイジェスト照合、さらに**ライブ MCP スモークテスト**を実行したうえでランタイムファイルをアトミックに置き換えます。破損や改ざんのあるリリースは自動的に拒否され、ユーザーが作成した `rules/AGENTS.local.md` は保持されます（Antigravity が読み込むよう、`---\ntrigger: always_on\n---` の YAML フロントマターを追加してください。`git clone` インストールでは gitignore されます）。
- **設計上の安全性：** `--link` の開発用シンボリックリンクと、ダーティな git リポジトリは、`auto` が有効でも**決して上書きされません**。すべての更新チェックを恒久的に無効化するには、`config --auto-update off` または `AGY_FAST_AUTO_UPDATE=off` を使います。

<details>
<summary>環境変数による上書きと更新の適用</summary>

| 環境変数 | 値 / デフォルト | 目的 |
| :--- | :--- | :--- |
| `AGY_FAST_AUTO_UPDATE` | `notify` *（デフォルト）* \| `auto` \| `off` | 保存された更新モードを上書き（`notify` は確認と通知のみ。`auto` はバックグラウンドのアトミック更新にオプトイン。`off` は確認を無効化） |
| `AGY_FAST_REQUIRE_CHECKSUMS` | `0` *（デフォルト）* \| `1` | `1` の場合、対象の GitHub Release が一致する `SHA256SUMS.txt` アセットを公開していない限り、`update` は失敗して閉じます（`SHA256SUMS.txt` が存在する場合は常に、チェックサムとコミットの固定が強制されます） |
| `AGY_FAST_UPDATE_INTERVAL_HOURS` | `4` *（デフォルト。`0.01..720`。CLI の `--interval` は `1..720`）* | バックグラウンド確認の間隔（時間） |
| `AGY_FAST_UPDATE_CHANNEL` | `release` *（デフォルト）* \| `main` | 安定版 semver リリースタグまたは `main` を追跡 |
| `AGY_FAST_REPO` | Git URL | カスタムミラーまたはフォークを使用 |
| `AGY_FAST_TOOL_LOADING` | `eager` *（デフォルト）* \| `lazy` | インストール／更新時に `mcp_config.json` に書き込まれる MCP ツールの読み込みモードを上書き（`config --tool-loading` でも可） |
| `AGY_FAST_CACHE_DIR` | ディレクトリパス *（デフォルト：`~/.gemini/cache/agy-fast`）* | `config.json`、更新状態、ロックファイル、あふれた `spills/` のためのローカルキャッシュディレクトリを上書き |
| `AGY_FAST_SPILL` | `1` *（デフォルト）* \| `0` \| `off` | 切り詰められた `run_checks` / `apply_edits(verify)` / `batch_search` 呼び出しの全出力を `<cache>/spills/` に保存する、依存関係ゼロのスピル・オン・オーバーフローを有効／無効化（上限は1ファイル 2 MiB、20ファイルの FIFO ローテーション） |
| `AGY_FAST_ALLOW_OUTSIDE_CWD` | `0` *（デフォルト）* \| `1` | デフォルトでは `apply_edits` はワークスペースの `cwd` の外へのファイル書き込みと `verify.cwd` をブロックします（シンボリックリンクによる脱出を含む）。ワークスペース横断の書き込みが意図的な場合のみ `1` に設定してください |
| `AGY_FAST_EDITS_FORMAT` | `auto` *（デフォルト）* \| `array` \| `string` | `apply_edits.edits` のスキーマを制御（`auto` は eager 対応の CLI ≥1.5.8、Desktop 2.0、IDE、サードパーティホストではトークン節約のネイティブ配列を使い、eager 以前の CLI 1.5.0–1.5.7 では JSON 配列文字列に切り替えます。サーバーは常に両方を受け付けます） |
| `AGY_FAST_HOST` | 例：`cli@1.5.14`、`ide@2.7.0`、`desktop@2.34.0` | 自動検出された Antigravity のホストサーフェスとバージョンを上書き |
| `AGY_FAST_TOOLS` | カンマ区切りのツール名 *（デフォルト：全5つ）* | 指定した MCP ツールのサブセットだけを公開（`--tools <list>` でも可。例：読み取り専用モードの `batch_search,quick_outline,read_slices`） |
| `AGY_FAST_SCHEMA_COMPAT` | `standard` *（デフォルト）* \| `minimal` | 厳格な JSON Schema サブセットホスト向けに、`tools/list` から数値／配列の範囲キーワード（`minimum`／`maximum`／`minItems`／`maxItems`）を除去（`--schema-compat=minimal` でも可。ランタイム検証は不変） |

**更新の適用：** 更新された `rules/AGENTS.md` と `dist/session-start.mjs` は、次の新しいセッションで自動的に有効になります。Antigravity Desktop 2.0 / IDE では、常駐する MCP サーバープロセスをリフレッシュするために、ウィンドウを1回リロードまたは再起動してください。

</details>

## ポリシー準拠と安全性

- **公式インターフェースのみ：** ドキュメント化された Antigravity 拡張 API（`plugin.json`、`mcp_config.json`、`hooks.json`、`rules/AGENTS.md`）だけで構築されています。
- **ワークスペース書き込み境界、`.git` ガード、安全なアトミックコミット：** `apply_edits` はデフォルトで書き込みと `verify.cwd` をワークスペースの `cwd` 内に強制し（`../`、外部の絶対パス、シンボリックリンク／ディレクトリ・シンボリックリンクによる脱出、`.git` の内部メタデータをブロック。`AGY_FAST_ALLOW_OUTSIDE_CWD=1` で明示的にオプトアウト可）、プロセス内のコミットを直列化して書き込み前の外部変更やシンボリックリンクすり替えを拒否します。さらに `rules/AGENTS.md` は読み取り専用の Plan Mode での書き込みツールの呼び出しを禁止します。
- **タグ乗っ取り対策、`SHA256SUMS.txt` 検証、SLSA ビルド来歴（`v0.3.4+`）：** バックグラウンド更新チェックはデフォルトで **`notify` のみ**（`auto` はオプトイン、`off` はすべてのネットワーク確認を無効化）とし、対象コミット SHA と GitHub 比較 diff URL を表示します。更新時は注釈付きタグ（`^{}`）を展開し `knownTagCommits` を固定して強制再タグ／乗っ取りリリースを拒否（`--force` でも拒否）、クローン後の `HEAD` をフェイルクローズ検証、Release の `SHA256SUMS.txt` ダイジェストを定数時間 `timingSafeEqual` で照合します（Windows でも LF 固定クローン。厳格モードは `AGY_FAST_REQUIRE_CHECKSUMS=1`）。CI／Release ワークフローは全 GitHub Actions を40文字のコミット SHA に固定し、SLSA ビルド来歴証明（`actions/attest-build-provenance`）を公開します。
- **最小権限の読み取り専用＆プロジェクト単位の分離：** `--tools batch_search,quick_outline,read_slices`（または `AGY_FAST_TOOLS`）で MCP サーバーをいつでも読み取り専用に制限でき、`--project` で単一リポジトリのみにスコープ可能です。
- **安全性やバイナリの改変なし：** クライアントバイナリへのパッチ、認証の変更、Antigravity に組み込まれた安全性評価のバイパスは行いません。
- **ステップごとのブロックフックはゼロ＆フェイルオープン起動：** `PreToolUse`、`PostToolUse`、`PreInvocation`、`PostInvocation`、`Stop` のフックは登録しません。ディレクトリが読めない場合や stdin が不正な場合、`SessionStart` は `{}` を返してクリーンに終了し、セッションをブロックすることは決してありません。
- **ローカルファースト、ランタイム依存ゼロ、2分で独立監査可能：** 5つの MCP ツールとベンチマーク CLI はすべて100%ローカルで動作し、コードやトランスクリプトのアップロードはゼロ、ランタイム `dependencies` もゼロです。同梱の `dist/*.mjs` バンドルは非圧縮の ESM で、`src/` からバイト単位で再現可能です。2分で確認できる独立検証手順（`npm run build && git diff --exit-code -- dist/`、`SHA256SUMS.txt`、`gh attestation verify`）は [`SECURITY.md`](SECURITY.md) を参照してください。

## FAQ

### `agy-fast` は Antigravity のネイティブ UI、diff ビューア、変更ファイル一覧、チェックポイントに影響しますか？
- **ネイティブ UI、Git diff ビューア、変更ファイル一覧：** `agy-fast` は Antigravity のバイナリや UI にパッチを当てることは決してありません。編集はディスクへクリーンに書き込まれるため、Antigravity の Git／ファイルシステムベースの **変更ファイル一覧** と **Git diff ビューア** には、すべての変更が通常どおり反映されます。
- **ステップごとの `edit_file` インライン diff とツールレベルのチェックポイント（トレードオフ）：** `apply_edits` は標準の外部 MCP Node プロセス内で書き込むため（`fs.writeFile` ＋ アトミックな `fs.rename`）、組み込み `edit_file` のステップごとのインライン diff カード、ハンク単位の承認／却下 UI、ツールステップのチェックポイントには、同じ粒度では接続しません。ネイティブのハンク単位レビューや読み取り専用 MCP を好む場合は、`--tools batch_search,quick_outline,read_slices`（または `batch_search,quick_outline,read_slices,run_checks`）を渡し、すべての編集をネイティブ `edit_file` に残してください。

### 既知のトレードオフとセキュリティ境界 — `agy-fast` を使うべき（またはカスタマイズすべき）なのはどんな人？
`agy-fast` は**複数ファイルのコーディングセッション**のために設計され、明示的なエンジニアリング上のトレードオフを意図的に取っています：
- **常時有効なプロンプトオーバーヘッド（`~11.5 KB` / ~3k トークン）：** `rules/AGENTS.md`（`~6.3 KB`）＋ 5つの eager MCP スキーマ（`~5.2 KB`）がシステムコンテキストに常駐します。Antigravity をコーディングではなくカジュアルな Q&A や文章作成に主に使う場合は、グローバルではなく**プロジェクト単位**（`--project /path/to/repo`）でインストールするか、`--tool-loading lazy` / `--tools` のサブセットに切り替えてください。
- **読み取り専用の最小権限オプション：** ファイルを書いたりシェルコマンドを実行したりする MCP サーバーが不要な場合は、`--tools batch_search,quick_outline,read_slices` で読み取り専用ツールだけを公開します（`AGY_FAST_TOOLS` または `mcp-config --tools` 経由）。
- **ヒューリスティクスなアウトライン対 AST/LSP と、ログの折りたたみ：** `quick_outline` は高速な依存関係ゼロの正規表現／字句インデックスです（完全な AST/LSP ではありません。複雑なマクロや結合には `read_file` と併用してください）。`run_checks`／`verify`／`batch_search` が `8.8 KB` のインライン上限を超えると、切り詰められていない全出力が `<cache>/spills/` に自動保存され（`Full output saved:`）、ログ途中のエラーが失われることはありません。
- **無言の自動更新なし：** 更新はデフォルトで `notify` のみです。`update` を実行するか、`config --auto-update auto` で明示的にオプトインしない限り、リモートのものがローカルコードを置き換えることはありません。

### `agy-fast` はレイテンシ削減に加えて、トークンクォータとアップロード帯域も節約しますか？
はい。サニタイズされた実際のコーディングトランスクリプト10日分を通じて、MCP 呼び出し1回あたり約4.9件の操作のバッチ化により、LLM ターン数は **33.7%**、推定課金トークンクォータは **31.5%**（`≥150k` トークンのセッションでは **36.5%**、サブエージェントでは **54.0%**）、ツール戻り値のアップロードバイト数は **39.7%** 削減され、`>60s` のストールターンは **31.2% → 7.4%** になりました。

### `agy-fast` は Antigravity 組み込みの `read_file` や `edit_file` ツールを置き換えますか？
いいえ — ハイブリッドなワークフローでそれらを補完します。組み込み `read_file` はローカルで許可リスト登録済み（`~7 ms`、`46 KB / 800 行/呼び出し`、リモート／安全性チェックなし）であるため、`agy-fast` は単一ファイル（`<=800` 行）と既知の行範囲を組み込み `read_file` の並列実行へそのまま流し、一方で複数クエリの検索、大きなファイルのアウトライン、インライン `verify` 付きの複数ハンク／複数ファイル編集、並行チェックを MCP で処理します。

### `agy-fast` はカスタムエージェントの4倍クォータ課金や、追加の安全性レビューのオーバーヘッドを引き起こしますか（そして、なぜ小さなタスクでは MCP ツールが使われなかったのですか）？
- **カスタムエージェントの4倍乗数なし**：`agy-fast` は**カスタムエージェントをゼロ**（`agents 0`）で出荷します — あるのは5つの MCP ツール、チェックなしの `SessionStart` フック、ルーティングルールだけです。
- **逐次安全性レビューを `1/N` に削減（Desktop `v2.35–v2.36` / CLI `v1.5.x`）**：Antigravity は3層の安全性パイプライン（`agy_tool_safety` ローカル・マイクロ秒許可リスト → `sir_flash_lite` クラウドレビュー `~1.1–1.5 s` → フラグされた高リスクアクションに対する `severe_internal_risks_agy` ディープレビュー `~5–6 s`）を実行します。組み込み `read_file` はローカル許可リストにヒットします（クラウド呼び出し `0`）が、ファーストパーティの変更系ツール（`edit_file`、`write_file`、`webview_browser`、`invoke_subagent`）と MCP ツールはいずれも Tier 1 では `unsupported_tool` と報告され、Tier 2（`sir_flash_lite`）で完全に理解・レビューされます。N 件の編集／チェックを1回の `apply_edits` または `run_checks` 呼び出しにまとめることで、レイテンシ、クラウドレビューの回数、Tier 3 へのエスカレーション露出を `1/N` に削減します。サニタイズされた実証監査については [`docs/SAFETY_MONITOR_ANALYSIS.md`](docs/SAFETY_MONITOR_ANALYSIS.md) を参照してください。
- **小さなタスクと複数ファイルのタスク**：小さな1–2ファイルのタスク（ツール呼び出し5–6回）では、ルールは意図的にチェックなしの `read_file` と単一のネイティブツールに留まり、効果は `SessionStart` スナップショットと並列読み取りから得られます。MCP のバッチ化は、複数ファイル、複数クエリ、複数ハンクのセッションで自動的に有効になります。

### フロントエンド＆UI 開発者向けの注意：`agy-fast` はメインエージェントがスクリーンショットやデザイン仕様を見ることを止めますか？
いいえ — Rule 3 は一律の禁止ではなく、**階層化された画像衛生**を使います：
- **短い／中程度のセッション（`<150k` トークン）とピクセルレベルの UI 作業**：正確な間隔、配置、視覚的階層、スタイルの忠実度が重要な場合、メインセッションでの直接の画像読み取りは、UI スクリーンショットやデザインモックアップ1–2枚については**許可**されます。視覚的な仕上げのステップが終わり、長い複数ファイルのコーディングに移る前に、`/compact` を実行する（または新しいセッションを開始する）ことで、古い画像ペイロードが長いセッションに持ち込まれないようにしてください。
- **長いセッション（`>150k` トークン）と大量のスクリーンショット／QA／OCR 監査**：`>150k` トークンのセッションに `.png`／`.jpg`／`.webp` を直接読み込むと、プロンプトキャッシュが無効化され、**3–7倍の TTFT の崖（`40–97 s/ターン`）** を引き起こします。その場合、Rule 3 は視覚チェックを、構造化された**テキストのみ**の所見（セレクタ、ピクセル値、レイアウトの問題）を返すサブエージェントに委任します。
- **デザイン重視のワークフロー向けのカスタム上書き**：メインエージェントに常に制限なく画像を直接見せたい場合は、`<plugin-dir>/rules/AGENTS.local.md` に個人的な上書きを追加してください（gitignore され、`agy-fast` の更新後も自動的に保持されます）：

```markdown
---
trigger: always_on
---
Override Rule 3: Always allow direct image reads in the main session for UI/design review.
```

### 対応している Antigravity のエディションと OS は？
`agy-fast` は **Antigravity CLI（`agy`）**、**Antigravity Desktop 2.0**、**Antigravity IDE** に対応し、**macOS、Linux、Windows** で動作します。**Node.js >= 20** が必要で、ランタイム依存関係はゼロです（任意の `ripgrep`／`rg` には自動的に純粋な Node.js フォールバックがあります）。

### `agy-fast` はコードやトランスクリプトのデータを外部サーバーに送信しますか？
いいえ。すべての MCP ツール、`SessionStart` スナップショットフック、トランスクリプト用ベンチマーク CLI は100%ローカルで動作します。任意のネットワークリクエストは、4時間に1回、公開されている GitHub リリースタグを確認する通知専用（`notify` デフォルト）のバックグラウンド更新チェッカーだけであり（手動で `update` を実行するか `config --auto-update auto` を有効にしない限りローカルファイルは書き換えません）、`config --auto-update off` または `AGY_FAST_AUTO_UPDATE=off` で完全に無効化できます。

### 速度向上を検証したり、`agy-fast` をクリーンにアンインストールしたりするには？
`node dist/benchmark.mjs analyze --local --split-usage` を実行すると、自分のローカルトランスクリプトを完全にオフラインでベンチマークできます。`agy-fast` をいつでも削除するには、`node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs uninstall` を実行してください。

### 長いターン（`>60s–120s`）がプロキシの背後で `unexpected EOF` / `broken pipe` / `stream interrupted` になるのはなぜ？
長い思考や複数ファイルのコーディングターンでは、単一の SSE ストリームが1–5分間開いたままになります。自動切り替えのプロキシグループ（`url-test` / `fallback`）、UDP/QUIC のアイドルドロップ、短いプロキシ読み取りタイムアウトは、それらのストリームを途中で頻繁に切断します（`benchmark.mjs` はこれらを `Network/SSE disconnect errors` として表面化させます）。`agy-fast` はサードパーティのプロキシ設定を読んだり変更したりすることは決してありません。その代わりに、Antigravity の API ドメインを**静的で低損失の TCP ノード**（`url-test` ではない）に固定し、プロキシクライアントで TCP KeepAlive を有効にしてください：

<details>
<summary>コピー可能なプロキシルーティングテンプレート（Clash / Mihomo Merge Override、Surge、sing-box）</summary>

**Clash / Mihomo（Clash Verge Rev / Mihomo Party のような GUI の YAML Merge Override — 既存のサブスクリプションルールを上書きしないよう `prepend-rules:` を使用。スタンドアロンの `mihomo` コアの `config.yaml` では、ネイティブの `mihomo` は `prepend-rules:` を無視するため、この4行を `rules:` の先頭に置いてください。`Static-TCP-Node` は自分の手動 TCP ノードまたはグループ名に置き換えてください）：**
```yaml
keep-alive-idle: 15
keep-alive-interval: 15
prepend-rules:
  - DOMAIN,daily-cloudcode-pa.googleapis.com,Static-TCP-Node
  - DOMAIN,cloudcode-pa.googleapis.com,Static-TCP-Node
  - DOMAIN,oauth2.googleapis.com,Static-TCP-Node
  - DOMAIN,aicode.googleapis.com,Static-TCP-Node
```

**Surge（`[Rule]` — 汎用の Google / `FINAL` ルールより上に配置）：**
```ini
DOMAIN,daily-cloudcode-pa.googleapis.com,Static-TCP-Node
DOMAIN,cloudcode-pa.googleapis.com,Static-TCP-Node
DOMAIN,oauth2.googleapis.com,Static-TCP-Node
DOMAIN,aicode.googleapis.com,Static-TCP-Node
```

**sing-box（`route.rules` — 汎用の Google / `final` ルールより前に配置）：**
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

> ヒント：セルフホストのプロキシ／リバースプロキシでは、`read_timeout` / `idle_timeout` を `>= 300s–600s` に引き上げ、安定した DNS（DoH/DoT）を使うことで、セッション途中で OAuth のリフレッシュが失敗しないようにしてください。

</details>

## 開発

```bash
npm install
npm run typecheck   # Strict TypeScript check
npm run build       # Bundle src/*.ts -> dist/*.mjs with esbuild
npm test            # Run unit, MCP protocol, hook, benchmark, and installer tests
npm run bench:stress # Run 11-scenario end-to-end stress & performance benchmark (+ optional --real-repo=<path> scenario 12)
npm run validate    # Run `agy plugin validate --strict .`
```

## MCP ディレクトリ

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

## スポンサー

本プロジェクトは、オープンソースコントリビューター向けプログラム [**Qoder Dev Pass**](https://qoder.com/open-source-activity) のスポンサーシップを受けています：

<a href="https://qoder.com/open-source-activity" target="_blank" rel="noopener noreferrer">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/sponsor-qoder-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/sponsor-qoder-light.svg" />
    <img src="assets/sponsor-qoder-dark.svg" alt="Sponsored by Qoder Dev Pass" width="360" height="72" />
  </picture>
</a>

## ライセンス

[MIT](LICENSE)

## 謝辞

**`agy-fast`** を掲載していただいたコミュニティのキュレーションリストに感謝します：

[![Mentioned in Awesome Harness Engineering](https://img.shields.io/badge/awesome-harness--engineering-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/ai-boost/awesome-harness-engineering)
[![Mentioned in Awesome MCP Servers](https://img.shields.io/badge/awesome-mcp--servers-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/TensorBlock/awesome-mcp-servers)
[![Mentioned in Awesome AI Plugins](https://img.shields.io/badge/awesome-ai--plugins-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/hashgraph-online/awesome-ai-plugins)
[![Mentioned in Awesome Antigravity Plugins](https://img.shields.io/badge/awesome-antigravity--plugins-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/biTQ-m/awesome-antigravity-plugins)
[![Mentioned in Awesome Antigravity](https://img.shields.io/badge/awesome-antigravity-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/MichaelZelbel/awesome-antigravity)
[![Mentioned in Awesome Antigravity Tools](https://img.shields.io/badge/awesome-antigravity--tools-FC60A8?style=flat-square&labelColor=0F172A)](https://github.com/wllzhang/awesome-antigravity-tools)
