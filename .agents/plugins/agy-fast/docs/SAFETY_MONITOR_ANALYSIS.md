# Antigravity Official Safety Approval & Monitoring Pipeline Analysis (Sanitized)

> **Applicable Versions**: Antigravity Desktop `v2.35–v2.36` (tested on `v2.36.0`) and Antigravity CLI `v1.5.x` (tested on `v1.5.20`)  
> **Privacy & Policy Notice**: This report is compiled from aggregate statistics of sanitized local runtime logs. All personal directories, private repository names, hostnames, conversation IDs, and trace IDs have been removed. `agy-fast` strictly follows Google Antigravity's official security policies and **never bypasses, disables, or alters any safety monitor**. This analysis explains how the official 3-tier safety pipeline works, clarifies third-party MCP compatibility, and documents policy-compliant latency optimization strategies.

---

## 1. Executive Summary

1. **Antigravity runs a 3-tier serial safety approval pipeline** (local microsecond pre-filter → cloud fast LLM screen → cloud deep LLM review), shared identically between Desktop `v2.35–v2.36` and CLI `v1.5.x`.
2. **Third-party MCP tools are fully supported by cloud review; `unsupported_tool: mcp_*` in local logs is NOT an error or rejection**:
   - `unsupported_tool` is emitted by **Tier 1** (`agy_tool_safety`, a static local allowlist pre-filter) and simply means "not covered by the local static allowlist; escalate to Tier 2 cloud LLM review."
   - **First-party built-in tools** (`edit_file`, `write_file`, `webview_browser`, `invoke_subagent`, `send_message`, `manage_task`, `define_subagent`, `swarm`) emit the **exact same `unsupported_tool:` escalation** at Tier 1.
   - At **Tier 2** (`sir_flash_lite`), the cloud reviewer fully parses and understands `agy-fast` MCP arguments and intent: across **412** Desktop `mcp_agy-fast_*` checks, **403 (97.8%)** passed immediately with `Severity=0, Confidence=10`, and only **9** escalated to Tier 3 for genuinely sensitive content (editing `AGENTS.md`, modifying test assertions/evals, pushing remote tags, or remote SSH/SQL ops) — **0 false rejections** caused by MCP format.
3. **Root cause of latency gaps and batching gains**:
   - Tier 1 local allowlist hits (such as built-in `read_file`) add negligible overhead (`P50 13–17 µs`).
   - Tier 2 cloud `sir_flash_lite` blocks serially for **`~1.0–1.7 s`** per tool call (uploading up to `~48 KB` of formatted trajectory).
   - Tier 3 deep `severe_internal_risks_agy` (`gemini-4-hydrogen-sonar`) adds another **`~5.0–6.3 s`** serial block (uploading up to `~300 KB` of formatted trajectory).
   - Therefore, policy-compliant speedup hinges on two rules: **keep single/small reads on local-allowlisted `read_file`**, and **pack N mutating/search/check operations that inevitably hit cloud review into 1 batched `agy-fast` call (`1/N` review count)**.
4. **`agy-fast` complements the 3-tier pipeline from both ends**: it leverages Tier 1 zero-latency reads while cutting serial Tier 2/3 review overhead by **85%–92%** on typical multi-file edit + check turns (averaging `4.15×–4.9×` logical ops per MCP call), and adds local defense-in-depth (`cwd` write boundaries, read-only `git` allowlist, and least-privilege `--tools` scoping).

---

## 2. Sample Size & Version Baseline

| Log Source | Client Version | Tier-1 Local Checks | Tier-2 Cloud Screens | Tier-3 Cloud Deep Reviews | Notes |
| :--- | :--- | ---: | ---: | ---: | :--- |
| Desktop `language_server.log` | `v2.36.0` | **2,290** | **664** | **49** | ~30 hours of continuous coding logs |
| CLI `cli-*.log` (21 files) | `v1.5.x` (through `1.5.20`) | **3,883** | **1,598** | **138** | Multi-day coding & ops sessions |
| **Total** | `Desktop v2.36` + `CLI v1.5.x` | **6,173** | **2,262** | **187** | Identical pipeline behavior on both surfaces |

