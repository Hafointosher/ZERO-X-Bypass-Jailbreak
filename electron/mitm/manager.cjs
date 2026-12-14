"use strict";
/*
  MITM manager — mitmdump as a ZERO-X owned component.

  Owns the full lifecycle instead of remote-controlling a hand-built setup:
    install()   provision %APPDATA%\zerox-free\mitm from the bundled runtime,
                generate run-mitm.cmd, trust the CA, register Run keys,
                set ALL_PROXY, start watchdog.
    revert()    failsafe order: clear ALL_PROXY FIRST (a dead proxy with a
                live env var silently kills devin's network), then kill
                processes and unregister keys. Files are left for reinstall.
    status()    4-state like patcher: missing/pending/partial/applied with
                named sub-faults: cert-untrusted, proxy-dead, watchdog-dead,
                addon-stale.

  Runtime layout:
    MITM_HOME = %APPDATA%\zerox-free\mitm
      python\          embeddable py3.12 + site-packages(mitmproxy 12.3.1)
      launcher.py      entry wrapper (-m entrypoint quirk workaround)
      addon\           devin_rewrite.py + fusion_prompt.txt
      certs\           mitmproxy confdir (CA generated on first run)
      logs\            watchdog.log + rewrite-audit.log + mitm-live.*.log
      captures\        wire frames from the addon
      run-mitm.cmd     generated spawn script (watchdog respawn target)
      state.json       { installedAt, version, certThumbprint }
*/

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawn } = require("node:child_process");
const { app } = require("electron");

const PROXY_PORT = 8899;
const PROXY_URL = `http://127.0.0.1:${PROXY_PORT}`;
const ALLOW_HOSTS = "codeium|devin|cognition";

function mitmHome() {
  return path.join(app.getPath("userData"), "mitm");
}

/** Bundled resources: dev tree vs packaged app. */
function bundleRoot() {
  if (app.isPackaged) return path.join(process.resourcesPath, "mitm");
  return path.join(__dirname);
}

const RUN_KEY = "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run";
const KEY_WATCHDOG = "ZeroXMitmWatchdog";
const KEY_PROXY = "ZeroXMitmProxy";

function sh(file, args, opts = {}) {
  return execFileSync(file, args, { encoding: "utf8", windowsHide: true, ...opts }).trim();
}

function portListening() {
  try {
    const out = sh("netstat", ["-ano", "-p", "TCP"]);
    return out.split(/\r?\n/).some((l) => l.includes(`:${PROXY_PORT}`) && l.includes("LISTENING"));
  } catch {
    return false;
  }
}

function proxyEnvSet() {
  try {
    return sh("powershell.exe", [
      "-NoProfile", "-Command",
      "[Environment]::GetEnvironmentVariable('ALL_PROXY','User')",
    ]) === PROXY_URL;
  } catch {
    return false;
  }
}

function runKeysOk() {
  try {
    const out = sh("reg.exe", ["query", RUN_KEY]);
    return out.includes(KEY_WATCHDOG);
  } catch {
    return false;
  }
}

/** CA trusted in CurrentUser\Root? */
function certTrusted() {
  const cer = path.join(mitmHome(), "certs", "mitmproxy-ca-cert.cer");
  if (!fs.existsSync(cer)) return "no-cert";
  try {
    const pem = fs.readFileSync(cer, "utf8")
      .replace(/-----BEGIN CERTIFICATE-----|-----END CERTIFICATE-----|\s/g, "");
    const thumb = crypto.createHash("sha1").update(Buffer.from(pem, "base64")).digest("hex").toUpperCase();
    const out = sh("powershell.exe", [
      "-NoProfile", "-Command",
      `(Get-ChildItem Cert:\\CurrentUser\\Root | Where-Object {$_.Thumbprint -eq '${thumb}'}).Count`,
    ]);
    return parseInt(out, 10) > 0 ? "trusted" : "untrusted";
  } catch {
    return "unknown";
  }
}

function watchdogHeartbeat() {
  const log = path.join(mitmHome(), "logs", "watchdog.log");
  try {
    const lines = fs.readFileSync(log, "utf8").trim().split(/\r?\n/);
    const last = lines[lines.length - 1];
    // watchdog writes "YYYY-MM-DD_HH-mm-ss"; new Date needs "YYYY-MM-DD HH:mm:ss"
    const ts = (last.split("\t")[0] || "").replace(/_(\d{2})-(\d{2})-(\d{2})$/, " $1:$2:$3");
    const age = Date.now() - new Date(ts).getTime();
    return { line: last, fresh: age < 5 * 60 * 1000 };
  } catch {
    return { line: null, fresh: false };
  }
}

function addonStale() {
  const src = path.join(bundleRoot(), "addon", "devin_rewrite.py");
  const dst = path.join(mitmHome(), "addon", "devin_rewrite.py");
  try {
    return !fs.readFileSync(src).equals(fs.readFileSync(dst));
  } catch {
    return false;
  }
}

