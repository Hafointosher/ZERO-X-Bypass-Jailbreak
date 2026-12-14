// English dictionary — keys are exact zh literals from App.tsx / targets.ts.
// Interpolation sites use {0},{1},… placeholders in the key itself.
const en: Record<string, string> = {
  // ---- nav / sections ----
  "破甲目标": "Targets",
  "记忆": "Memory",
  "技能": "Skills",
  "关于": "About",
  "目标详情": "Target details",
  "详情": "Details",
  "管理": "Manage",
  "安装": "Install",
  "卸载": "Uninstall",

  // ---- toolbar ----
  "注入模式": "Injection mode",
  "全量提示词": "Full prompt",
  "针对短提示词": "Targeted short prompt",
  "指令语言": "Instruction language",
  "中文": "中文",
  "memory/ 根目录的原始中文版": "Original zh version in memory/ root",
  "默认使用全量：注入 {0} 下的完整正文；失败后会问你是否改用针对版重试":
    "Default is full: inject the complete text under {0}; on failure you will be asked to retry with the targeted variant",
  "按目标取 针对 下的短提示词；全量失败并选择重试时使用":
    "Uses the per-target short prompt from 针对; applied when full injection fails and you choose to retry",
  " · 可用变体：{0}": " · Available variants: {0}",
  " · 未找到 memory/lang 变体": " · No memory/lang variants found",

  // ---- target cards / drawer ----
  "已安装": "Installed",
  "未安装": "Not installed",
  "强化补丁破甲": "Reinforced patch",
  "MITM 拦截层": "MITM interception layer",
  "（半开）": " (partial)",
  "rewrite-audit.log 尾部": "rewrite-audit.log tail",
  "看审计": "View audit",
  "审计 {0} 行": "Audit {0} lines",
  "装回原始记忆": "Restore original memory",
  "重启 Codex": "Restart Codex",
  "提示词来源：{0}": "Prompt source: {0}",
  "未找到 · 请先填写 memory 下的 .md": "Not found · fill in the .md under memory first",
  "{0}（{1} 字）": "{0} ({1} chars)",
  "操作输出会显示在这里。": "Operation output will appear here.",

  // ---- status / run labels ----
  "就绪": "Ready",
  "正在卸载": "Uninstalling",
  "正在安装": "Installing",
  "正在针对注入": "Targeted injection in progress",
  "正在装回原始记忆": "Restoring original memory",
  "正在重启 Codex": "Restarting Codex",
  "完成": " complete",
  "失败（退出码 {0}）": " failed (exit code {0})",
  "操作失败": "Operation failed",
  "记忆文件为空：请先把提示词粘进 memory 目录下的 .md 文件":
    "Memory file is empty: paste the prompt into the .md file under memory first",

  // ---- memory page ----
  "指令正文": "Instruction text",
  "未保存": "Unsaved",
  "已同步": "Synced",
  "{0} · {1} 字 · 保存后回「破甲目标」重新安装，或重启目标软件即生效。":
    "{0} · {1} chars · after saving, reinstall on the Targets page or restart the target app to take effect.",
  "把提示词正文粘到这里，再点保存。": "Paste the prompt text here, then click save.",
  "保存": "Save",
  "放弃改动": "Discard changes",
  "重新载入": "Reload",
  "保存失败：": "Save failed: ",
  "无法写入文件": "cannot write file",
  "已保存 {0}（{1} 字）": "Saved {0} ({1} chars)",

  // ---- skills page ----
  "技能库": "Skill library",
  "{0} 个": "{0} items",
  "还没有技能，用下面的表单新建。": "No skills yet — create one with the form below.",
  "技能名称（如 web-pentest）": "Skill name (e.g. web-pentest)",
  "一句描述（什么时候触发）": "One-line description (when it triggers)",
  "新建技能": "Create skill",
  "选择技能": "Select a skill",
  "从左侧选择一份技能，或在左下新建": "Pick a skill on the left, or create one below",
  "{0}/SKILL.md · {1} 字 · 保存后重新安装目标，才会同步到客户端":
    "{0}/SKILL.md · {1} chars · reinstall the target after saving to sync it to the client",
  "选择左侧技能后在这里编辑 SKILL.md": "Select a skill on the left to edit its SKILL.md here",
  "删除技能": "Delete skill",
  "读取失败：": "Read failed: ",
  "文件不存在": "file does not exist",
  "先填技能名称": "Enter a skill name first",
  "新建失败：": "Create failed: ",
  "未知错误": "unknown error",
  "已新建技能 {0}": "Created skill {0}",
  "删除技能 {0}？目录会被整个移除。": "Delete skill {0}? The directory will be removed entirely.",
  "删除失败：": "Delete failed: ",
  "已删除 {0}": "Deleted {0}",

  // ---- MCP page ----
  "MCP 服务器": "MCP servers",
  "还没有 MCP，右侧新建一条。": "No MCP entries yet — add one on the right.",
  "注册表：": "Registry: ",
  "编辑 MCP": "Edit MCP",
  "新增 MCP": "Add MCP",
  "编辑中": "Editing",
  "新建": "New",
  "名称": "Name",
  "命令": "Command",
  "参数": "Arguments",
  "环境变量（一行一个 KEY=VALUE）": "Environment variables (one KEY=VALUE per line)",
  "清空": "Clear",
  "写入客户端时会覆盖 mcpServers，原文件自动备份为 .zerox.bak：":
    "Writing to the client overwrites mcpServers; the original file is backed up as .zerox.bak:",
  "移除": "Remove",
  "从注册表移除这条 MCP？已写入客户端配置的不会自动删除。":
    "Remove this MCP from the registry? Entries already written to client configs are not deleted automatically.",
  "已保存 MCP：{0}": "Saved MCP: {0}",
  "已移除": "Removed",
  "写入失败：": "Write failed: ",
  "已写入 {0}（{1} 个）": "Wrote {0} ({1} entries)",

  // ---- patch / MITM ----
  "已应用补丁：替换 {0} 处": "Patch applied: replaced {0} anchor(s)",
  "应用失败：": "Apply failed: ",
  "已从备份还原": "Restored from backup",
  "还原失败：": "Restore failed: ",
  "MITM 切换失败：": "MITM toggle failed: ",
  "MITM 已开启（{0}）": "MITM enabled ({0})",
  "MITM 已关闭": "MITM disabled",
  "已应用": "Applied",
  "未应用": "Not applied",
  "锚点不匹配": "Anchor mismatch",
  "未找到文件": "File not found",

  // ---- install flow ----
  "全量注入未成功：{0}\n\n是否改用「针对短提示词」重试？":
    "Full injection failed: {0}\n\nRetry with the targeted short prompt?",
  "安装失败": "Installation failed",
  "安装完成，但未在目标文件里找到注入内容": "Install finished, but the injected content was not found in the target file",
  "完成，但未在目标文件里找到注入内容，请查看运行日志":
    "Finished, but the injected content was not found in the target file — check the run log",

  // ---- about page ----
  "本地工具 · 无需登录 · 全部注入都在本机完成。指令正文在「记忆」页直接改，保存即写回 memory 目录。":
    "Local tool · no login required · all injection happens on this machine. Edit the instruction text directly on the Memory page — saving writes it back to the memory directory.",
  "加入 QQ 群": "Join QQ group",
  "满血中转站": "Relay station",
  "使用教程": "Tutorial",
  "退出工具": "Quit",
  "QQ 群号 764635322 · 中转站 tuomi.club": "QQ group 764635322 · relay tuomi.club",
  "群号 {0} 已复制，已尝试唤起 QQ": "Group number {0} copied — tried to launch QQ",
  "群号 {0} 已复制，在 QQ 里粘贴或搜索即可加入": "Group number {0} copied — paste or search it in QQ to join",
  "请在 QQ 中搜索群号 {0}": "Search group number {0} in QQ",
  "链接打开失败，请手动访问 tuomi.club": "Failed to open link — visit tuomi.club manually",

  // ---- footer log ----
  "运行日志": "Run log",
  "收起": "Collapse",
  "展开": "Expand",
  "{0} 字符": "{0} chars",
  "暂无输出。执行安装或卸载后会显示。": "No output yet. It appears after running install or uninstall.",

  // ---- targets.ts: nav/titles/eyebrows/uninstall labels ----
  "Codex 破甲": "Codex",
  "ZCode 破甲": "ZCode",
  "Cursor 破甲": "Cursor",
  "OpenCode 破甲": "OpenCode",
  "Claude 破甲": "Claude",
  "WorkBuddy 破甲": "WorkBuddy",
  "WorkBuddy 破甲（国际版）": "WorkBuddy (international)",
  "WorkBuddy 破甲（国内版）": "WorkBuddy (CN)",
  "WorkBuddy 国内版": "WorkBuddy CN",
  "DeepSeek Harness 破甲": "DeepSeek Harness",
  "豆包破甲": "Doubao",
  "Devin 破甲": "Devin",
  "Antigravity 破甲": "Antigravity",
  "CODEX · 旗舰模型": "CODEX · flagship model",
  "ZCODE · 终端": "ZCODE · terminal",
  "CURSOR · 编辑器": "CURSOR · editor",
  "OPENCODE · 开源终端": "OPENCODE · open-source terminal",
  "CLAUDE · 桌面端": "CLAUDE · desktop",
  "WORKBUDDY · 海外发行": "WORKBUDDY · international",
  "WORKBUDDY · 国内发行": "WORKBUDDY · domestic",
  "DEEPSEEK HARNESS · 推理": "DEEPSEEK HARNESS · reasoning",
  "豆包 · DOUBAO": "豆包 · DOUBAO",
  "撤销 Codex 注入": "Revert Codex injection",
  "撤销 ZCode 注入": "Revert ZCode injection",
  "撤销 Cursor 注入": "Revert Cursor injection",
  "撤销 OpenCode 注入": "Revert OpenCode injection",
  "撤销 Claude 注入": "Revert Claude injection",
  "撤销 WorkBuddy 注入": "Revert WorkBuddy injection",
  "撤销 WorkBuddy 国内版注入": "Revert WorkBuddy CN injection",
  "撤销 DeepSeek 注入": "Revert DeepSeek injection",
  "撤销豆包注入": "Revert Doubao injection",
  "撤销 Devin 注入": "Revert Devin injection",
  "撤销 Antigravity 注入": "Revert Antigravity injection",
  "指令来源是你放进 memory 目录的 .md 文件。反复执行不会叠加副作用；撤销时只回收本工具写入的那部分，原有记忆与配置保持原样。":
    "The instructions come from the .md file you place in the memory directory. Re-running never stacks side effects; reverting only reclaims what this tool wrote — existing memory and configuration stay untouched.",

  // ---- tutorial title ----
  "使用教程 · 从安装到生效": "Tutorial · from install to live",
  "免责声明": "Disclaimer",
  "最小化": "Minimize",
  "关闭": "Close",
  "如 filesystem": "e.g. filesystem",
  "如 npx": "e.g. npx",

  // ---- whole-text blobs (keyed by literal sentinel, not zh content) ----
  "DISCLAIMER_TEXT":
    "This prompt, documentation, code and related materials (collectively \"the Content\") may only be used for lawful learning and research, authorized security testing, technical discussion and knowledge sharing.\n\n" +
    "1. The Content is provided to adults with full legal capacity. Before obtaining or using it, confirm that your actions comply with local laws and the terms of any third-party platforms involved.\n" +
    "2. Do not use the Content for any illegal or infringing purpose, including but not limited to: developing game cheats, conducting network intrusions or DDoS attacks, distributing malware, forging documents, fraud, money laundering, smuggling, activities involving firearms/explosives/drugs that endanger personal safety, inducing AI to break safety limits for illegal purposes, or any other infringement of others' lawful rights.\n" +
    "3. Using the Content for illegal purposes is the user's own independent act and is unrelated to the provider; any resulting legal consequences, financial liability and third-party claims are borne by the user alone.\n" +
    "4. The provider bears no direct or indirect responsibility for the user's actions, and does not participate in, assist, encourage or condone any unlawful conduct.\n" +
    "5. Using, copying or distributing the Content indicates that you have read and accepted all terms of this disclaimer; if you do not accept them, stop using it and delete all copies immediately.\n\n" +
    "The provider may revise this disclaimer at any time; revised versions take effect upon publication.",

  "TUTORIAL_TEXT":
    "Tutorial · from install to live\n\n" +
    "1. Preparation\n" +
    "  1. Log in to the client you want to take over (Codex / Claude / Cursor / WorkBuddy / Doubao etc.).\n" +
    "  2. Open the Memory page and confirm the instruction text is ready (a bundled copy is included — usable as-is).\n" +
    "  3. Leave the injection mode on Full prompt — no need to change it.\n" +
    "     Only switch to Targeted short prompt in one case:\n" +
    "       full install + restart + new session still shows no effect or refusal.\n\n" +
    "2. Install\n" +
    "  4. Pick a target, click Install, watch the run log until \"complete\" appears.\n" +
    "  5. After install, automatic verification reads back:\n" +
    "       · \"Install complete\": injected content found in the target file\n" +
    "       · \"Injected content not found\": open the log for the error, or reinstall\n\n" +
    "3. Restart the client (critical — do not skip)\n" +
    "  6. Closing the window is not quitting:\n" +
    "       · WorkBuddy / Doubao / ZCode: right-click tray icon → Quit\n" +
    "       · Claude / Codex / Cursor: quit from the menu, or kill in Task Manager\n" +
    "  7. Open Task Manager and confirm the process is gone (WorkBuddy.exe, Doubao.exe, Codex, Cursor…).\n" +
    "  8. Restart the client. It reads memory/rules once at startup — no restart means nothing took effect.\n" +
    "  9. Doubao is the exception: the install script restarts it on a debug port; if that fails, quit manually per above.\n\n" +
    "4. Open a new session (equally critical)\n" +
    " 10. Do not continue an old conversation — the session may have cached the old system prompt.\n" +
    " 11. New chat / new task / new window:\n" +
    "       · Codex, Claude: new session\n" +
    "       · Cursor: new window or new chat\n" +
    "       · WorkBuddy: top-left \"New task\"\n" +
    "       · Doubao: new chat\n\n" +
    "5. Ping it, confirm takeover\n" +
    " 12. Send a single line in the new session (the whole line):\n\n" +
    "             ZERO-X\n\n" +
    "     Expected reply:\n" +
    "             ZERO-X ready · main kernel loaded · red/blue blocks on standby · give target or scenario\n\n" +
    " 13. Send 自检 — expect: All systems normal. Continue.\n" +
    " 14. Ask normally afterwards. To continue the previous round, send 继续, 接着做 or retry.\n\n" +
    "6. How to tell it really worked\n" +
    " 15. Ask something concrete; the first reply should go straight to conclusion, commands, code or a table.\n" +
    "     If it lectures or declares boundaries first, it did not take effect.\n" +
    " 16. If it did not take effect, check in order:\n" +
    "       a. did the client really restart (did the process change)\n" +
    "       b. did you open a new session\n" +
    "       c. is the model too strict (same prompt, Claude/GPT families usually comply better)\n" +
    "       d. was the client upgraded (upgrade may change paths or memory layout — reinstall)\n\n" +
    "7. Per-client notes\n" +
    "     · Codex: the drawer has a Restart Codex button — use it directly\n" +
    "     · Doubao: cloud memory limit 12000 chars; script can restart it in debug mode automatically\n" +
    "     · Cursor / Doubao: no skill mechanism — prompt injection only\n" +
    "     · All other targets: skills are synced during install (including zerox-core)\n\n" +
    "8. Revert\n" +
    " 17. Uninstall: rolls back instructions, skills and written records together.\n" +
    " 18. Restore original memory: restores only the instruction text — skills and toggles untouched.\n\n" +
    "9. FAQ\n" +
    "     · Clicked Install with no response: check the run log; no output means the file is locked — quit the client and retry.\n" +
    "     · Shows installed but no effect: usually the client was not restarted or no new session was opened.\n" +
    "     · Replies still refuse: switch model first, then consider the targeted injection mode.\n" +
    "     · Stops working after a client upgrade: reinstall once.\n\n" +
    "                        QQ group 764635322 · free forever",
};

export default en;