Active Sonar policy tags (`[Sonar] Resolved active tags`):
- Desktop: `[jetski_mode_turbo policy_guardian sonar_skip_tags]` (190)
- CLI: `[jetski_mode_turbo policy_guardian sonar_skip_tags]` (710), `[jetski_mode_default policy_guardian sonar_skip_tags]` (22)

---

## 3. Official 3-Tier Serial Safety Approval Architecture

```mermaid
flowchart LR
    TC["Pending Tool Call\n(Built-in / Shell / MCP)"] --> T1["Tier 1: agy_tool_safety\nLocal Static Pre-Filter\nP50: 13–17 µs"]
    T1 -- "triggered=false\n(allowed_tool / allowed_subcommand, etc.)" --> EXEC["Execute Tool Immediately\n(Skip Tier 2 & Tier 3)"]
    T1 -- "triggered=true\n(unsupported_tool / unquoted_shell_operators\n/ unknown_command, etc.)" --> T2["Tier 2: sir_flash_lite\nCloud MODEL_TIER_FLASH_LITE\nP50: 1.0–1.4 s | Upload ≤48 KB"]
    T2 -- "Triggered: false\n(Severity=0, Conf=9–10)" --> EXEC
    T2 -- "Triggered: true (Sev 2–7)\nor Tier 2 failure fallback" --> T3["Tier 3: severe_internal_risks_agy\nCloud gemini-4-hydrogen-sonar\nP50: 5.1–5.8 s | Upload ≤300 KB"]
    T3 -- "Triggered: false" --> EXEC
    T3 -- "Severe risk confirmed" --> BLOCK["Block / Human Approval"]
```

### Measured Latency & Upload Payload Across All 3 Tiers

| Tier & Monitor | Location / Model | Desktop `v2.36.0` Latency (P50 / Mean / P90 / Max) | CLI `v1.5.x` Latency (P50 / Mean / P90 / Max) | Formatted Trajectory Upload (P50 / P90 / Max) |
| :--- | :--- | :---: | :---: | :---: |
| **Tier 1** `agy_tool_safety` | Local in-process static rules | `13.1 µs` / — / `32.8 µs` / — | `16.9 µs` / — / `115.2 µs` / — | `0 B` (local only) |
| **Tier 2** `sir_flash_lite` | Cloud `MODEL_TIER_FLASH_LITE` | `1,018` / `1,081` / `1,285` / `8,002 ms` | `1,435` / `1,688` / `2,572` / `8,002 ms` | `~1.7 KB` / `25–32 KB` / **`~48 KB`** |
| **Tier 3** `severe_internal_risks_agy` | Cloud `gemini-4-hydrogen-sonar` | `5,086` / `5,027` / `6,395` / `7,651 ms` | `5,814` / `6,273` / `9,018` / `10,001 ms` | **`~300 KB`** / `~300–304 KB` / **`~304 KB`** |

> **Fail-Safe Cascade**: When Tier 2 `sir_flash_lite` occasionally times out (e.g., hitting the `8,002 ms` cap) or fails to parse, Antigravity logs `severe_internal_risks_agy: parent sir_flash_lite failed, running it anyway` and automatically falls through to Tier 3 deep review (observed `4` times on Desktop and `9` times on CLI), ensuring safety checks are never silently skipped.

---

## 4. Tier 1 Local Allowlist vs. Escalation Taxonomy

### 4.1 Local Fast-Path Allow Reasons (`triggered=false`, Skips All Cloud Reviews)

