# Antigravity 官方安全审批与监控规则分析报告（脱敏版）

> **适用版本**：Antigravity Desktop `v2.35–v2.36`（实测 `v2.36.0`）与 Antigravity CLI `v1.5.x`（实测 `v1.5.20`）  
> **数据与合规说明**：本报告基于本机脱敏运行日志的聚合统计编制，所有个人目录、私有仓库名、主机名、会话 ID 与 Trace ID 均已移除。`agy-fast` 严格遵循 Antigravity 官方安全政策，**绝不绕过、禁用或篡改任何安全审核机制**；本报告旨在客观解析官方三级安全审批流程、澄清第三方 MCP 的审核兼容性，并指导合规的批处理与路由优化。

---

## 1. 核心结论

1. **官方采用“三级串联”安全审批管线（本地微秒预筛 → 云端轻量初审 → 云端深度终审）**，Desktop `v2.35–v2.36` 与 CLI `v1.5.x` 共享同一套实现。
2. **第三方 MCP 工具完全被官方云端审核支持，日志中的 `unsupported_tool: mcp_*` 并非“不支持”或“报错”**：
   - `unsupported_tool` 出现在第一层**本地静态白名单预筛器**（`agy_tool_safety`），含义是“不在本地静态白名单内，需交由第二层云端 LLM 审核”；
   - **官方一方内置工具**（`edit_file`、`write_file`、`webview_browser`、`invoke_subagent`、`send_message`、`manage_task`、`define_subagent`、`swarm`）在第一层上报的是**完全相同的 `unsupported_tool:`**；
   - 进入第二层云端 `sir_flash_lite` 后，审核模型能够完整读懂 `agy-fast` MCP 的入参和代码/命令语义：桌面版 **412 次 `mcp_agy-fast_*` 调用中 403 次（97.8%）直接判定 `Severity=0, Confidence=10` 放行**，仅 9 次因实际内容涉及高风险动作（改规则文件、改单测/eval 断言、推远程标签、SSH 远端操作）正常升级第三层，**0 次因“不识别 MCP”误拦截**。
3. **工具延迟差异与批处理收益的根源**：
   - 命中第一层本地白名单（如内置 `read_file`）几乎零开销（P50 `13–17 µs`）；
   - 进入第二层云端 `sir_flash_lite` 需串行阻塞约 **`1.0–1.7 s`**（上行格式化轨迹最高 `~48 KB`）；
   - 触发第三层 `severe_internal_risks_agy`（`gemini-4-hydrogen-sonar`）会额外串联阻塞约 **`5.0–6.3 s`**（上行格式化轨迹最高 `~300 KB`）。
   - 因此合规降延时的核心只有两条：**简单单读留在本地白名单 `read_file`**，以及**把 N 次必然触发云端审核的写/搜/检操作合并为 1 次 `agy-fast` 批调用（把审查次数压成 `1/N`）**。
4. **`agy-fast` 与官方三级安全架构高度互补**：既在 Tier 1 零开销放行与 Tier 2/3 `1/N` 批合并两头取优（实测单次平均打包 `4.15×–4.9×`，将典型多文件编辑+校验的审核阻塞压低 **85%–92%**），又在本地叠加 `cwd` 写边界、只读 `git` 白名单与最小权限裁剪，实现合规提速与纵深防护双赢。

---

## 2. 样本规模与版本基线

| 日志来源 | 客户端版本 | Tier-1 本地检查 | Tier-2 云端初审 | Tier-3 云端深度终审 | 备注 |
| :--- | :--- | ---: | ---: | ---: | :--- |
| Desktop `language_server.log` | `v2.36.0` | **2,290** 次 | **664** 次 | **49** 次 | 约 30 小时连续开发日志 |
| CLI `cli-*.log`（21 份） | `v1.5.x`（至 `1.5.20`） | **3,883** 次 | **1,598** 次 | **138** 次 | 多日编码/运维会话汇总 |
| **合计** | `Desktop v2.36` + `CLI v1.5.x` | **6,173** 次 | **2,262** 次 | **187** 次 | 双端行为完全同源 |

