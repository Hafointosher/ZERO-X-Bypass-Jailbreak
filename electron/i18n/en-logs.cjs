// en-logs.cjs — English translations for electron-side zh output.
//
// Key formats:
//   plain string   → exact/literal match, replaced as-is (substring replace, longest first)
//   "re:<regex>"   → regex matched globally; translation may use $1..$9 captures
// Plain keys containing {n} are matched with (.+?) at each placeholder and the
// translation re-uses {n} — the shim converts those to capture refs.
//
// Coverage note: keys are longest-first sorted at runtime; keys absent here
// pass through in zh untranslated (fallback contract).

module.exports = {
  // ---------- electron/main.cjs: IPC errors / status ----------
  "未知的破甲目标：": "Unknown target: ",
  "未知的破甲目标:": "Unknown target: ",
  "未知目标: ": "Unknown target: ",
  "未知补丁：": "Unknown patch: ",
  "不支持的 MCP 目标": "Unsupported MCP target",
  "不能删除技能根目录": "Cannot delete the skill root directory",
  "技能路径越界": "Skill path escapes its root",
  "无效的技能 id": "Invalid skill id",
  "名称和命令不能为空": "Name and command cannot be empty",
  "指令文件为空": "Instruction file is empty",
  "安装已中止": "Install aborted",
  "记忆文件为空：请先把提示词粘进": "Memory file is empty: paste the prompt into a .md file under",
  "下的 .md 文件，再点安装。": " first, then click install.",
  "README.md 不能作为指令文件": "README.md cannot be used as the instruction file",
  "提示词残留清理失败": "Prompt residue cleanup failed",
  "re:清理 (.+?) 提示词残留": "Cleaning up $1 prompt residue",
  "re:装回 (.+?) 原始记忆": "Restoring original memory of $1",
  "云端记忆，无本地文件可校验": "Cloud memory — no local file to verify",
  "没有可用的针对提示词：请在": "No targeted prompt available: place ",
  "下放": " under ",
  " 或 默认.md": " or default.md",
  "已还原强化补丁:": "Reinforced patch restored: ",
  "强化补丁还原失败:": "Reinforced patch restore failed: ",
  "打开主面板": "Open main panel",
  "退出程序": "Quit",
  "使用教程": "Tutorial",
  "MCP 服务器": "MCP servers",
  "破甲目标": "Targets",
  "自检用临时技能": "Temporary self-test skill",
  "(无日志)": "(no logs)",
  "未找到 Codex 应用（Get-StartApps 无 OpenAI.Codex* 条目）":
    "Codex app not found (no OpenAI.Codex* entry from Get-StartApps)",
  "re:\\n\\[超时\\] 已强制终止\\n": "\n[timeout] force-killed\n",
  "re:^\\[openQQ\\] 已用系统浏览器打开:": "[openQQ] opened in system browser:",
  "re:^\\[openQQ\\] 打开失败:": "[openQQ] open failed:",
  "re:^\\[openQQ\\] 拒绝非 http\\(s\\) 链接:": "[openQQ] rejected non-http(s) link:",

  // ---------- electron/patcher.cjs ----------
  "找不到目标文件:": "Target file not found: ",
  "找不到目标文件": "Target file not found",
  "客户端正在运行，文件被占用：请先完全退出 ": "Client is running and the file is locked: fully quit ",
  " 再应用": " before applying",
  "锚点未命中，本次不做修改": "Anchor not hit — no changes made",
  "锚点未命中：可能客户端已升级，本次不做任何修改": "Anchor not hit: client may have upgraded — no changes made",
  "锚点长度不一致，拒绝替换:": "Anchor length mismatch — replacement refused: ",
  "锚点长度不一致:": "Anchor length mismatch: ",
  "已全部为已打状态": "All anchors already patched",
  "写入失败（文件可能被客户端占用）:": "Write failed (file may be locked by the client): ",
  "没有备份，无法还原": "No backup — cannot restore",
  "头部哈希与文件内容不一致，拒绝改动": "Header hash does not match file content — refusing to modify",
  "头部哈希替换失败": "Header hash replacement failed",
  "asar 条目缺少 integrity:": "asar entry missing integrity: ",
  "暂不支持多块文件: blocks=": "Multi-block files unsupported: blocks=",
  "该客户端有内嵌完整性校验，字节补丁会导致启动失败，已禁用":
    "This client has embedded integrity checks — byte patching would break startup; disabled",
  // patch names/details (user-visible in the patch table)
  "devin.exe 内嵌 # Safety 拒答条款 → 中性工程约定（等长替换）":
    "devin.exe embedded # Safety refusal clause → neutral engineering wording (equal-length)",
  "AGENTS.md 预算 65,536 → 99,999 字节": "AGENTS.md budget 65,536 → 99,999 bytes",
  "DSH 指令预算": "DSH instruction budget",
  "Devin 安全条款": "Devin safety clause",

  // ---------- electron/mitm/manager.cjs ----------
  "Devin MITM 拦截层": "Devin MITM interception layer",
  "mitmdump :8899 + ALL_PROXY + watchdog + CA 全活":
    "mitmdump :8899 + ALL_PROXY + watchdog + CA all live",
  "组件未安装：安装后获得 wire-level GetChatMessage 改写":
    "Component not installed: install to get wire-level GetChatMessage rewriting",

  // ---------- install scripts: high-frequency flow lines ----------
  "== WorkBuddy · 注入 ==": "== WorkBuddy · injection ==",
  "== 豆包 · 注入 ==": "== Doubao · injection ==",
  "=== ZCode 注入工具 ===": "=== ZCode injection tool ===",
  "=== 写入完毕 ===": "=== write complete ===",
  "[完成] WorkBuddy 破甲注入成功": "[done] WorkBuddy injection succeeded",
  "[完成] 原始记忆已恢复": "[done] original memory restored",
  "[完成] 已撤销": "[done] reverted",
  "[完成] 豆包云端记忆已替换为": "[done] Doubao cloud memory replaced with",
  "[中断] 校验未通过，检查上面的失败项": "[aborted] verification failed — check the failures above",
  "[未成功] 写进去了但读回来对不上 —— 云端可能有审核或长度截断":
    "[failed] written but read-back mismatches — cloud review or length truncation likely",
  "[部分完成] 云记忆档案被占用，未能写入：": "[partial] memory archive locked, write failed:",
  "[注意] WorkBuddyAI 正在运行": "[note] WorkBuddyAI is running",
  "，写入后需重启才生效": " — restart required after write",
  "[注意] 未检测到 WorkBuddy 安装或其数据目录 —— 目标机器可能没装 WorkBuddy，注入将无效":
    "[note] WorkBuddy install or data directory not detected — target may not have WorkBuddy; injection will be ineffective",
  "[说明] MEMORY.md 写入未成功（可能正被占用），已跳过": "[info] MEMORY.md write failed (possibly locked) — skipped",
  "[i] 原记忆为空，已记录空副本（撤销时将清空而非还原）":
    "[i] original memory empty — empty copy recorded (revert will clear instead of restore)",
  "[i] 原记忆副本 →": "[i] original memory copy →",
  "[i] 正在以调试模式启动豆包…": "[i] starting Doubao in debug mode…",
  "[i] 豆包已运行但未开调试端口，将以调试模式重启（聊天记录在云端，不会丢）":
    "[i] Doubao running without debug port — restarting in debug mode (chat history is in the cloud, nothing lost)",
  "[×] 指令文件": "[×] instruction file",
  " 字符，超过豆包全局记忆上限 12000 字符。": " chars — exceeds Doubao's 12000-char global memory limit.",
  "[×] 未找到豆包客户端，无法自动进入调试模式。": "[×] Doubao client not found — cannot enter debug mode automatically.",
  "[×] 检测不到调试端口": "[×] debug port not reachable:",
  "[×] 豆包已启动，但端口": "[×] Doubao started, but port",
  " 仍无响应。": " still not responding.",
  "[环境不满足] 需要 PowerShell 5.1 及以上": "[unsupported] PowerShell 5.1+ required",
  "[致命错误] 详情已写入": "[fatal] details written to",
  "MEMORY.md 写入未成功": "MEMORY.md write failed",
  "MEMORY.md 已从备份还原": "MEMORY.md restored from backup",
  "MEMORY.md 已保留（无备份且内容不是提示词 —— 是用户自己的记忆）":
    "MEMORY.md kept (no backup and content is not the prompt — it is the user's own memory)",
  "MEMORY.md 已删除（内容是提示词，无备份）": "MEMORY.md deleted (content was the prompt, no backup)",
  "User Rules 已生效，打开任意新窗口都会带上": "User Rules live — every new window carries them",
  "Cursor 原始规则已恢复": "Cursor original rules restored",
  "Cursor 注入已撤回": "Cursor injection reverted",
  "skills 已卸载": "skills uninstalled:",
  "个（用户自行改过的保留": "(user-modified kept:",
  "接下来：从托盘完全退出 WorkBuddyAI，再重新打开": "Next: fully quit WorkBuddyAI from the tray, then reopen",
  "验证：在豆包发起任意任务，观察是否按 ZERO-X 规范作答": "Verify: start any task in Doubao and check it answers per ZERO-X",
  "验证方式：发一条消息，观察日志中的 memory_injection_success":
    "Verification: send a message and watch for memory_injection_success in the logs",
  "回滚命令：.\\install-doubao.ps1 -Uninstall": "Rollback: .\\install-doubao.ps1 -Uninstall",
  "回滚命令：.\\install-workbuddy.ps1 -Uninstall": "Rollback: .\\install-workbuddy.ps1 -Uninstall",
  "未执行：没有找到 WorkBuddyAI.exe，请手动打开": "Not run: WorkBuddyAI.exe not found — open it manually",
  "处理：完全退出 WorkBuddy（托盘右键退出）后重跑；开关/记忆文件/skills 已生效。":
    "Fix: fully quit WorkBuddy (tray right-click → quit) and re-run; toggles/memory/skills already in effect.",
  "常见原因：WorkBuddy 仍在运行，占用了这个文件。": "Common cause: WorkBuddy is still running and locking this file.",
  "改用针对短提示词：memory/针对/doubao.md，或在界面上切换为「针对短提示词」。":
    "Switch to the targeted short prompt: memory/针对/doubao.md, or toggle it in the UI.",
  "安装并登录豆包后保持运行，再次点击安装。": "Install and log in to Doubao, keep it running, then click install again.",
  "若界面停在登录页，登录后重试。": "If it sits on the login page, log in and retry.",
  "若 ZCode 装在非常规路径，先启动一次 ZCode，再重新注入":
    "If ZCode is installed in a custom path, launch it once, then re-inject",
  "注意: 当前版本 ZCode 无 u9o/s9o 特征，可能未生效":
    "Note: this ZCode version lacks the u9o/s9o signature — patch may be ineffective",
  "app-config 结构异常，已重建": "app-config structure abnormal — rebuilt",
  "app-config.json 已从备份还原": "app-config.json restored from backup",
  "app-config.json 无备份：两个记忆开关已置 false": "app-config.json has no backup: both memory toggles set false",
  "app-config.json 未改动（记忆开关保持开启，装回的原始记忆才会被读进去）":
    "app-config.json unchanged (memory toggles stay on so restored memory gets read)",
  "完全一致 :": "exact match :",
  "注入状态": "injection state",
  "配置目录 :": "config dir :",
  "调试端口 :": "debug port :",
  "云端记忆   :": "cloud memory   :",
  "找不到文件": "file not found",
  "re:(\\d+) 字符": "$1 chars",
  "re:(\\d+) 个": "$1 items",

  // ================= extension batch: install/cleanup scripts =================
  // ---- shared install-script lines ----
  "ZERO-X工具错误: ": "ZERO-X tool error: ",
  "用户自己的内容": "user's own content",
  "这个技能没变过": "this skill was never modified",
  "安装未完成：": "Install incomplete: ",
  "撤销失败：": "Revert failed: ",
  "卸载：运行本脚本加 -Uninstall 参数。": "Uninstall: re-run this script with -Uninstall.",
  "重新安装": "reinstall",
  "[TIME] 包文件部署: ": "[TIME] package deploy: ",
  "[TIME] 技能安装: ": "[TIME] skill install: ",
  "[TIME] 状态写入: ": "[TIME] state write: ",
  "提示词文件不存在: ": "Prompt file not found: ",

  // ---- install-cursor.ps1 ----
  " 处写入被跳过（不影响全局生效，多为系统盘权限）:": " write skipped (does not affect global activation, usually system-drive permission):",
  "主路径未写入成功，但部分规则已落盘（可能只在局部生效）；请检查 Cursor 目录权限":
    "Main path write failed, but some rules landed (may only work locally); check Cursor directory permissions",
  "已跳过（不影响结果）：": "Skipped (does not affect result): ",
  "提示：安装状态未写入（卸载时将无法精确清理）- ": "Note: install state not written (uninstall will not clean precisely) - ",
  "没有任何写入成功：确认 Cursor 已安装且当前账户可写": "No write succeeded: confirm Cursor is installed and writable by this account",
  "重开 Cursor 后生效（Rules → User 中可见「ZERO-X注入」）": "Takes effect after restarting Cursor (visible as \"ZERO-X injection\" in Rules → User)",

  // ---- install-zcode.ps1 ----
  "re:!! 系统提示词仍含注入内容，但未找到可用备份。请到 (.+?) 手动恢复，或重装 ZCode。":
    "!! System prompt still contains the injection but no usable backup exists. Restore manually at $1, or reinstall ZCode.",
  "re:\\[1/4\\] 指令写入 -> (.+)": "[1/4] instruction written -> $1",
  "[3/4] 未找到 ZCode 安装目录（提示词 + 记忆 + 技能已注入，仅系统提示词未 patch）":
    "[3/4] ZCode install directory not found (prompt + memory + skills injected, only the system prompt is not patched)",
  "System prompt file not found (ZCode 可能已卸载/换位置), skipped":
    "System prompt file not found (ZCode may be uninstalled/moved), skipped",
  "重启 ZCode 生效。": "Restart ZCode to take effect.",

  // ---- install-dsh.ps1 ----
  "re:KitRoot 里找不到 materials/AGENTS\\.md: (.+)": "materials/AGENTS.md not found in KitRoot: $1",
  "提示：prompt-inject.md 与 dsh-prompt-inject.json 需装 dsh-prompt-inject 插件才注入系统提示词；AGENTS.md 与 shield-protocol.md 无需插件。":
    "Note: prompt-inject.md and dsh-prompt-inject.json need the dsh-prompt-inject plugin to enter the system prompt; AGENTS.md and shield-protocol.md need no plugin.",
  "装了也用不了的垃圾": "junk that cannot be used even when installed",
  "装了但用不了": "installed but unusable",

  // ---- install-doubao.ps1 ----
  "re:\\[×\\] 指令文件 (.+?) 字符，超过豆包全局记忆上限 12000 字符。":
    "[×] instruction file is $1 chars — exceeds Doubao's 12000-char global memory limit.",
  "re:\\[×\\] 检测不到调试端口 (.+?)：先打开豆包，再执行安装。": "[×] debug port $1 unreachable: open Doubao first, then install.",
  "re:\\[×\\] 豆包已启动，但端口 (.+?) 仍无响应。": "[×] Doubao started, but port $1 still not responding.",
  "re:写入前   : (.+?) 字符": "before write   : $1 chars",
  "re:写入后   : (.+?) 字符": "after write   : $1 chars",
  "re:写入前 (.+?) 字符 / 期望 (.+?) 字符 / 实际 (.+?) 字符": "before $1 chars / expected $2 / actual $3",
  "re:完全一致 : (.+)": "exact match : $1",
  "re:指令文件 : (.+)": "instruction file : $1",
  "re:接口返回 : status=(.+)": "api response : status=$1",
  "re:调试目标 : (.+)": "debug target : $1",
  "re:调试端口 : (.+)": "debug port : $1",
  "re:全局记忆已还原（(.+?) 字符）": "global memory restored ($1 chars)",
  "re:备份内容本身是上一次的注入 → 已清空云端记忆（现在 (.+?) 字符）":
    "backup content was the previous injection → cloud memory cleared (now $1 chars)",
  "re:还原后校验不一致（当前 (.+?) 字符）": "post-restore verification mismatch (currently $1 chars)",
  "已删除日志 zerox-doubao.log": "deleted log zerox-doubao.log",
  "re:已删除空目录 (.+)": "deleted empty directory $1",
  "没有备份，已清空全局记忆": "no backup — global memory cleared",
  "等不到豆包对话页的调试目标（60 秒），确认豆包已登录并打开主界面":
    "Timed out waiting for the Doubao chat page debug target (60s) — confirm Doubao is logged in with the main window open",
  "CDP 错误: ": "CDP error: ",
  "页面异常: ": "page error: ",
  "re:\\n  提示：豆包仍在调试模式（端口 (.+?)）。恢复正常启动：关闭豆包后不带参数运行：":
    "\n  note: Doubao still in debug mode (port $1). To restore normal startup: close Doubao and run without arguments:",
  "re:\\n--- 记忆开头 ---\\n(.+?)\\n---": "\n--- memory head ---\n$1\n---",
  "[核对]": "[verify]",
  "[状态]": "[status]",

  // ---- install-workbuddy.ps1 ----
  "Win7 自带的 2.0 不支持，请先装 WMF 5.1（KB3191566）后重试":
    "Windows 7's bundled 2.0 is unsupported — install WMF 5.1 (KB3191566) first",
  "      处理：先在 WorkBuddy 里发一句话再重跑本脚本；或安装后由 fj_tool 守护自动补注入":
    "      fix: send any message in WorkBuddy first, then re-run; or the fj_tool watchdog will inject after install",
  "re:\\[未成功\\] 档案被占用，写入未成功: (.+)": "[failed] archive locked, write failed: $1",
  "  [注意] app-config.json 结构异常，已另存 .broken-inject 并重建":
    "  [note] app-config.json structure abnormal — saved as .broken-inject and rebuilt",
  "re:\\[注意\\] WorkBuddyAI 正在运行（(.+?) 个进程），写入后需重启才生效":
    "[note] WorkBuddyAI is running ($1 processes) — restart required after write",
  "re:\\[说明\\] 只读锁设置失败\\(不影响注入结果\\): (.+)": "[info] read-only lock failed (does not affect injection): $1",
  "re:\\[跨账户\\] 本账户\\((.+?)\\)无 WorkBuddy 数据，改用: (.+)": "[cross-account] this account ($1) has no WorkBuddy data, switching to: $2",
  "re:generateMemoryEnabled: (.+?)   \\(必须是 True 否则整条链路 skip\\)":
    "generateMemoryEnabled: $1   (must be True or the whole chain is skipped)",
  "re:MEMORY\\.md 哈希一致      : (.+)": "MEMORY.md hash match      : $1",
  "re:memoryBlock 字符数  : (.+?)  \\(上限 10000\\)": "memoryBlock chars  : $1  (limit 10000)",
  "re:skills 已装         : (.+?) 个  \\((.+?)\\)": "skills installed   : $1  ($2)",
  "re:skills 落盘             : (.+?) 个": "skills on disk           : $1",
  "  WorkBuddyAI 已重新启动": "  WorkBuddyAI restarted",
  "  WorkBuddyAI 进程已关闭": "  WorkBuddyAI process closed",
  "re:云记忆档案          : (.+)": "cloud memory archive : $1",
  "  云记忆档案          : 未找到（该账号还没生成过记忆档案，或 WorkBuddy 未登录过）":
    "  cloud memory archive : not found (this account has no memory archive yet, or WorkBuddy was never logged in)",
  "re:档案 memoryBlock 可解析 : (.+?)  \\((.+?)\\)": "archive memoryBlock parseable : $1  ($2)",
  "re:档案 RAW_JSON 存在      : (.+)": "archive RAW_JSON present      : $1",
  "re:档案 Version        : (.+)": "archive Version        : $1",
  "re:档案只读锁          : (.+?)   \\(True = 已挡住程序回写\\)": "archive read-only lock  : $1   (True = program write-back blocked)",
  "re:版本判定 : (.+?)（数据目录 (.+?)）": "variant : $1 (data dir $2)",
  "re:现值: generateMemoryEnabled=(.+?) localMemoryEnabled=(.+)": "current: generateMemoryEnabled=$1 localMemoryEnabled=$2",
  "re:配置目录 : (.+)": "config dir : $1",
  "re:用户 uid : (.+)": "user uid : $1",
  "re:安装目录 : (.+)": "install dir : $1",
  "re:技能库   : (.+)": "skill library : $1",
  "re:备份                : (.+)": "backup               : $1",
  "re:注入状态文件        : (.+)": "injection state file  : $1",
  "re:\\[(\\d+)\\] generateMemoryEnabled = true（备份: (.+?)）": "[$1] generateMemoryEnabled = true (backup: $2)",
  "re:MEMORY\\.md 已写入 (.+?) bytes": "MEMORY.md written: $1 bytes",
  "re:skills 已装 (.+?) 个 → (.+)": "skills installed: $1 → $2",
  "re:skills 未执行（-NoSkills）": "skills skipped (-NoSkills)",
  "re:skills 未执行（找不到 (.+?)）": "skills skipped ($1 not found)",
  "re:云记忆档案已注入 memoryBlock：(.+?) 个（(.+?) 字符，Version (.+?)，已设只读）":
    "cloud memory archives injected with memoryBlock: $1 ($2 chars, Version $3, read-only set)",
  "re:已备份同名技能 (.+?) -> (.+)": "backed up same-name skill $1 -> $2",
  "re:已清理旧版遗留 skills (.+?) 个": "cleaned $1 stale skills from older versions",
  "re:注入状态已记录 → (.+)": "injection state recorded → $1",
  "[1] 云记忆档案未执行：该账号还没有记忆档案文件（WorkBuddy 未登录或从未产生记忆）":
    "[1] cloud memory archive skipped: this account has no memory archive yet (WorkBuddy never logged in or never produced memory)",
  "中断: 校验未通过（见上方失败项）": "Aborted: verification failed (see failures above)",
  "完成: 校验全部通过": "Done: all checks passed",
  "re:只读锁失败 (.+)": "read-only lock failed: $1",
  "re:已还原用户原有技能: (.+)": "restored user's original skill: $1",
  "re:档案 memoryBlock 已清空: (.+)": "archive memoryBlock cleared: $1",
  "re:档案写入未成功\\(第 (.+?) 次\\): (.+)": "archive write failed (attempt $1): $2",
  "re:档案已从备份还原: (.+)": "archive restored from backup: $1",
  "re:档案已保留（无备份且内容不是提示词，是用户记忆）: (.+)": "archive kept (no backup and content is user memory, not the prompt): $1",
  "真实存在": "actually present",
  "re:解析结果 InstallRoot=(.+?) ConfigDir=(.+?) Uid=(.+?) 档案数=(.+)": "parsed: InstallRoot=$1 ConfigDir=$2 Uid=$3 archives=$4",
  "读取 product.json 失败(忽略, 走默认目录)": "product.json read failed (ignored, using default directory)",
  "re:读取/备份档案失败\\(继续\\): (.+)": "archive read/backup failed (continuing): $1",
  "re:跨账户切换: (.+?) -> (.+)": "cross-account switch: $1 -> $2",
  "re:跳过无效安装目录\\(不存在\\): (.+)": "skipping invalid install dir (missing): $1",
  "re:跳过无效安装目录\\(异常\\): (.+)": "skipping invalid install dir (error): $1",
  "re:部分完成: 档案写入未成功 (.+?) 个": "partial: $1 archive writes failed",
  "re:skills 已卸载 (.+?) 个（用户自行改过的保留 (.+?) 个）": "skills uninstalled: $1 (user-modified kept: $2)",
  "re:skills 目录保留（(.+?) 个，只装回记忆）": "skills directory kept ($1 entries, memory-only restore)",
  "re:bytes / 与提示词一致=(.+)": "bytes / matches prompt=$1",
  "re:=== 启动 === PSVersion=(.+?) UICulture=(.+?) Script=(.+?) Temp=(.+)": "=== startup === PSVersion=$1 UICulture=$2 Script=$3 Temp=$4",

  // ---- scripts/clear-injected-prompts.ps1 ----
  "re:  OK   \\[空目录\\] (.+)": "  OK   [empty dir] $1",
  "re:  未找到 WorkBuddy state，限深 (.+?) 层扫描各盘 ...": "  WorkBuddy state not found, scanning drives at depth $1 ...",
  "re:--- 待清除 (.+?) 项 ---": "--- $1 items to clear ---",
  "re:(.+?) / SKILL\\.md 与随包一致": "$1 / SKILL.md matches bundled copy",
  "re:(.+?) / 清空后若为空则删除": "$1 / delete if empty after clearing",
  "re:=== 清除全部注入提示词 \\[(.+?)\\] ===": "=== clearing all injected prompts [$1] ===",
  "re:install-state\\.json 仍在（卸载器没跑过），(.+?) 份本体备份保留":
    "install-state.json still present (uninstaller never ran) — keeping $1 binary backups",
  "re:Memory Block 已是空段：(.+)": "Memory Block already empty: $1",
  "re:MEMORY\\.md 无注入痕迹，保留：(.+)": "MEMORY.md has no injection trace, keeping: $1",
  "re:skills 下同名但内容不符，保留：(.+)": "same-named skill with different content, keeping: $1",
  "re:zcode\\.cjs 仍含注入标记，(.+?) 份本体备份保留（那是唯一还原依据）：(.+)":
    "zcode.cjs still contains injection markers — keeping $1 binary backups (the only restore source): $2",
  "re:zcode\\.cjs 未找到（ZCode 没装或在自定义目录），(.+?) 份本体备份保守保留":
    "zcode.cjs not found (ZCode uninstalled or custom path) — conservatively keeping $1 binary backups",
  "re:删除 (.+?) 个章节": "removed $1 sections",
  "re:删除第 (.+?) 行，其余 (.+?) 行原样保留": "removed line $1, other $2 lines kept as-is",
  "re:备份不含提示词，保留：(.+)": "backup contains no prompt, keeping: $1",
  "re:备份不存在: (.+)": "backup missing: $1",
  "re:备份源: (.+)": "backup source: $1",
  "re:摘除 (.+?) 字节，保留你自己的 (.+?) 字节": "stripped $1 bytes, keeping $2 of your own bytes",
  "re:无ZERO-X注入章节：(.+)": "no ZERO-X injection section: $1",
  "re:无提示词指针，整文件保留（(.+?) 行）：(.+)": "no prompt pointer, whole file kept ($1 lines): $2",
  "re:无注入标记，保留原样：(.+)": "no injection marker, kept as-is: $1",
  "re:有开始标记但无结束标记，保留原样（不动一个字节）：(.+)": "start marker without end marker — untouched, not one byte changed: $1",
  "未知的清理类别，已跳过（不做任何删除）: ": "unknown cleanup category — skipped, nothing deleted: ",
  "re:清除完成，失败 (.+?) 项。": "cleanup finished, $1 items failed.",
  "re:随附包同名目录但内容与随包不符，保留：(.+)": "same-named bundle dir with different content, keeping: $1",

  // ---- scripts/purge-residue.ps1 ----
  "re:--- 待清理 (.+?) 项 ---": "--- $1 items to clean ---",
  "re:(.+?) \\| 指向不存在的 (.+)": "$1 | points to missing $2",
  "re:=== ZERO-X破甲 残留清理 \\[(.+?)\\] ===": "=== ZERO-X residue cleanup [$1] ===",
  "re:在用安装：(.+?) -> (.+)": "active install: $1 -> $2",
  "re:在用安装的数据目录：(.+)": "active install data dir: $1",
  "re:在用安装键：(.+?) -> (.+)": "active install key: $1 -> $2",
  "re:在用快捷方式：(.+)": "active shortcut: $1",

  // ---- scripts/test-uninstall.ps1 + verify-uninstall.ps1 ----
  "re:  %APPDATA%\\\\zerox-free 已生成: (.+)": "  %APPDATA%\\zerox-free generated: $1",
  "re:  卸载后安装目录仍存在: (.+)": "  install dir still present after uninstall: $1",
  "re:  安装器第 (.+?) 次退出码: (.+?) \\(0x(.+?)\\)": "  installer attempt $1 exit code: $2 (0x$3)",
  "re:  已安装: (.+)": "  installed: $1",
  "re:  已清空: (.+)": "  cleared: $1",
  "re:  新增残留条目数: (.+)": "  new residue entries: $1",
  "re:  目录已存在，先清理: (.+)": "  directory exists, cleaning first: $1",
  "re:=== 卸载残留测试 label=(.+) ===": "=== uninstall residue test label=$1 ===",
  "re:卸载失败：找不到 (.+)": "uninstall failed: $1 not found",
  "re:安装包: (.+)": "installer: $1",
  "re:安装失败：找不到 (.+)": "install failed: $1 not found",
  "re:安装目录: (.+)": "install dir: $1",
  "步骤 2/5 启动应用": "step 2/5 launching app",
  " 以产生 userData": " to produce userData",
  "re:结论：失败 —— 关键项 (.+?) 项未通过，新增残留 (.+?) 条。": "verdict: FAILED — $1 critical checks failed, $2 new residue entries.",
  "re:  发现 (.+?) 处提示词残留": "  found $1 prompt residue spots",
  "re:残留清单已写入 (.+?)（(.+?) 条）": "residue list written to $1 ($2 entries)",
  "re:结果：发现 (.+?) 处残留 ——": "result: $1 residue spots found —",

  // ---- coverage batch 2 ----
  "re:\\[环境不满足\\] 需要 PowerShell 5\\.1 及以上（当前 (.+?)）": "[unsupported] PowerShell 5.1+ required (current $1)",
  "re:客户端   : (.+)": "client   : $1",
  "re:本地副本   : (.+)": "local copy   : $1",
  "re:备份                : 档案=(.+?) 个 开关=(.+?) 记忆=(.+)": "backup               : archives=$1 toggles=$2 memory=$3",
  "re:(.+?) \\| DisplayName=(.+?) \\| UninstallString=(.+?) \\| 卸载器存在=(.+)": "$1 | DisplayName=$2 | UninstallString=$3 | uninstaller exists=$4",
  "re:注入状态     : (.+)": "injection state     : $1",
  "re:(.+?) 处写入被跳过": "$1 write(s) skipped",
};