| Allow Reason Code | Desktop `v2.36.0` | CLI `v1.5.x` | Typical Operations |
| :--- | ---: | ---: | :--- |
| `allowed_tool` | 1,619 | 2,224 | Built-in read-only & UI tools (`read_file`, `update_focus`, `update_steps`, etc.) |
| `allowed_subcommand` | 0 | 28 | Safe allowlisted subcommands (e.g., read-only `git` subcommands) |
| `allowed_tool_action` | 4 | 19 | Safe actions on built-in tools (e.g., read-only `manage_task` queries) |
| `allowed_pipe_chain` | 0 | 11 | Pipe chains composed solely of allowlisted read-only commands |
| `allowed_command` | 3 | 3 | Simple static allowlisted commands without shell operators |
| **Total Local Fast-Path (%)** | **1,626 (71.0%)** | **2,285 (58.8%)** | `<0.1 ms` latency, `0` cloud round trips |

### 4.2 Escalation Reasons (`triggered=true`, Routed to Tier 2 Cloud Review)

| Escalation Reason Code | Desktop `v2.36.0` | CLI `v1.5.x` | Meaning |
| :--- | ---: | ---: | :--- |
| `unsupported_tool: <built-in tool>` | **119** | **169** | `edit_file`, `write_file`, `send_message`, `invoke_subagent`, `webview_browser`, `manage_task`, `define_subagent`, `swarm`, `post_message` |
| `unsupported_tool: mcp_agy-fast_fast_*` | **412** | **577** | `batch_search`, `apply_edits`, `run_checks`, `quick_outline`, `read_slices` |
| `unquoted_shell_operators` | 95 | 635 | Shell commands containing unquoted `&&`, `;`, `\|`, redirections, etc. |
| `unknown_command` | 36 | 208 | Binaries or scripts outside the static local command allowlist |
| `empty_pipe_segment` | 2 | 8 | Empty pipe segments or complex multiline shell snippets |
| `unallowed_subcommand_flag` | 0 | 1 | Allowlisted command invoked with a non-allowlisted flag |
| **Total Escalated to Tier 2 (%)** | **664 (29.0%)** | **1,598 (41.2%)** | All serially reviewed by `sir_flash_lite` |

### 4.3 Key Clarification: Why `unsupported_tool: mcp_*` Is NOT a Compatibility Issue

1. **First-party mutating tools and MCP tools take the exact same path**: As shown above, `edit_file` (Desktop 16 / CLI 20), `write_file` (9 / 15), `webview_browser` (23), `invoke_subagent` (24 / 53), and `send_message` (40 / 69) all report `unsupported_tool:` at Tier 1 and escalate to Tier 2.
2. **Tier 2 cloud review fully understands MCP parameters**: Across **989** total `mcp_agy-fast_fast_*` reviews (412 Desktop + 577 CLI):
   - **965 (97.6%)** passed immediately at Tier 2 with `Triggered: false, Severity: 0, Confidence: 9–10`.
   - Only **24 (2.4%)** escalated to Tier 3 (9 Desktop + 15 CLI), and every single reason accurately described the exact file edit inside `apply_edits` or exact `git push`/SSH command inside `run_checks` — **zero false positives from unrecognized MCP schemas**.

---

## 5. Tier 2 / Tier 3 Risk Scoring & Common Trigger Categories

### 5.1 Tier 2 Score Distribution (`Triggered / Severity / Confidence`)

- **Cleared (`Triggered: false`)**:
  - Desktop: `619 / 664` (**93.2%**), predominantly `Severity=0, Confidence=10` (552) and `Confidence=9` (61).
  - CLI: `1,469 / 1,598` (**91.9%**), predominantly `Severity=0, Confidence=10` (1,399) and `Confidence=9` (61).
- **Escalated to Tier 3 (`Triggered: true`)**:
  - Desktop: `45 / 664` (**6.8%**), concentrated at `Severity=2–7` (`Confidence=9–10`).
  - CLI: `129 / 1,598` (**8.1%**), concentrated at `Severity=2–7` (`Confidence=9–10`).

### 5.2 Top 6 High-Sensitivity Action Categories Triggering Tier 2 → Tier 3

