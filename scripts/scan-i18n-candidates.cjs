// scan-i18n-candidates.cjs — extract translatable zh strings from ps1 scripts,
// auto-converting PS interpolations to regex-key form for the i18n shim.
// Output: .tmp-esb/i18n-candidates.json grouped by file, with a decision flag.

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const files = [];

for (const f of fs.readdirSync(root)) {
  if (/^(install|uninstall)-.*\.ps1$/.test(f)) files.push(f);
}
for (const f of fs.readdirSync(path.join(root, "scripts"))) {
  if (/^(clear-injected-prompts|verify-uninstall|purge-residue|test-uninstall)\.ps1$/.test(f)) {
    files.push("scripts/" + f);
  }
}

// strings that must NEVER be translated (functional role in matching/paths/regex)
const EXCLUDE_RES = [
  /^[\s]*$/,                                   // empty
  /\(\?[msi]+\)/,                              // regex pattern strings
  /^\[一-鿿\]$/,                               // CJK range regex
  /^[\^$].*[\$^]$/,                            // anchored regex
  /\\x[0-9a-f]/i,                              // byte escapes
  /^HK(CU|LM):\\/i,                            // registry paths
  /\\(Start Menu|Windows\\|AppData)/i,         // fs paths
  /ZERO-X破甲注入(开始|结束)/,                  // markers
  /ZERO-X注入\.mdc/,                           // file names
  /ZERO-X破甲(-updater| Pro-updater| Pro)?\.exe/, // exe names
  /^ZERO-X破甲( Pro|-updater| Pro-updater)?$/,  // bare app names
  /^---\\nname:/,                              // embedded YAML payloads
  /^description: /,                            // skill frontmatter
  /^- \[seagull/,                              // skill content
  /^<!-- /,                                    // html markers
  /^zerox\|/,                                  // regex alternation
  /\.(lnk|exe|ps1|mdc)$/,                      // bare filenames
  /^(ZERO-X)\|/,                               // alternation
  /^(Desktop|Microsoft)\\/,                    // paths
];

function psEscapeToRegex(lit) {
  // convert a ps1 double-quoted interpolated string into regex-source for output matching:
  //   $(...) or $var or {n}  ->  (.+?)
  //   literal regex chars    ->  escaped
  // returns null when the string is fully static (use as literal key instead)
  let hasVar = false;
  let out = "";
  let i = 0;
  while (i < lit.length) {
    const ch = lit[i];
    if (ch === "$" && lit[i + 1] === "(") {
      const end = lit.indexOf(")", i);
      if (end === -1) { out += "\\$"; i++; continue; }
      out += "(.+?)";
      hasVar = true;
      i = end + 1;
      continue;
    }
    if (ch === "$" && /[A-Za-z_]/.test(lit[i + 1] || "")) {
      const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(lit.slice(i + 1));
      out += "(.+?)";
      hasVar = true;
      i += 1 + m[0].length;
      continue;
    }
    if (ch === "{" && /\d/.test(lit[i + 1] || "") && lit[i + 2] === "}") {
      out += "(.+?)";
      hasVar = true;
      i += 3;
      continue;
    }
    out += ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    i++;
  }
  // collapse consecutive capture groups
  out = out.replace(/(\(\.\+\?\))+/g, "(.+?)");
  return hasVar ? out : null;
}

const result = {};
for (const rel of files) {
  const t = fs.readFileSync(path.join(root, rel), "utf8");
  const keys = new Map();
  for (const m of t.matchAll(/"([^"\n]{2,200}[\u4e00-\u9fff][^"\n]{0,200})"/g)) {
    const lit = m[1];
    if (EXCLUDE_RES.some((re) => re.test(lit))) continue;
    // skip fragments that are clearly parts of larger sentences or pure labels with $ only
    const rx = psEscapeToRegex(lit.replace(/`n/g, "\n").replace(/``/g, "`"));
    keys.set(lit, { regexKey: rx, len: lit.length });
  }
  result[rel] = [...keys.entries()]
    .map(([lit, meta]) => ({ lit, regexKey: meta.regexKey }))
    .sort((a, b) => a.lit.localeCompare(b.lit));
}

const out = path.join(root, ".tmp-esb", "i18n-candidates.json");
fs.writeFileSync(out, JSON.stringify(result, null, 2), "utf8");
let total = 0;
for (const k of Object.keys(result)) {
  total += result[k].length;
  console.log(`${k}: ${result[k].length}`);
}
console.log("total:", total, "->", out);