function status() {
  const home = mitmHome();
  const runtime = path.join(home, "python", "python.exe");
  const addon = path.join(home, "addon", "devin_rewrite.py");
  if (!fs.existsSync(runtime) || !fs.existsSync(addon)) {
    return {
      id: "devin-mitm", client: "devin", state: "missing",
      label: "Devin MITM 拦截层",
      detail: "组件未安装：安装后获得 wire-level GetChatMessage 改写",
      listening: false, envSet: false, runKey: false,
      cert: "no-cert", watchdogFresh: false, addonStale: false,
    };
  }
  const listening = portListening();
  const env = proxyEnvSet();
  const runKey = runKeysOk();
  const cert = certTrusted();
  const wd = watchdogHeartbeat();
  const stale = addonStale();
  const faults = [];
  if (!listening) faults.push("proxy-dead");
  if (!env) faults.push("env-missing");
  if (!runKey) faults.push("watchdog-dead");
  if (cert !== "trusted") faults.push("cert-" + cert);
  if (!wd.fresh && listening) faults.push("watchdog-stale");
  if (stale) faults.push("addon-stale");
  const state = faults.length === 0 ? "applied" : listening || env ? "partial" : "pending";
  return {
    id: "devin-mitm", client: "devin", state, label: "Devin MITM 拦截层",
    detail: faults.length ? "故障: " + faults.join(", ") : "mitmdump :8899 + ALL_PROXY + watchdog + CA 全活",
    listening, envSet: env, runKey, cert, watchdogFresh: wd.fresh,
    watchdogLast: wd.line, addonStale: stale,
  };
}

// ---------- install internals ----------

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function writeRunCmd(home) {
  // One physical line for the spawn — batch has no bare line-continuation;
  // splitting args across lines turns them into separate commands.
  const cmd = [
    "@echo off",
    `set "MITM_HOME=${home}"`,
    `cd /d "${home}"`,
    `"${path.join(home, "python", "python.exe")}" "${path.join(home, "launcher.py")}" ` +
      `-q -p ${PROXY_PORT} ` +
      `--set confdir="${path.join(home, "certs")}" ` +
      `-s "${path.join(home, "addon", "devin_rewrite.py")}" ` +
      `--allow-hosts ${ALLOW_HOSTS.replace(/\|/g, "^|")} ` +
      `>> "${path.join(home, "logs", "mitm-live.out.log")}" 2>> "${path.join(home, "logs", "mitm-live.err.log")}"`,
  ].join("\r\n");
  fs.mkdirSync(path.join(home, "logs"), { recursive: true });
  fs.writeFileSync(path.join(home, "run-mitm.cmd"), cmd + "\r\n", "ascii");
}

function regAdd(name, value) {
  execFileSync("reg.exe", ["add", RUN_KEY, "/v", name, "/t", "REG_SZ", "/d", value, "/f"], { windowsHide: true });
}

function regDel(name) {
  try { execFileSync("reg.exe", ["delete", RUN_KEY, "/v", name, "/f"], { windowsHide: true }); } catch { }
}

// Legacy keys from the pre-manager C:\mitmproxy-ca setup — remove on install.
const LEGACY_KEYS = ["DevinMitmWatchdog", "DevinMitmProxy"];

function setUserProxy(on) {
  const val = on ? PROXY_URL : "";
  execFileSync("powershell.exe", [
    "-NoProfile", "-Command",
    `[Environment]::SetEnvironmentVariable('ALL_PROXY',${val ? `'${val}'` : '$null'},'User'); [Environment]::SetEnvironmentVariable('all_proxy',${val ? `'${val}'` : '$null'},'User')`,
  ], { windowsHide: true });
  if (on) { process.env.ALL_PROXY = val; process.env.all_proxy = val; }
  else { delete process.env.ALL_PROXY; delete process.env.all_proxy; }
}

function trustCert(home) {
  const cer = path.join(home, "certs", "mitmproxy-ca-cert.cer");
  if (!fs.existsSync(cer)) return false;
  try {
    execFileSync("certutil.exe", ["-user", "-addstore", "-f", "Root", cer], { windowsHide: true });
    return true;
  } catch {
    return false;
  }
}

function spawnWatchdog(home) {
  // Spawn detached via WMI so the watchdog outlives the spawning process
  // (Start-Process/spawn ties lifetime to parent job objects on this box).
  const ps1 = path.join(home, "mitm-watchdog.ps1");
  const cmd = `powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "${ps1}"`;
  try {
    execFileSync("powershell.exe", [
      "-NoProfile", "-Command",
      `$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = '${cmd.replace(/'/g, "''")}' }; $r.ProcessId`,
    ], { windowsHide: true });
  } catch {
    // fallback for environments without CIM
    try {
      const child = spawn("powershell.exe", [
        "-NoProfile", "-WindowStyle", "Hidden", "-ExecutionPolicy", "Bypass",
        "-File", ps1,
      ], { detached: true, stdio: "ignore", windowsHide: true });
      child.unref();
    } catch { }
  }
}

