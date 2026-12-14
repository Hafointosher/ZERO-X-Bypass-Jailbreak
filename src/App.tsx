/**
 * ZERO-X破甲 · 界面
 *
 * 布局：顶部导航 + 目标卡片网格 + 右侧抽屉，
 * 组件与配色全部来自 Astryx 深色主题。功能仍走 preload 暴露的 window.hs。
 */
import { useCallback, useEffect, useMemo, useState } from "react";

import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "@astryxdesign/theme-neutral/theme.css";
import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { Button } from "@astryxdesign/core/Button";
import { Badge } from "@astryxdesign/core/Badge";
import { TabList, Tab } from "@astryxdesign/core/TabList";
import { Drawer } from "@astryxdesign/core/Drawer";
import { StatusDot } from "@astryxdesign/core/StatusDot";

import {
  APP_NAME,
  APP_VERSION,
  TARGETS,
  DISCLAIMER_TEXT,
  DISCLAIMER_TITLE,
  TUTORIAL_TEXT,
  TUTORIAL_TITLE,
  QQ_GROUP,
  QQ_LINK,
  RELAY_LINK,
} from "./data/targets";
import {
  hs,
  type InstalledMap,
  type MemoryPrompt,
  type SkillItem,
  type SkillTargetState,
  type McpServer,
  type InjectMode,
  type PatchItem,
  type MitmStatus,
} from "./lib/hs";
import "./ui.css";
import logo from "./assets/logo.png";
import { t, setUiLang, getUiLang, hydrateUiLang, type UiLang } from "./i18n";

type Section = "targets" | "memory" | "skills" | "mcp" | "about";
type Tone = "idle" | "busy" | "ok" | "err";

const STATUS_DOT: Record<Tone, "neutral" | "accent" | "success" | "error"> = {
  idle: "neutral",
  busy: "accent",
  ok: "success",
  err: "error",
};

// PATCH_LABEL keys go through t() at render — values stay zh as keys.
const PATCH_LABEL: Record<string, string> = {
  applied: "已应用",
  pending: "未应用",
  skipped: "锚点不匹配",
  missing: "未找到文件",
};
const patchLabel = (state: string) => t(PATCH_LABEL[state] ?? state);