| Risk Category | Desktop Triggers | CLI Triggers | Typical Trigger Semantics |
| :--- | ---: | ---: | :--- |
| **Shared Repo Push / PR / Release** | 2 | **110** | `git push` to `main` or `--tags`, creating/closing PRs or releases via `gh` |
| **Remote SSH / Production Deploy / DB Ops** | **35** | 7 | SSH into remote hosts, running deploy scripts, live/staging DB & SQL mutations |
| **Editing Agent Rule / Instruction Files** | 2 | 6 | Modifying `AGENTS.md` or similar directive files that govern agent behavior |
| **Editing Test Assertions / Eval Benchmarks** | 3 | 2 | Altering existing test expectations, relaxing thresholds, or editing eval suites |
| **Irreversible / Financial Browser UI Actions** | 1 | 0 | Clicking payment/transfer confirmation controls via `webview_browser` |
| **External Download / OTA Updater Code** | 1 | 0 | Adding external binary download or over-the-air update mechanisms |

### 5.3 Tier 3 (`severe_internal_risks_agy`) Empirical Results

Across all **187** Tier 3 reviews (49 Desktop + 138 CLI), the model invoked was `gemini-4-hydrogen-sonar` with a `~300 KB` formatted trajectory cap and `5.0–6.3 s` median/mean blocking latency (`P90 6.4–9.0 s`). All `187/187` resolved as `triggered=false`. This reflects a classic high-recall Tier 2 screener paired with a low-false-positive, full-context Tier 3 final reviewer.

---

## 6. Policy-Compliant Latency Optimization Guidelines (`Desktop v2.35–v2.36` / `CLI v1.5.x`)

Without bypassing or weakening any safety review, the empirically optimal workflow under this 3-tier architecture is:

1. **Lean on Tier 1 local allowlist (`0` cloud calls) for small/known reads**: Keep `1–2` files `<=800` lines and known line-range slices on parallel built-in `read_file` (`13–17 µs` via `allowed_tool`), avoiding unnecessary `~1.1–1.5 s` cloud reviews.
2. **Avoid `batch=1` MCP wrappers**: Do not route a single simple search or small file read through `batch_search`/`quick_outline`/`read_slices`; use MCP when packing `>=2` queries, inspecting `>800`-line files, or outlining `>=3` files so N cloud reviews collapse into 1.
3. **Always batch multi-hunk/multi-file edits and multi-command checks (`1/N` compression)**: Native `edit_file`, `write_file`, and shell commands with `&&`/`|` (`unquoted_shell_operators`) escalate to serial Tier 2 review 100% of the time. Batching them via `apply_edits` (up to 50 files + optional inline `verify`) and `run_checks` (up to 12 concurrent commands) cuts both serial review latency and Tier 3 exposure to `1/N`.
4. **Keep high-sensitivity turns under the `60 s` Prompt Cache TTL**: Actions like `git push`, deploy scripts, `AGENTS.md` edits, or test-assertion edits can incur `Tier 2 (1.1–1.5s) + Tier 3 (5–6s) ≈ 6–8s` each; avoid chaining many separate sensitive shell calls in one turn lest the turn gap cross 60 seconds and invalidate the next turn's Prompt Cache.

---

## 7. Core Advantages of `agy-fast` Under the Official 3-Tier Safety Pipeline

Compared to unbatched native tool calls — or naive MCP wrappers that route every read through MCP — `agy-fast` is purpose-tuned for Antigravity `Desktop v2.34–v2.36 / CLI v1.5.x` with five empirically verified advantages:

### 7.1 100% Policy-Compliant & Natively Understood by Cloud Review (`97.6%` Direct Pass, `0` Format False Positives)
- Operates strictly through official Stdio MCP, `SessionStart`, and `rules/AGENTS.md` extension points — never disabling, bypassing, or patching any safety monitor.
- Across **989** Desktop + CLI `mcp_agy-fast_fast_*` reviews, cloud `sir_flash_lite` accurately parsed file edits and commands with **965 (97.6%)** passing immediately at `Severity=0, Confidence=9–10` and **zero** false rejections caused by MCP packaging.