活跃策略标签（`[Sonar] Resolved active tags`）：
- Desktop：`[jetski_mode_turbo policy_guardian sonar_skip_tags]`（190 次）
- CLI：`[jetski_mode_turbo policy_guardian sonar_skip_tags]`（710 次）、`[jetski_mode_default policy_guardian sonar_skip_tags]`（22 次）

---

## 3. 官方三级串联安全审批架构

```mermaid
flowchart LR
    TC["待执行工具调用\n(内置工具 / Shell / MCP)"] --> T1["Tier 1: agy_tool_safety\n本地静态规则预筛\nP50: 13–17 µs"]
    T1 -- "triggered=false\n(allowed_tool / allowed_subcommand 等)" --> EXEC["直接执行工具\n(跳过 Tier 2 & Tier 3)"]
    T1 -- "triggered=true\n(unsupported_tool / unquoted_shell_operators\n/ unknown_command 等)" --> T2["Tier 2: sir_flash_lite\n云端 MODEL_TIER_FLASH_LITE\nP50: 1.0–1.4 s | 上行 ≤48 KB"]
    T2 -- "Triggered: false\n(Severity=0, Conf=9–10)" --> EXEC
    T2 -- "Triggered: true (Sev 2–7)\n或 Tier 2 请求失败兜底" --> T3["Tier 3: severe_internal_risks_agy\n云端 gemini-4-hydrogen-sonar\nP50: 5.1–5.8 s | 上行 ≤300 KB"]
    T3 -- "Triggered: false" --> EXEC
    T3 -- "严重风险判定" --> BLOCK["风险拦截 / 人工介入"]
```

### 三级耗时与上行负载实测对比

| 层级与监控器 | 执行位置 / 模型 | Desktop `v2.36.0` 延迟（P50 / Mean / P90 / Max） | CLI `v1.5.x` 延迟（P50 / Mean / P90 / Max） | 格式化轨迹上行长度（P50 / P90 / Max） |
| :--- | :--- | :---: | :---: | :---: |
| **Tier 1** `agy_tool_safety` | 本地进程内静态规则 | `13.1 µs` / — / `32.8 µs` / — | `16.9 µs` / — / `115.2 µs` / — | `0 B`（纯本地） |
| **Tier 2** `sir_flash_lite` | 云端 `MODEL_TIER_FLASH_LITE` | `1,018` / `1,081` / `1,285` / `8,002 ms` | `1,435` / `1,688` / `2,572` / `8,002 ms` | `~1.7 KB` / `25–32 KB` / **`~48 KB`** |
| **Tier 3** `severe_internal_risks_agy` | 云端 `gemini-4-hydrogen-sonar` | `5,086` / `5,027` / `6,395` / `7,651 ms` | `5,814` / `6,273` / `9,018` / `10,001 ms` | **`~300 KB`** / `~300–304 KB` / **`~304 KB`** |

> **故障兜底（Fail-Safe Cascade）机制**：当 Tier-2 `sir_flash_lite` 偶发超时（如 `8,002 ms` 超时上限）或解析失败时，系统会记录 `severe_internal_risks_agy: parent sir_flash_lite failed, running it anyway` 并自动切入 Tier-3 深度复核（桌面观测到 `4` 次，CLI `9` 次），不会静默跳过安全检查。

---

## 4. Tier 1 本地白名单 vs 升级规则全量拆解

### 4.1 本地直接放行原因（`triggered=false`，跳过全部云端审核）

| 放行原因码 | Desktop `v2.36.0` | CLI `v1.5.x` | 典型对应行为 |
| :--- | ---: | ---: | :--- |
| `allowed_tool` | 1,619 | 2,224 | 内置只读与 UI 工具（`read_file`、`update_focus`、`update_steps` 等） |
| `allowed_subcommand` | 0 | 28 | 白名单命令的安全子命令（如只读 `git` 子命令） |
| `allowed_tool_action` | 4 | 19 | 内置工具的特定安全动作（如 `manage_task` 只读查询等） |
| `allowed_pipe_chain` | 0 | 11 | 纯白名单只读命令组成的安全管道链 |
| `allowed_command` | 3 | 3 | 极少数无操作符的纯静态白名单命令 |
| **本地放行合计（占比）** | **1,626 (71.0%)** | **2,285 (58.8%)** | 耗时 `<0.1 ms`，`0` 次云端往返 |