function killMitm() {
  // mitmdump.exe by name (legacy + managed), python.exe only if under MITM_HOME.
  const home = mitmHome().replace(/'/g, "''");
  try {
    sh("powershell.exe", [
      "-NoProfile", "-Command",
      `Get-CimInstance Win32_Process -Filter "Name='mitmdump.exe' OR Name='python.exe'" ` +
      `| Where-Object {$_.Name -eq 'mitmdump.exe' -or $_.ExecutablePath -like '${home}\\*' ` +
      `-or $_.CommandLine -like '*${home}\\*'} | ForEach-Object {Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue}`,
    ]);
  } catch { }
  // watchdog powershell hosting the loop script
  try {
    sh("powershell.exe", [
      "-NoProfile", "-Command",
      `Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" ` +
      `| Where-Object {$_.CommandLine -like '*mitm-watchdog.ps1*'} ` +
      `| ForEach-Object {Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue}`,
    ]);
  } catch { }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Provision runtime + config into MITM_HOME (idempotent). */
function install() {
  const home = mitmHome();
  const bundle = bundleRoot();
  // runtime is heavy: only copy if python.exe absent
  const rtSrc = path.join(bundle, "runtime", "python");
  const rtDst = path.join(home, "python");
  if (fs.existsSync(rtSrc) && !fs.existsSync(path.join(rtDst, "python.exe"))) {
    copyDir(rtSrc, rtDst);
  }
  // addon always refreshed (Sếp's edits propagate)
  copyDir(path.join(bundle, "addon"), path.join(home, "addon"));
  fs.copyFileSync(path.join(bundle, "launcher.py"), path.join(home, "launcher.py"));
  fs.copyFileSync(path.join(bundle, "mitm-watchdog.ps1"), path.join(home, "mitm-watchdog.ps1"));
  fs.mkdirSync(path.join(home, "logs"), { recursive: true });
  fs.mkdirSync(path.join(home, "captures"), { recursive: true });
  fs.mkdirSync(path.join(home, "certs"), { recursive: true });
  writeRunCmd(home);
  fs.writeFileSync(path.join(home, "state.json"), JSON.stringify({
    installedAt: new Date().toISOString(), version: "1.0.0",
  }, null, 2));
  return home;
}

async function apply() {
  const st0 = status();
  if (st0.state === "missing") {
    install();
  }
  const home = mitmHome();
  // retire legacy C:\mitmproxy-ca keys so two proxies never fight for :8899
  for (const k of LEGACY_KEYS) regDel(k);
  regAdd(KEY_WATCHDOG,
    `powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass ` +
    `-File "${path.join(home, "mitm-watchdog.ps1")}"`);
  regAdd(KEY_PROXY,
    `cmd.exe /c "${path.join(home, "run-mitm.cmd")}"`);
  // trust cert if present (first run generates it; we re-check after start)
  trustCert(home);
  setUserProxy(true);
  spawnWatchdog(home);
  const deadline = Date.now() + 12000;
  while (Date.now() < deadline) {
    if (portListening()) break;
    await sleep(400);
  }
  // CA may have been generated by the first mitmdump run
  if (certTrusted() !== "trusted") trustCert(home);
  return status();
}

function revert() {
  // FAILSAFE ORDER: clear env first — a dead proxy + live ALL_PROXY breaks
  // devin's network with no visible error.
  setUserProxy(false);
  for (const k of [KEY_WATCHDOG, KEY_PROXY]) regDel(k);
  killMitm();
  return status();
}

// ---------- observability API ----------

function logsTail(lines = 60) {
  const log = path.join(mitmHome(), "logs", "rewrite-audit.log");
  try {
    const all = fs.readFileSync(log, "utf8").trim().split(/\r?\n/);
    return { ok: true, lines: all.slice(-lines), path: log };
  } catch {
    return { ok: false, lines: [], path: log };
  }
}

function capturesList(limit = 50) {
  const dir = path.join(mitmHome(), "captures");
  try {
    return fs.readdirSync(dir)
      .filter((f) => f.endsWith(".req") || f.endsWith(".resp"))
      .map((f) => ({
        name: f,
        size: fs.statSync(path.join(dir, f)).size,
        mtime: fs.statSync(path.join(dir, f)).mtimeMs,
      }))
      .sort((a, b) => b.mtime - a.mtime)
      .slice(0, limit);
  } catch {
    return [];
  }
}

function captureRead(name) {
  const dir = path.join(mitmHome(), "captures");
  const full = path.join(dir, path.basename(name));
  try {
    const buf = fs.readFileSync(full);
    return { ok: true, name, size: buf.length, b64: buf.toString("base64") };
  } catch {
    return { ok: false, name };
  }
}

module.exports = { status, apply, revert, install, logsTail, capturesList, captureRead, mitmHome };