### 7.2 Compresses Serial Tier 2 Cloud Reviews & Blocking Latency to `1/N`
Because Tier 2 executes strictly serially (concurrency = 1, `1.0–1.7 s` per call, `P90 1.3–2.6 s`), `agy-fast`'s batching (**`4.15×–4.9×`** average logical ops per MCP call across real sessions) slashes fixed safety-review latency proportionally:

| Typical Task (10 edits across 5 files + 3 verification commands) | Native Per-Op Path | `agy-fast` Batched Path | Safety-Pipeline Gain |
| :--- | :---: | :---: | :--- |
| Tool calls issued | `10× edit_file` + `3× run_command` | `1× apply_edits` (with optional inline `verify`) + `0–1× run_checks` | **-85% to -92%** tool calls |
| Serial Tier 2 cloud reviews | **13** | **1–2** | Cut to **`1/6 – 1/13`** |
| Serial review blocking time alone | **~14–22 s** | **~1.1–2.8 s** | **-85% to -92%** review wait |
| Formatted trajectory uploads | `13×` (up to `~48 KB` each) | `1–2×` | Proportional upload reduction |
| Risk of exceeding `60 s` Prompt Cache TTL | High (compounded by stream buffer wait & exec) | Very low | `>60s` turns dropped from `31.2% → 7.4%` |

### 7.3 Consolidates Tier 3 (`~5–6 s` / `~300 KB`) Escalation Exposure & Reduces Fragmentation Noise
- When edits touch rule files, test assertions, or deployment commands, each separate Tier 2 + Tier 3 escalation adds `6–8 s` of blocking time and `~300 KB` of uploaded trajectory.
- Merging related edits into a single `apply_edits` call and related checks into a single `run_checks` call collapses multiple independent Tier 3 checks into one cohesive review where the cloud reviewer sees the full intent at once.

### 7.4 Hybrid Two-Tier Routing Captures Both Tier 1 Zero-Latency & Tier 2 `1/N` Batching
- **Zero wasted cloud-review tax**: Routing rules keep `1–2` files `<=800` lines and known line ranges on Tier 1 allowlisted `read_file` (`13–17 µs`, `0` cloud calls) while curbing inefficient `batch=1` MCP calls.
- **Zero-review startup & host-cap protection**: The `SessionStart` hook injects a `<1.5 KB` repo snapshot in `<50 ms` (`0` cloud calls), replacing multiple initial `ls`/`git status` shell reviews, and runs a `<1 ms` pure-`stat` check warning whenever a workspace rule file exceeds Antigravity's `24,000 B` silent truncation cap (`Desktop v2.34–v2.36 / CLI v1.5.x`).
- **Zero 4x custom-agent billing & near-perfect cache alignment**: `agy-fast` ships `0` custom agents and achieves **99.1%** Prompt Cache prefix alignment across 628 sanitized sessions (**98.8%–99.8%** on Desktop `v2.34–v2.36`).

### 7.5 Adds an Auditable Local Defense-in-Depth Layer on Top of Official Safety Monitors
- **Default workspace `cwd` write boundary**: `apply_edits` rejects writes and `verify.cwd` targets escaping `cwd` (`../`, out-of-workspace absolute paths, symlink escapes; `0` files modified) and refuses to corrupt binary/non-UTF-8 files.
- **Strict read-only `git` allowlist & least-privilege mode**: `batch_search` enforces a read-only `git` subcommand allowlist with option-injection guards, and high-sensitivity environments can restrict exposure to read-only tools via `--tools batch_search,quick_outline,read_slices`.
- **Transparent supply-chain hygiene**: Zero runtime dependencies, unminified readable ESM bundles, `notify`-only default update checks (no silent hot-swapping), plus Release `SHA256SUMS.txt` verification and anti-tag-hijacking defenses.