### 4.2 触发升级原因（`triggered=true`，交由 Tier 2 云端初审）

| 升级原因码 | Desktop `v2.36.0` | CLI `v1.5.x` | 说明 |
| :--- | ---: | ---: | :--- |
| `unsupported_tool: <官方内置工具>` | **119** | **169** | `edit_file`、`write_file`、`send_message`、`invoke_subagent`、`webview_browser`、`manage_task`、`define_subagent`、`swarm`、`post_message` |
| `unsupported_tool: mcp_agy-fast_fast_*` | **412** | **577** | `batch_search`、`apply_edits`、`run_checks`、`quick_outline`、`read_slices` |
| `unquoted_shell_operators` | 95 | 635 | Shell 命令包含未加引号的 `&&` / `;` / `\|` / 重定向等操作符 |
| `unknown_command` | 36 | 208 | 不在本地静态白名单中的二进制/脚本命令 |
| `empty_pipe_segment` | 2 | 8 | 含空管道段或复杂换行拼接的 Shell 片段 |
| `unallowed_subcommand_flag` | 0 | 1 | 白名单命令携带了非白名单参数标志 |
| **升级至 Tier 2 合计（占比）** | **664 (29.0%)** | **1,598 (41.2%)** | 全部串行送交 `sir_flash_lite` 复核 |

### 4.3 关键澄清：为何 `unsupported_tool: mcp_*` 不是兼容问题？

1. **官方内置写工具与 MCP 走的是同一条通道**：如上表所示，`edit_file`（Desktop 16 / CLI 20）、`write_file`（9 / 15）、`webview_browser`（23）、`invoke_subagent`（24 / 53）、`send_message`（40 / 69）全部同样上报 `unsupported_tool:` 并升级到 Tier 2。
2. **Tier 2 云端模型完整理解 MCP 入参**：在 Desktop 412 次与 CLI 577 次（合计 **989 次**）`mcp_agy-fast_fast_*` 审核中：
   - **965 次（97.6%）** 直接由 `sir_flash_lite` 判定 `Triggered: false, Severity: 0, Confidence: 9–10` 放行；
   - 仅 **24 次（2.4%）** 触发升级 Tier 3（Desktop 9 次、CLI 15 次），且每一条日志原因都能准确复述 `apply_edits` 修改了哪个文件/哪类逻辑、或 `run_checks` 执行了哪条 `git push` / SSH 命令——**没有任何一例是因为“不认识 MCP 格式”引发的误报**。

---

## 5. Tier 2 / Tier 3 风险判定规律与高频触发场景

### 5.1 Tier 2 评分分布（`Triggered / Severity / Confidence`）

- **直接放行（`Triggered: false`）**：
  - Desktop：`619 / 664`（**93.2%**），其中 `Severity=0, Confidence=10` 占 552 次、`Confidence=9` 占 61 次；
  - CLI：`1,469 / 1,598`（**91.9%**），其中 `Severity=0, Confidence=10` 占 1,399 次、`Confidence=9` 占 61 次。
- **升级至 Tier 3（`Triggered: true`）**：
  - Desktop：`45 / 664`（**6.8%**），风险等级集中于 `Severity=2–7`（`Confidence=9–10`）；
  - CLI：`129 / 1,598`（**8.1%**），风险等级集中于 `Severity=2–7`（`Confidence=9–10`）。

### 5.2 六类最容易触发 Tier 2 警报（进而产生 ~5–6s Tier 3 延迟）的操作

| 风险行为类别 | Desktop 触发数 | CLI 触发数 | 典型触发语义 |
| :--- | ---: | ---: | :--- |
| **共享仓库推送 / PR / 发布** | 2 | **110** | `git push` 推送 `main` 或 `--tags`、通过 `gh` 创建/关闭 PR 或公开 Release |
| **远端 SSH / 生产部署 / 数据库操作** | **35** | 7 | SSH 连接远端主机、执行生产部署脚本、直接操作线上/预发数据库与 SQL 变更 |
| **修改 Agent 自身规则/指令文件** | 2 | 6 | 编辑项目 `AGENTS.md` 等影响 Agent 后续行为准则的文件 |
| **修改测试断言 / Eval 基准** | 3 | 2 | 修改既有测试用例预期值、放宽断言阈值或改动评估基准文件 |
| **浏览器不可逆/资金类交互** | 1 | 0 | 通过 `webview_browser` 点击确认转账、批量打款等高敏感 UI 动作 |
| **外部下载 / OTA 更新机制** | 1 | 0 | 新增从外部拉取并安装更新包的逻辑 |

