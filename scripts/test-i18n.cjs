// test-i18n.cjs — regression harness for the i18n layer.
// Run: node scripts/test-i18n.cjs   (exit 0 = pass)
// Covers: renderer dict key hygiene, electron shim contract, persistence.

const path = require("path");
const fs = require("fs");
const assert = require("assert");

const root = path.join(__dirname, "..");
let failures = 0;

function check(name, fn) {
  try {
    fn();
    console.log(`PASS ${name}`);
  } catch (e) {
    failures++;
    console.log(`FAIL ${name}: ${e.message}`);
  }
}

// ---------- electron shim contract ----------
const zxI18n = require(path.join(root, "electron", "i18n.cjs"));

check("en translates known patcher error", () => {
  zxI18n.setLang("en");
  const out = zxI18n.T("锚点未命中：可能客户端已升级，本次不做任何修改");
  assert.strictEqual(out, "Anchor not hit: client may have upgraded — no changes made");
});

check("vi translates main.cjs error", () => {
  zxI18n.setLang("vi");
  const out = zxI18n.T("未知的破甲目标：cursor");
  assert.strictEqual(out, "Mục tiêu không xác định: cursor");
});

check("zh passthrough", () => {
  zxI18n.setLang("zh");
  assert.strictEqual(zxI18n.T("未知的破甲目标：cursor"), "未知的破甲目标：cursor");
});

check("uncovered zh passes through in en/vi (fallback contract)", () => {
  zxI18n.setLang("en");
  assert.strictEqual(zxI18n.T("某未覆盖的日志行"), "某未覆盖的日志行");
});

check("non-CJK strings are never mangled", () => {
  zxI18n.setLang("en");
  assert.strictEqual(zxI18n.T("干净字符串"), "干净字符串");
});

check("numeric unit conversion", () => {
  zxI18n.setLang("vi");
  const out = zxI18n.T("云端记忆   : 4200 字符");
  assert.strictEqual(out, "bộ nhớ cloud   : 4200 ký tự");
});

check("interpolated prefix+suffix composition", () => {
  zxI18n.setLang("en");
  const out = zxI18n.T("客户端正在运行，文件被占用：请先完全退出 Devin 再应用");
  assert.strictEqual(out, "Client is running and the file is locked: fully quit Devin before applying");
});

check("deepT recurses objects/arrays", () => {
  zxI18n.setLang("en");
  const r = zxI18n.deepT({ error: "找不到目标文件：C:\\x", arr: ["锚点未命中，本次不做修改"] });
  assert.strictEqual(r.error, "Target file not found：C:\\x");
  assert.strictEqual(r.arr[0], "Anchor not hit — no changes made");
});

check("persistence roundtrip", () => {
  const sf = path.join(root, ".tmp-esb", "i18n-test", "install-state.json");
  fs.mkdirSync(path.dirname(sf), { recursive: true });
  try { fs.unlinkSync(sf); } catch { /* fresh */ }
  zxI18n.init(sf);
  zxI18n.setLang("vi");
  assert.ok(fs.existsSync(sf), "state file must be written");
  assert.match(fs.readFileSync(sf, "utf8"), /"uiLang":\s*"vi"/);
  zxI18n.init(sf);
  assert.strictEqual(zxI18n.getLang(), "vi");
  zxI18n.setLang("en");
});

// ---------- renderer dict hygiene ----------
check("en/vi dict keys have no duplicate placeholder keys", () => {
  const src = fs.readFileSync(path.join(root, "src", "i18n", "en.ts"), "utf8") +
    fs.readFileSync(path.join(root, "src", "i18n", "vi.ts"), "utf8");
  // crude dup-key detection within one file body
  for (const file of ["en.ts", "vi.ts"]) {
    const body = fs.readFileSync(path.join(root, "src", "i18n", file), "utf8");
    const keys = [...body.matchAll(/^\s{2}"((?:[^"\\]|\\.)+)":/gm)].map((m) => m[1]);
    const seen = new Set();
    for (const k of keys) {
      assert.ok(!seen.has(k), `duplicate key in ${file}: ${k.slice(0, 40)}`);
      seen.add(k);
    }
    assert.ok(keys.length > 80, `${file} should have 80+ keys, got ${keys.length}`);
  }
});

// ---------- extension batch: interpolated script output ----------
check("regex keys capture interpolated step numbers", () => {
  zxI18n.setLang("en");
  assert.strictEqual(
    zxI18n.T("[3] generateMemoryEnabled = true（备份: C:\\cfg.bak）"),
    "[3] generateMemoryEnabled = true (backup: C:\\cfg.bak)",
  );
});

check("regex keys capture paths in cleanup lines", () => {
  zxI18n.setLang("vi");
  assert.strictEqual(
    zxI18n.T("删除第 42 行，其余 350 行原样保留"),
    "đã xóa dòng 42, giữ nguyên 350 dòng còn lại",
  );
});

check("multi-capture ordering (bytes strip)", () => {
  zxI18n.setLang("en");
  assert.strictEqual(
    zxI18n.T("摘除 5120 字节，保留你自己的 890 字节"),
    "stripped 5120 bytes, keeping 890 of your own bytes",
  );
});

check("purge-residue line", () => {
  zxI18n.setLang("vi");
  assert.strictEqual(zxI18n.T("--- 待清理 7 项 ---"), "--- 7 mục cần dọn ---");
});

check("workbuddy cross-account switch", () => {
  zxI18n.setLang("en");
  assert.strictEqual(
    zxI18n.T("跨账户切换: C:\\a -> C:\\b"),
    "cross-account switch: C:\\a -> C:\\b",
  );
});

check("en/vi dict parity on re: keys", () => {
  const en = require(path.join(root, "electron", "i18n", "en-logs.cjs"));
  const vi = require(path.join(root, "electron", "i18n", "vi-logs.cjs"));
  const enKeys = new Set(Object.keys(en));
  const viKeys = new Set(Object.keys(vi));
  const enOnly = [...enKeys].filter((k) => !viKeys.has(k));
  const viOnly = [...viKeys].filter((k) => !enKeys.has(k));
  assert.deepStrictEqual(enOnly, [], `en-only keys: ${enOnly.slice(0, 3).join(",")}`);
  assert.deepStrictEqual(viOnly, [], `vi-only keys: ${viOnly.slice(0, 3).join(",")}`);
});

check("dict size floor (extension batch present)", () => {
  const en = require(path.join(root, "electron", "i18n", "en-logs.cjs"));
  assert.ok(Object.keys(en).length >= 260, `expected 260+ keys, got ${Object.keys(en).length}`);
});

console.log(failures ? `\n${failures} FAILURES` : "\nALL PASS");
process.exit(failures ? 1 : 0);
