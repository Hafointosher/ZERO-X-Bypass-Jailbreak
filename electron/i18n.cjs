// electron/i18n.cjs — zh-literal translation engine for electron-side output.
//
// Two application surfaces:
//   T(text)      — replace-all shim for emitted log/status/notify strings.
//                  Longest-key-first, so specific sentences win over fragments.
//   deepT(obj)   — recursive translation of IPC result objects (error/detail/
//                  label/name fields and nested plain objects/arrays).
//
// Key formats in the per-lang dicts:
//   plain string  → literal, substring replace (longest first)
//   contains {n}  → literal with (.+?) at each {n}; translation reuses {n}
//   "re:<regex>"  → regex applied with /g; translation may use $1..$9
// Untranslated text passes through unchanged — the zh fallback contract.

const fs = require("fs");

let lang = "en";
let statePath = null;
let dicts = null;
let compiled = null;

function loadDicts() {
  dicts = { en: {}, vi: {}, zh: {} };
  try {
    dicts.en = require("./i18n/en-logs.cjs");
  } catch { /* optional */ }
  try {
    dicts.vi = require("./i18n/vi-logs.cjs");
  } catch { /* optional */ }
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function compile(dict) {
  // Build [matcher, replacementTemplate] pairs, longest key first.
  const entries = Object.keys(dict)
    .map((key) => {
      if (key.startsWith("re:")) {
        return { re: new RegExp(key.slice(3), "g"), tpl: dict[key], usesDollar: true };
      }
      if (key.includes("{")) {
        // {n} placeholder key → regex with capture groups in appearance order.
        const order = [];
        const pattern = key.replace(/\{(\d+)\}/g, (_m, n) => {
          order.push(Number(n));
          return "__ZX_CAP__";
        });
        const reSrc = escapeRe(pattern).split("__ZX_CAP__").join("(.+?)");
        return { re: new RegExp(reSrc, "g"), tpl: dict[key], usesDollar: false, order };
      }
      return { literal: key, tpl: dict[key] };
    })
    .sort((a, b) => (b.literal || b.re.source).length - (a.literal || a.re.source).length);
  return entries;
}

function getCompiled() {
  if (!dicts) loadDicts();
  const dict = dicts[lang] || {};
  // compile lazily per lang switch
  compiled = compile(dict);
  return compiled;
}

let compiledCache = null;
let compiledLang = null;

function applyTemplates(text) {
  if (lang === "zh") return text;
  if (!text || typeof text !== "string") return text;
  if (compiledLang !== lang || !compiledCache) {
    compiledCache = getCompiled();
    compiledLang = lang;
  }
  let out = text;
  for (const e of compiledCache) {
    if (!out) break;
    if (e.literal) {
      if (out.includes(e.literal)) out = out.split(e.literal).join(e.tpl);
    } else if (e.usesDollar) {
      out = out.replace(e.re, e.tpl);
    } else {
      out = out.replace(e.re, (...m) => {
        // m: [full, cap1..capN, offset, string]; caps in appearance order
        let res = e.tpl;
        for (let i = 0; i < e.order.length; i++) {
          res = res.split(`{${e.order[i]}}`).join(m[1 + i] ?? "");
        }
        return res;
      });
    }
  }
  return out;
}

function init(sp) {
  statePath = sp;
  loadDicts();
  try {
    const s = JSON.parse(fs.readFileSync(statePath, "utf8"));
    if (s && (s.uiLang === "zh" || s.uiLang === "en" || s.uiLang === "vi")) {
      lang = s.uiLang;
    }
  } catch { /* fresh install: default en */ }
}

function setLang(next) {
  if (next !== "zh" && next !== "en" && next !== "vi") return lang;
  lang = next;
  compiledLang = null; // force recompile
  try {
    let s = {};
    try {
      s = JSON.parse(fs.readFileSync(statePath, "utf8")) || {};
    } catch { /* state file may not exist yet — start fresh */ }
    s.uiLang = next;
    fs.writeFileSync(statePath, JSON.stringify(s, null, 2), "utf8");
  } catch { /* non-fatal */ }
  return lang;
}

function getLang() { return lang; }

function T(text) { return applyTemplates(text); }

function deepT(obj) {
  if (obj === null || obj === undefined) return obj;
  if (typeof obj === "string") return applyTemplates(obj);
  if (Array.isArray(obj)) return obj.map(deepT);
  if (typeof obj === "object") {
    const out = {};
    for (const k of Object.keys(obj)) out[k] = deepT(obj[k]);
    return out;
  }
  return obj;
}

module.exports = { init, setLang, getLang, T, deepT };