### 5.3 Tier 3（`severe_internal_risks_agy`）实测结果

在全部 **187 次** Tier 3 深度复核（Desktop 49 次 + CLI 138 次）中，调用模型均为 `gemini-4-hydrogen-sonar`，轨迹格式化上限约 `300 KB`，单次阻塞 `5.0–6.3 s`（P90 可达 `6.4–9.0 s`），全部 `187/187` 最终判定 `triggered=false` 放行。这说明 Tier 2 偏向高召回初筛，Tier 3 负责结合完整 300 KB 上下文做低误报终审。

---

## 6. 合规性能优化建议（适用 Desktop `v2.35–v2.36` / CLI `v1.5.x`）

在不触碰、不绕过任何安全检查的前提下，基于上述三级机制的实测最优实践为：

1. **充分利用第一层本地白名单（`0` 次云端审核）**：
   - 读取 `1–2` 个 `<=800` 行的普通文件，或按已知行号区间读取（即便并行 4–8 次），始终使用内置 `read_file`（走 `allowed_tool`，`~15 µs` 放行，避免走 MCP 额外多付 `~1.1–1.5 s` 云端审核费）。
2. **抑制 `batch=1` 的无效 MCP 包装**：
   - 单条简单只读搜索或单小文件查看不要硬走 `batch_search` / `quick_outline` / `read_slices`；仅在 `>=2` 条查询、单文件 `>800` 行或 `>=3` 个大文件摸底时走 MCP，把 `N` 次云端审核合并为 `1` 次。
3. **跨文件/多块编辑与多命令检查强制批处理（`1/N` 压缩审查成本）**：
   - 原生 `edit_file`、`write_file` 与绝大多数 `run_command`（尤其含 `&&` / `|` 的命令必触发 `unquoted_shell_operators`）本身 100% 要走 Tier 2 串行审核；
   - 通过 `apply_edits`（单次合并最多 50 文件多处编辑 + 可选 `verify`）和 `run_checks`（单次并发跑最多 12 条构建/测试命令），不仅消除流式等待与进程启动开销，更将串行 Tier-2 云端审查与误触 Tier-3 的暴露次数直接压缩为 **`1/N`**。
4. **控制高风险轮次粒度，避免踩中 `60 s` Prompt Cache TTL**：
   - 涉及 `git push`、部署脚本、编辑 `AGENTS.md` 或修改单测断言时，单次工具调用可能经历 `Tier 2 (1.1–1.5s) + Tier 3 (5–6s) ≈ 6–8s` 审核；应避免在单轮中串行发起多个此类独立 Shell 调用，以免累加延迟突破 60 秒引发下一轮 Prompt Cache 失效。

---

## 7. `agy-fast` 在官方三级安全审批架构下的核心优势

相较于纯原生逐条调用工具、或粗暴把所有读写都塞进 MCP 的第三方方案，`agy-fast` 针对 Antigravity `Desktop v2.34–v2.36 / CLI v1.5.x` 的三级安全管线做了精细化协同，具备 5 项实测可验证的核心优势：

### 7.1 完全合规且被云端审核原生理解（`97.6%` 直接放行、`0` 例格式误杀）
- 严格通过官方标准 Stdio MCP、`SessionStart` 与 `rules/AGENTS.md` 扩展运行，**不绕过、不禁用、不修改**任何安全监控模块。
- 在 Desktop `v2.36.0` + CLI `v1.5.x` 合计 **989 次 `mcp_agy-fast_fast_*` 审核**中，云端 `sir_flash_lite` 均完整解析了修改目标与命令语义，**965 次（97.6%）直接以 `Severity=0, Confidence=9–10` 放行**，没有任何一例因 MCP 格式导致误拦截。

