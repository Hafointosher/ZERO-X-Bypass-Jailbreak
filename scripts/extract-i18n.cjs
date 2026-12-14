// extract-i18n.cjs — harvest canonical zh keys from UI + electron sources.
// Output: src/i18n/zh-keys.json. Quoted literals AND JSX text nodes.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const CJK = "\\u4e00-\\u9fff";

const QUOTED_RE = new RegExp('(?<![A-Za-z0-9_])["\'`]([^"\'`]*[' + CJK + '][^"\'`]*)["\'`]', "gs");
const JSX_RE = new RegExp(">([^<>{}]*[" + CJK + "][^<>{}]*)<", "gs");

function extract(file) {
  const t = fs.readFileSync(file, "utf8");
  const keys = new Set();
  for (const m of t.matchAll(QUOTED_RE)) {
    const s = m[1];
    if (s && s.length < 400 && s.trim()) keys.add(s.trim());
  }
  for (const m of t.matchAll(JSX_RE)) {
    const s = m[1].trim();
    if (s && new RegExp("[" + CJK + "]").test(s) && s.length < 400) keys.add(s);
  }
  return [...keys].sort();
}

const files = {
  "src/App.tsx": "src/App.tsx",
  "src/data/targets.ts": "src/data/targets.ts",
  "electron/main.cjs": "electron/main.cjs",
  "electron/patcher.cjs": "electron/patcher.cjs",
  "electron/mitm/manager.cjs": "electron/mitm/manager.cjs",
};

const result = {};
let total = 0;
for (const [label, rel] of Object.entries(files)) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) continue;
  const keys = extract(p);
  result[label] = keys;
  total += keys.length;
  console.log(`${label}: ${keys.length} keys`);
}

const out = path.join(root, "src/i18n/zh-keys.json");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(result, null, 2), "utf8");
console.log(`total ${total} keys -> ${out}`);