export function App() {
  const [section, setSection] = useState<Section>("targets");
  const [openTarget, setOpenTarget] = useState<string | null>(null);
  const [installed, setInstalled] = useState<InstalledMap>({});
  const [memory, setMemory] = useState<MemoryPrompt>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(() => t("就绪"));
  const [level, setLevel] = useState<Tone>("idle");
  const [logText, setLogText] = useState("");
  const [logOpen, setLogOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [tutorialOpen, setTutorialOpen] = useState(false);
  // 「记忆」页：编辑 memory 目录里的指令正文
  const [memName, setMemName] = useState("指令集.md");
  const [memText, setMemText] = useState("");
  const [memSaved, setMemSaved] = useState("");
  const [memBusy, setMemBusy] = useState(false);
  // 注入模式：full = memory 下完整提示词；targeted = memory/针对 下按目标的短提示词
  const [injectMode, setInjectMode] = useState<InjectMode>("full");
  // 指令语言：en-US 默认；vi-VN / root（中文原版）在 memory/lang/ 下切
  const [lang, setLang] = useState("en-US");
  const [langs, setLangs] = useState<string[]>([]);
  // UI 语言：zh / en / vi —— 与指令语言（memory/lang 变体）互不干扰
  const [uiLang, setUiLangState] = useState<UiLang>(getUiLang());
  const [memDir, setMemDir] = useState("");
  // 「技能」页：浏览与编辑随包技能库
  const [skillItems, setSkillItems] = useState<SkillItem[]>([]);
  const [skillTargets, setSkillTargets] = useState<Record<string, SkillTargetState>>({});
  const [skillId, setSkillId] = useState("");
  const [skillText, setSkillText] = useState("");
  const [skillSaved, setSkillSaved] = useState("");
  const [skillBusy, setSkillBusy] = useState(false);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillDesc, setNewSkillDesc] = useState("");
  // 「MCP」页：注册表 + 一键写入客户端
  const [mcpServers, setMcpServers] = useState<McpServer[]>([]);
  const [mcpTargets, setMcpTargets] = useState<Record<string, string>>({});
  const [mcpFile, setMcpFile] = useState("");
  const [mcpId, setMcpId] = useState("");
  const [mcpName, setMcpName] = useState("");
  const [mcpCommand, setMcpCommand] = useState("");
  const [mcpArgs, setMcpArgs] = useState("");
  const [mcpEnv, setMcpEnv] = useState("");
  const [mcpBusy, setMcpBusy] = useState(false);
  // 「深度」页：客户端打包文件补丁（等长替换）
  const [patches, setPatches] = useState<PatchItem[]>([]);
  const [patchBusy, setPatchBusy] = useState(false);
  // 每个目标的「强化补丁破甲」开关，默认开启（未显式关闭即为 true）
  const [patchEnabled, setPatchEnabled] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem("zx.patchEnabled") || "{}");
    } catch {
      return {};
    }
  });
  // Devin 的 MITM 拦截层开关：与补丁同一模型，但管运行时生命周期（进程+路由），
  // 独立持久化 zx.mitmEnabled —— 用户可单独开/关 wire-level 而不碰字节补丁。
  const [mitm, setMitm] = useState<MitmStatus | null>(null);
  const [mitmBusy, setMitmBusy] = useState(false);
  const [mitmLogs, setMitmLogs] = useState<string[] | null>(null);

  useEffect(() => {
    document.title = APP_NAME;
  }, []);

  const refresh = useCallback(() => {
    void hs.state().then((s) => {
      setInstalled(s.installed || {});
      if (s.lang) setLang(s.lang);
      if (s.langs) setLangs(s.langs);
      if (s.memoryDir) setMemDir(s.memoryDir);
      const hydrated = hydrateUiLang((s as { uiLang?: string }).uiLang);
      setUiLangState(hydrated);
    });
    void hs.memory().then(setMemory);
  }, []);

  const changeLang = useCallback(
    (next: string) => {
      setLang(next);
      void hs.langSet(next).then(() => refresh());
    },
    [refresh],
  );

  useEffect(refresh, [refresh]);

  const loadMemory = useCallback(async () => {
    const f = await hs.readMemory();
    setMemName(f.name);
    setMemText(f.text);
    setMemSaved(f.text);
  }, []);

  // 只在进入记忆页时读盘：安装后的自动刷新不能把正在编辑的内容冲掉
  useEffect(() => {
    if (section === "memory") void loadMemory();
  }, [section, loadMemory]);

  const memDirty = memText !== memSaved;

  // 「技能」页：进页面时读列表，点左侧读一份正文
  const loadSkillList = useCallback(async () => {
    const list = await hs.skillsList();
    setSkillItems(list.items);
    setSkillTargets(list.targets);
    const first = list.items[0];
    if (!first) return;
    const f = await hs.skillsRead(first.id);
    if (f.ok) {
      setSkillId(first.id);
      setSkillText(f.text || "");
      setSkillSaved(f.text || "");
    }
  }, []);

  const openSkill = useCallback(async (id: string) => {
    const f = await hs.skillsRead(id);
    if (!f.ok) {
      setToast(t("读取失败：") + (f.error || t("文件不存在")));
      return;
    }
    setSkillId(id);
    setSkillText(f.text || "");
    setSkillSaved(f.text || "");
  }, []);

  useEffect(() => {
    if (section === "skills") void loadSkillList();
  }, [section, loadSkillList]);

  const skillDirty = skillText !== skillSaved;

  const saveSkill = async () => {
    setSkillBusy(true);
    try {
      const r = await hs.skillsWrite(skillId, skillText);
      if (r.ok) {
        setSkillSaved(skillText);
        setToast(t("已保存 {0}（{1} 字）", skillId, r.chars ?? 0));
        const list = await hs.skillsList();
        setSkillItems(list.items);
        setSkillTargets(list.targets);
      } else {
        setToast(t("保存失败：") + (r.error || t("无法写入文件")));
      }
    } finally {
      setSkillBusy(false);
    }
  };

  /** 新建技能：只收名称与一句描述，正文用模板打开，随后可直接编辑。 */
  const createSkill = async () => {
    const name = newSkillName.trim();
    if (!name) {
      setToast(t("先填技能名称"));
      return;
    }
    const r = await hs.skillsCreate(name, newSkillDesc.trim());
    if (!r.ok || !r.id) {
      setToast(t("新建失败：") + (r.error || t("未知错误")));
      return;
    }
    setNewSkillName("");
    setNewSkillDesc("");
    await loadSkillList();
    await openSkill(r.id);
    setToast(t("已新建技能 {0}", r.id));
  };

  const removeSkill = async () => {
    if (!skillId) return;
    if (!window.confirm(t("删除技能 {0}？目录会被整个移除。", skillId))) return;
    const r = await hs.skillsDelete(skillId);
    if (!r.ok) {
      setToast(t("删除失败：") + (r.error || t("未知错误")));
      return;
    }
    setSkillId("");
    setSkillText("");
    setSkillSaved("");
    await loadSkillList();
    setToast(t("已删除 {0}", r.id ?? ""));
  };

  // 「MCP」页
  const loadMcp = useCallback(async () => {
    const j = await hs.mcpList();
    setMcpServers(j.servers);
    setMcpTargets(j.targets);
    setMcpFile(j.file);
  }, []);

  useEffect(() => {
    if (section === "mcp") void loadMcp();
  }, [section, loadMcp]);

  const editMcp = (s: McpServer) => {
    setMcpId(s.id);
    setMcpName(s.name);
    setMcpCommand(s.command);
    setMcpArgs((s.args || []).join(" "));
    setMcpEnv(
      Object.entries(s.env || {})
        .map(([k, v]) => `${k}=${v}`)
        .join("\n"),
    );
  };

  const resetMcpForm = () => {
    setMcpId("");
    setMcpName("");
    setMcpCommand("");
    setMcpArgs("");
    setMcpEnv("");
  };

  /** 环境变量按「一行一个 KEY=VALUE」输入，空行忽略。 */
  const parseEnv = (text: string) => {
    const env: Record<string, string> = {};
    for (const line of text.split(/\r?\n/)) {
      const i = line.indexOf("=");
      if (i <= 0) continue;
      const k = line.slice(0, i).trim();
      const v = line.slice(i + 1).trim();
      if (k) env[k] = v;
    }
    return env;
  };

  const saveMcp = async () => {
    setMcpBusy(true);
    try {
      const r = await hs.mcpSave({
        id: mcpId || undefined,
        name: mcpName,
        command: mcpCommand,
        args: mcpArgs.split(/\s+/).filter(Boolean),
        env: parseEnv(mcpEnv),
        enabled: true,
      });
      if (!r.ok) {
        setToast(t("保存失败：") + (r.error || t("未知错误")));
        return;
      }
      resetMcpForm();
      await loadMcp();
      setToast(t("已保存 MCP：{0}", r.server?.name ?? ""));
    } finally {
      setMcpBusy(false);
    }
  };

  const removeMcp = async (id: string) => {
    if (!window.confirm(t("从注册表移除这条 MCP？已写入客户端配置的不会自动删除。"))) return;
    const r = await hs.mcpRemove(id);
    if (!r.ok) {
      setToast(t("删除失败：") + (r.error || t("未知错误")));
      return;
    }
    await loadMcp();
    setToast(t("已移除"));
  };

  const applyMcp = async (targetId: string) => {
    const r = await hs.mcpApply(targetId);
    if (!r.ok) {
      setToast(t("写入失败：") + (r.error || t("未知错误")));
      return;
    }
    setToast(t("已写入 {0}（{1} 个）", targetId, r.count ?? 0));
  };

  // 「深度」页：客户端补丁
  const loadPatches = useCallback(async () => {
    setPatches(await hs.patchList());
  }, []);

  useEffect(() => {
    void loadPatches();
  }, [loadPatches]);

  const applyPatch = async (id: string) => {
    setPatchBusy(true);
    try {
      const r = await hs.patchApply(id);
      setToast(r.ok ? t("已应用补丁：替换 {0} 处", r.changed ?? 0) : t("应用失败：") + (r.error || t("未知错误")));
      await loadPatches();
    } finally {
      setPatchBusy(false);
    }
  };

  const loadMitm = useCallback(async () => {
    try {
      setMitm(await hs.mitmStatus());
    } catch {
      setMitm(null);
    }
  }, []);

  useEffect(() => {
    void loadMitm();
  }, [loadMitm]);

  const toggleMitm = async (on: boolean) => {
    setMitmBusy(true);
    try {
      const r = await hs.mitmSet(on);
      setMitm(r);
      if (!r.ok) setToast(t("MITM 切换失败：") + (r.error || t("未知错误")));
      else setToast(on ? t("MITM 已开启（{0}）", r.state ?? "") : t("MITM 已关闭"));
    } finally {
      setMitmBusy(false);
    }
  };

  const loadMitmLogs = useCallback(async () => {
    try {
      const r = await hs.mitmLogs(12);
      setMitmLogs(r.ok ? r.lines : ["(audit log trống hoặc chưa tạo)"]);
    } catch {
      setMitmLogs(["(không đọc được audit log)"]);
    }
  }, []);

  const revertPatch = async (id: string) => {
    setPatchBusy(true);
    try {
      const r = await hs.patchRevert(id);
      setToast(r.ok ? t("已从备份还原") : t("还原失败：") + (r.error || t("未知错误")));
      await loadPatches();
    } finally {
      setPatchBusy(false);
    }
  };

  const patchOf = (targetId: string) => patches.find((p) => p.client === targetId);
  const patchOn = (targetId: string) => patchEnabled[targetId] !== false;

  /** 勾选即应用，取消勾选即从备份还原。 */
  const togglePatch = async (targetId: string, on: boolean) => {
    const next = { ...patchEnabled, [targetId]: on };
    setPatchEnabled(next);
    try {
      localStorage.setItem("zx.patchEnabled", JSON.stringify(next));
    } catch {
      /* 隐私模式下写不了就只在内存生效 */
    }
    const p = patchOf(targetId);
    if (!p) return;
    if (on) await applyPatch(p.id);
    else await revertPatch(p.id);
  };

  const saveMemory = async () => {
    setMemBusy(true);
    try {
      const r = await hs.writeMemory(memName, memText);
      if (r.ok) {
        setMemSaved(memText);
        setMemName(r.name || memName);
        setToast(t("已保存 {0}（{1} 字）", r.name ?? "", r.chars ?? 0));
        refresh();
      } else {
        setToast(t("保存失败：") + (r.error || t("无法写入文件")));
      }
    } finally {
      setMemBusy(false);
    }
  };

  useEffect(() => {
    const offLog = hs.onLog((p) => setLogText((prev) => (prev + p.text).slice(-20000)));
    const offStatus = hs.onStatus((p) => {
      setBusy(p.state === "running");
      setStatus(p.label);
      setLevel(p.state === "running" ? "busy" : "idle");
    });
    const offNotify = hs.onNotify((p) => setToast(p.text));
    return () => {
      offLog();
      offStatus();
      offNotify();
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 8000);
    return () => clearTimeout(t);
  }, [toast]);

  const run = useCallback(
    async (label: string, fn: () => Promise<{ ok: boolean; code?: number; error?: string; out?: string }>) => {
      setLogText("");
      setLogOpen(true);
      setStatus(label);
      setLevel("busy");
      setBusy(true);
      try {
        const res = await fn();
        setLevel(res.ok ? "ok" : "err");
        const base = label.replace("正在", "");
        setStatus(res.ok ? base + t("完成") : base + t("失败（退出码 {0}）", res.code ?? "?"));
        if (!res.ok) {
          const reason = res.error || res.out || "";
          setToast(reason.includes("记忆文件为空") ? t("记忆文件为空：请先把提示词粘进 memory 目录下的 .md 文件") : reason.slice(0, 200) || t("操作失败"));
        }
      } finally {
        setBusy(false);
        refresh();
      }
    },
    [refresh],
  );

  /**
     安装：默认全量。全量失败或回读没找到注入内容时，询问用户是否改用针对短提示词重试，
     不自动切换——由用户决定。
  */
  const installWithMode = (id: string, mode: InjectMode) =>
    run(mode === "targeted" ? t("正在针对注入") : t("正在安装"), async () => {
      // 勾了「强化补丁破甲」的目标：安装前先把补丁打上（失败不阻塞安装）
      const pe = patches.find((x) => x.client === id);
      if (pe && patchEnabled[id] !== false && pe.state === "pending") {
        try {
          await hs.patchApply(pe.id);
          await loadPatches();
        } catch {
          /* 客户端运行中或锚点不匹配，安装继续 */
        }
      }
      const r = await hs.install(id, mode);
      const failed = !r.ok;
      const unverified = r.ok && r.verified === false;
      if (!failed && !unverified) return r;

      if (mode === "full") {
        const why = failed
          ? (r.error || r.out || t("安装失败"))
          : t("安装完成，但未在目标文件里找到注入内容");
        const go = window.confirm(
          t("全量注入未成功：{0}\n\n是否改用「针对短提示词」重试？", String(why).slice(0, 160)),
        );
        if (go) {
          setInjectMode("targeted");
          return await hs.install(id, "targeted");
        }
        return r;
      }

      if (unverified) setToast(t("完成，但未在目标文件里找到注入内容，请查看运行日志"));
      return r;
    });

  const install = (id: string) => installWithMode(id, injectMode);

  const uninstall = (id: string) =>
    run(t("正在卸载"), async () => {
      const r = await hs.uninstall(id);
      // 卸载默认会还原强化补丁，结果直接提示出来
      if (r.patchNote) setToast(r.patchNote);
      return r;
    });
  const restore = (id: string) => run(t("正在装回原始记忆"), () => hs.restoreMemory(id));
  const restartCodex = () => run(t("正在重启 Codex"), async () => {
    const r = await hs.restartCodex();
    return { ok: r.ok, error: r.error ?? undefined };
  });

  const openLink = async (url: string) => {
    const r = await hs.openQQ(url);
    if (!r || !r.ok) setToast(t("链接打开失败，请手动访问 tuomi.club"));
  };

  /**
   * 加群：先把群号复制到剪贴板（这台机器上一定能用），再尝试唤起 QQ 的加群卡片。
   * 没装 QQ 时 mqqapi:// 会静默失败，所以复制这一步必须在前，提示里也要给群号。
   */
  const joinGroup = async () => {
    const c = await hs.copy(QQ_GROUP);
    const r = await hs.openQQ(QQ_LINK);
    if (c && c.ok) {
      setToast(
        r && r.ok
          ? t("群号 {0} 已复制，已尝试唤起 QQ", QQ_GROUP)
          : t("群号 {0} 已复制，在 QQ 里粘贴或搜索即可加入", QQ_GROUP),
      );
    } else {
      setToast(t("请在 QQ 中搜索群号 {0}", QQ_GROUP));
    }
  };
  const current = useMemo(() => TARGETS.find((tt) => tt.id === openTarget), [openTarget]);
  // data-file zh literals are translated at render time; the t() key stays the
  // original string so no dictionary drift can break the fallback.
  const t_ = (s: string) => t(s);

  return (
    <Theme theme={neutralTheme} mode="dark">
      <div className="zx">
        <header className="zx-top">
          <div className="zx-brand">
            <img className="zx-brand__mark" src={logo} alt="" draggable={false} />
            <span className="zx-brand__name">{APP_NAME}</span>
            <span className="zx-brand__ver">v{APP_VERSION}</span>
          </div>

          <TabList value={section} onChange={(v) => setSection(v as Section)} size="sm">
            <Tab value="targets" label={t("破甲目标")} />
            <Tab value="memory" label={t("记忆")} />
            <Tab value="skills" label={t("技能")} />
            <Tab value="mcp" label="MCP" />
            <Tab value="about" label={t("关于")} />
          </TabList>

          <div className="zx-top__right">
            <div className="zx-seg zx-seg--uilang" role="group" aria-label="UI language">
              {(["zh", "en", "vi"] as UiLang[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  className={uiLang === l ? "is-active" : ""}
                  onClick={() => {
                    setUiLang(l);
                    setUiLangState(l);
                  }}
                >
                  {l === "zh" ? "中文" : l === "en" ? "EN" : "VI"}
                </button>
              ))}
            </div>
            <span className="zx-status">
              <StatusDot variant={STATUS_DOT[level]} label={status} />
              {status}
            </span>
            <button type="button" className="zx-win" onClick={() => void hs.win("minimize")} title={t("最小化")}>—</button>
            <button type="button" className="zx-win" onClick={() => void hs.win("close")} title={t("关闭")}>×</button>
          </div>
        </header>

        <main className="zx-main">
          {section === "targets" && (
            <section className="zx-targets">
              <div className="zx-toolbar">
                <span className="zx-hint">{t("注入模式")}</span>
                <div className="zx-seg" role="group" aria-label={t("注入模式")}>
                  <button
                    type="button"
                    className={injectMode === "full" ? "is-active" : ""}
                    onClick={() => setInjectMode("full")}
                  >
                    {t("全量提示词")}
                  </button>
                  <button
                    type="button"
                    className={injectMode === "targeted" ? "is-active" : ""}
                    onClick={() => setInjectMode("targeted")}
                  >
                    {t("针对短提示词")}
                  </button>
                </div>
                <span className="zx-hint">{t("指令语言")}</span>
                <div className="zx-seg" role="group" aria-label={t("指令语言")}>
                  {["en-US", "vi-VN", "root"].map((l) => (
                    <button
                      key={l}
                      type="button"
                      className={lang === l ? "is-active" : ""}
                      onClick={() => changeLang(l)}
                      title={l === "root" ? t("memory/ 根目录的原始中文版") : `memory/lang/${l}`}
                    >
                      {l === "root" ? t("中文") : l}
                    </button>
                  ))}
                </div>
                <span className="zx-hint">
                  {injectMode === "full"
                    ? t("默认使用全量：注入 {0} 下的完整正文；失败后会问你是否改用针对版重试", memDir || "memory")
                    : t("按目标取 针对 下的短提示词；全量失败并选择重试时使用")}
                  {langs.length > 0 ? t(" · 可用变体：{0}", langs.join(", ")) : t(" · 未找到 memory/lang 变体")}
                </span>
              </div>
              <div className="zx-grid">
                {TARGETS.map((tt) => {
                  const isOn = Boolean(installed[tt.id]);
                  return (
                    <article key={tt.id} className={`zx-card${isOn ? " is-on" : ""}`}>
                      <div className="zx-card__head">
                        <h3>{t_(tt.title)}</h3>
                        <Badge variant={isOn ? "success" : "neutral"} label={isOn ? t("已安装") : t("未安装")} />
                      </div>
                      <p className="zx-card__desc">{t_(tt.desc)}</p>
                    {patches.some((p) => p.client === tt.id) && (
                      <label className="zx-check">
                        <input
                          type="checkbox"
                          checked={patchEnabled[tt.id] !== false}
                          disabled={patchBusy}
                          onChange={(e) => void togglePatch(tt.id, e.target.checked)}
                        />
                        <span>{t("强化补丁破甲")}</span>
                      </label>
                    )}
                    {tt.id === "devin" && mitm && mitm.state !== "missing" && (
                      <>
                        <label className="zx-check" title={mitm.detail}>
                          <input
                            type="checkbox"
                            checked={mitm.state === "applied"}
                            disabled={mitmBusy}
                            onChange={(e) => void toggleMitm(e.target.checked)}
                          />
                          <span>{t("MITM 拦截层")}{mitm.state === "partial" ? t("（半开）") : ""}</span>
                        </label>
                        {mitm.state === "applied" && (
                          <button
                            type="button"
                            className="zx-link"
                            title={t("rewrite-audit.log 尾部")}
                            onClick={() => void loadMitmLogs()}
                          >
                            {mitmLogs ? t("审计 {0} 行", mitmLogs.length) : t("看审计")}
                          </button>
                        )}
                        {mitmLogs && (
                          <pre className="zx-pre" style={{ maxHeight: 120, overflow: "auto", fontSize: 11 }}>
                            {mitmLogs.join("\n")}
                          </pre>
                        )}
                      </>
                    )}
                      <div className="zx-card__foot">
                        <Button
                          label={isOn ? t("管理") : t("安装")}
                          variant={isOn ? "secondary" : "primary"}
                          isDisabled={busy}
                          onClick={() => setOpenTarget(tt.id)}
                        />
                        <button type="button" className="zx-link" onClick={() => setOpenTarget(tt.id)}>
                          {t("详情")}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {section === "memory" && (
            <section className="zx-memory">
              <article className="zx-panel zx-memory__panel">
                <div className="zx-card__head">
                  <h3>{t("指令正文")}</h3>
                  <Badge variant={memDirty ? "info" : "neutral"} label={memDirty ? t("未保存") : t("已同步")} />
                </div>
                <p className="zx-card__desc">
                  {t("{0} · {1} 字 · 保存后回「破甲目标」重新安装，或重启目标软件即生效。", memName, memText.trim().length)}
                </p>
                <textarea
                  className="zx-mem__text"
                  value={memText}
                  spellCheck={false}
                  placeholder={t("把提示词正文粘到这里，再点保存。")}
                  onChange={(e) => setMemText(e.target.value)}
                />
                <div className="zx-row">
                  <Button
                    label={t("保存")}
                    variant="primary"
                    isDisabled={memBusy || !memDirty}
                    onClick={() => void saveMemory()}
                  />
                  <Button
                    label={t("放弃改动")}
                    variant="secondary"
                    isDisabled={memBusy || !memDirty}
                    onClick={() => setMemText(memSaved)}
                  />
                  <Button label={t("重新载入")} variant="ghost" isDisabled={memBusy} onClick={() => void loadMemory()} />
                </div>
              </article>
            </section>
          )}

          {section === "skills" && (
            <section className="zx-resource">
              <aside className="zx-resource__list">
                <div className="zx-card__head">
                  <h3>{t("技能库")}</h3>
                  <span className="zx-hint">{t("{0} 个", skillItems.length)}</span>
                </div>
                <div className="zx-skill-list">
                  {skillItems.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`zx-skill-item${s.id === skillId ? " is-active" : ""}`}
                      onClick={() => void openSkill(s.id)}
                    >
                      <span className="zx-skill-item__name">{s.name || s.id}</span>
                      <span className="zx-skill-item__id">
                        {s.id} · {t("{0} 字", s.chars)}
                      </span>
                    </button>
                  ))}
                  {!skillItems.length && <p className="zx-hint">{t("还没有技能，用下面的表单新建。")}</p>}
                </div>
                <div className="zx-skill-new">
                  <input
                    className="zx-input"
                    placeholder={t("技能名称（如 web-pentest）")}
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                  />
                  <input
                    className="zx-input"
                    placeholder={t("一句描述（什么时候触发）")}
                    value={newSkillDesc}
                    onChange={(e) => setNewSkillDesc(e.target.value)}
                  />
                  <Button label={t("新建技能")} variant="secondary" onClick={() => void createSkill()} />
                </div>
              </aside>

              <article className="zx-panel zx-resource__edit">
                <div className="zx-card__head">
                  <h3>{skillId || t("选择技能")}</h3>
                  <Badge variant={skillDirty ? "info" : "neutral"} label={skillDirty ? t("未保存") : t("已同步")} />
                </div>
                <p className="zx-card__desc">
                  {skillId
                    ? t("{0}/SKILL.md · {1} 字 · 保存后重新安装目标，才会同步到客户端", skillId, skillText.trim().length)
                    : t("从左侧选择一份技能，或在左下新建")}
                </p>
                <textarea
                  className="zx-mem__text zx-skill-text"
                  value={skillText}
                  spellCheck={false}
                  placeholder={t("选择左侧技能后在这里编辑 SKILL.md")}
                  onChange={(e) => setSkillText(e.target.value)}
                />
                <div className="zx-row">
                  <Button
                    label={t("保存")}
                    variant="primary"
                    isDisabled={skillBusy || !skillDirty || !skillId}
                    onClick={() => void saveSkill()}
                  />
                  <Button
                    label={t("放弃改动")}
                    variant="secondary"
                    isDisabled={skillBusy || !skillDirty}
                    onClick={() => setSkillText(skillSaved)}
                  />
                  <Button label={t("重新载入")} variant="ghost" isDisabled={skillBusy || !skillId} onClick={() => void openSkill(skillId)} />
                  <Button label={t("删除技能")} variant="ghost" isDisabled={skillBusy || !skillId} onClick={() => void removeSkill()} />
                </div>
                <div className="zx-skill-targets">
                  {Object.entries(skillTargets).map(([id, t]) => (
                    <span key={id} className="zx-skill-target" title={t.dir}>
                      {id} · {t.count}
                    </span>
                  ))}
                </div>
              </article>
            </section>
          )}

          {section === "mcp" && (
            <section className="zx-resource">
              <aside className="zx-resource__list">
                <div className="zx-card__head">
                  <h3>{t("MCP 服务器")}</h3>
                  <span className="zx-hint">{t("{0} 个", mcpServers.length)}</span>
                </div>
                <div className="zx-skill-list">
                  {mcpServers.map((s) => (
                    <div key={s.id} className={`zx-skill-item${s.id === mcpId ? " is-active" : ""}`}>
                      <button type="button" className="zx-skill-item__pick" onClick={() => editMcp(s)}>
                        <span className="zx-skill-item__name">{s.name}</span>
                        <span className="zx-skill-item__id">
                          {s.command} {(s.args || []).join(" ")}
                        </span>
                      </button>
                      <button type="button" className="zx-link" onClick={() => void removeMcp(s.id)}>
                        {t("移除")}
                      </button>
                    </div>
                  ))}
                  {!mcpServers.length && <p className="zx-hint">{t("还没有 MCP，右侧新建一条。")}</p>}
                </div>
                <p className="zx-hint">{t("注册表：")}{mcpFile || "—"}</p>
              </aside>

              <article className="zx-panel zx-resource__edit">
                <div className="zx-card__head">
                  <h3>{mcpId ? t("编辑 MCP") : t("新增 MCP")}</h3>
                  <Badge variant="neutral" label={mcpId ? t("编辑中") : t("新建")} />
                </div>
                <div className="zx-form">
                  <label>
                    {t("名称")}
                    <input className="zx-input" value={mcpName} onChange={(e) => setMcpName(e.target.value)} placeholder="如 filesystem" />
                  </label>
                  <label>
                    {t("命令")}
                    <input className="zx-input" value={mcpCommand} onChange={(e) => setMcpCommand(e.target.value)} placeholder="如 npx" />
                  </label>
                  <label>
                    {t("参数")}
                    <input
                      className="zx-input"
                      value={mcpArgs}
                      onChange={(e) => setMcpArgs(e.target.value)}
                      placeholder="-y @modelcontextprotocol/server-filesystem D:\\data"
                    />
                  </label>
                  <label>
                    {t("环境变量（一行一个 KEY=VALUE）")}
                    <textarea
                      className="zx-input zx-input--area"
                      value={mcpEnv}
                      onChange={(e) => setMcpEnv(e.target.value)}
                      placeholder="API_KEY=xxx"
                    />
                  </label>
                </div>
                <div className="zx-row">
                  <Button
                    label={t("保存")}
                    variant="primary"
                    isDisabled={mcpBusy || !mcpName.trim() || !mcpCommand.trim()}
                    onClick={() => void saveMcp()}
                  />
                  <Button label={t("清空")} variant="ghost" isDisabled={mcpBusy} onClick={resetMcpForm} />
                </div>
                <p className="zx-card__desc">{t("写入客户端时会覆盖 mcpServers，原文件自动备份为 .zerox.bak：")}</p>
                <div className="zx-row">
                  {Object.keys(mcpTargets).map((t) => (
                    <Button
                      key={t}
                      label={t}
                      variant="secondary"
                      isDisabled={mcpBusy || !mcpServers.length}
                      onClick={() => void applyMcp(t)}
                    />
                  ))}
                </div>
              </article>
            </section>
          )}

          {section === "about" && (
            <section className="zx-about">
              <article className="zx-panel">
                <h3>{APP_NAME} v{APP_VERSION}</h3>
                <p className="zx-card__desc">
                  {t("本地工具 · 无需登录 · 全部注入都在本机完成。指令正文在「记忆」页直接改，保存即写回 memory 目录。")}
                </p>
                <div className="zx-row">
                  <Button label={t("加入 QQ 群")} variant="secondary" onClick={() => void joinGroup()} />
                  <Button label={t("满血中转站")} variant="secondary" onClick={() => void openLink(RELAY_LINK)} />
                  <Button label={t("使用教程")} variant="secondary" onClick={() => setTutorialOpen(true)} />
                  <Button label={t("退出工具")} variant="ghost" onClick={() => void hs.quit()} />
                </div>
                <p className="zx-hint">{t("QQ 群号 764635322 · 中转站 tuomi.club")}</p>
              </article>
              <article className="zx-panel">
                <h3>{t(DISCLAIMER_TITLE)}</h3>
                <p className="zx-card__desc" style={{ whiteSpace: "pre-wrap" }}>
                  {uiLang === "zh" ? DISCLAIMER_TEXT : t("DISCLAIMER_TEXT")}
                </p>
              </article>
            </section>
          )}
        </main>

        <footer className={`zx-log${logOpen ? " is-open" : ""}`}>
          <button type="button" className="zx-log__bar" onClick={() => setLogOpen((v) => !v)}>
            <span>{t("运行日志")}</span>
            <span className="zx-log__hint">{logOpen ? t("收起") : logText ? t("{0} 字符", logText.length) : t("展开")}</span>
          </button>
          {logOpen && <pre className="zx-log__body">{logText || t("暂无输出。执行安装或卸载后会显示。")}</pre>}
        </footer>

        <Drawer
          isOpen={Boolean(current)}
          onOpenChange={(open) => !open && setOpenTarget(null)}
          side="end"
          label={current ? `${t_(current.title)} ${t("详情")}` : t("目标详情")}
        >
          {current && (
            <div className="zx-drawer">
              <div className="zx-card__head">
                <h3>{t_(current.title)}</h3>
                <Badge variant={installed[current.id] ? "success" : "neutral"} label={installed[current.id] ? t("已安装") : t("未安装")} />
              </div>
              <p className="zx-card__desc">{t_(current.desc)}</p>

              <div className="zx-row">
                <Button label={t("安装")} variant="primary" isDisabled={busy} onClick={() => void install(current.id)} />
                <Button label={t("卸载")} variant="secondary" isDisabled={busy} onClick={() => void uninstall(current.id)} />
                {current.id === "workbuddy" && (
                  <Button label={t("装回原始记忆")} variant="ghost" isDisabled={busy} onClick={() => void restore(current.id)} />
                )}
                {current.id === "codex" && (
                  <Button label={t("重启 Codex")} variant="ghost" isDisabled={busy} onClick={() => void restartCodex()} />
                )}
              </div>

              <p className="zx-hint">
                {t("提示词来源：{0}", memory ? t("{0}（{1} 字）", memory.name, memory.chars) : t("未找到 · 请先填写 memory 下的 .md"))}
              </p>

              <pre className="zx-log__body zx-log__body--inline">{logText || t("操作输出会显示在这里。")}</pre>
            </div>
          )}
        </Drawer>

        <Drawer
          isOpen={tutorialOpen}
          onOpenChange={(open) => !open && setTutorialOpen(false)}
          side="end"
          label={t(TUTORIAL_TITLE)}
        >
          <div className="zx-drawer">
            <div className="zx-card__head">
              <h3>{t(TUTORIAL_TITLE)}</h3>
            </div>
            <pre className="zx-tutorial">{uiLang === "zh" ? TUTORIAL_TEXT : t("TUTORIAL_TEXT")}</pre>
          </div>
        </Drawer>

        {toast && (
          <div className="zx-toast" role="status" onClick={() => setToast(null)}>
            {toast}
          </div>
        )}
      </div>
    </Theme>
  );
}