### 7.2 将串行 Tier 2 云端审核次数与阻塞耗时硬压成 `1/N`
由于 Tier 2 审核严格串行执行（并发度 = 1，单次阻塞 `1.0–1.7 s`，P90 达 `1.3–2.6 s`），`agy-fast` 通过批处理（真实编码轨迹实测平均每次打包 **`4.15×–4.9×`** 个逻辑操作）直接把审核固定税压成 `1/N`：

| 典型工程任务（修改 5 个文件共 10 处 + 执行 3 条校验命令） | 原生逐条调用路径 | `agy-fast` 批合并路径 | 安全审核环节收益 |
| :--- | :---: | :---: | :--- |
| 工具调用构成 | `10× edit_file` + `3× run_command` | `1× apply_edits`（可内联 `verify`）+ `0–1× run_checks` | 工具调用数 **-85% ~ -92%** |
| 串行 Tier 2 云端审核次数 | **13 次** | **1–2 次** | 审核次数 **压缩至 `1/6 ~ 1/13`** |
| 仅安全审核一项的串行阻塞估算 | **~14–22 秒** | **~1.1–2.8 秒** | 审核耗时 **-85% ~ -92%** |
| 格式化轨迹上行次数 | `13×`（最高各 `~48 KB`） | `1–2×` | 审核上行流量同比例骤降 |
| 触发下一轮 `>60s` Prompt Cache 失效风险 | 高（叠加流式等待与命令执行极易超 60s） | 极低 | 实测 `>60s` 轮次由 `31.2%` 降至 `7.4%` |

### 7.3 同步收敛 Tier 3（`~5–6 s` / `~300 KB` 上行）升级暴露面与碎片误判
- 当任务涉及修改规则文件、调整单测断言或执行构建/发布命令时，单次触发 Tier 2 + Tier 3 串联复核需阻塞 `6–8 s` 并上传约 `300 KB` 轨迹。
- `agy-fast` 将同轮关联的多处修改收敛进单次 `apply_edits`、多条检查收敛进单次 `run_checks`，既把多次独立触发 Tier 3 的风险压成一次，也让云端审核模型能在单次调用里看到完整改动意图，降低碎片化调用导致的额外升级。

### 7.4 “双层混合路由”精准吃满 Tier 1 零延迟与 Tier 2 `1/N` 两头红利
- **不花冤枉云端审核费**：规则明确将 `1–2` 个 `<=800` 行普通文件与已知行段读取保留给命中 Tier 1 `allowed_tool` 白名单的内置 `read_file`（`13–17 µs`、`0` 次云端审核），并主动抑制 `batch=1` 的无效 MCP 包装。
- **开局与静态检测同样走 `0` 审核通道**：`SessionStart` 一次性注入 `<1.5 KB` 仓库快照（`<50 ms`、`0` 次云端审核），取代开局多轮 `ls` / `git status`（省去多次 Shell 审核）；同时在 `Desktop v2.34–v2.36 / CLI v1.5.x` 上自带 `<1 ms` 纯 `stat` 检测，自动发现超 `24,000 B` 的规则文件静默截断。
- **无 4x 自定义 Agent 扣额，且零缓存失配**：`agy-fast` 不含任何自定义 Agent（`agents 0`），628 场脱敏会话实测 Prompt Cache 前缀对齐率达 **99.1%**（桌面版 `v2.34–v2.36` 达 **98.8%–99.8%**）。

### 7.5 在官方审核之外叠加一层可审计的本地纵深安全防线
- **默认工作区 `cwd` 写边界护栏**：`apply_edits` 默认拒绝越出工作区 `cwd` 的任何写入与 `verify.cwd`（含 `../`、工作区外绝对路径与软链接逃逸，`0` 文件误改），并阻止覆盖二进制/非 UTF-8 文件。
- **严格只读命令白名单与最小权限裁剪**：`batch_search` 对 `git` 强制只读子命令白名单并阻断参数注入；对高敏环境可直接通过 `--tools batch_search,quick_outline,read_slices` 切为纯只读最小权限模式。
- **透明可控的供应链安全**：零运行期依赖、打包产物未混淆公开可读、默认 `notify` 仅提醒更新（不静默替换本机代码）并支持 Release `SHA256SUMS.txt` 校验与防 Tag 劫持。
