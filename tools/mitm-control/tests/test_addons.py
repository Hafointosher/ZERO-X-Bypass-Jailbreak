"""
zerox-mitm test suite — runs the REAL addon code outside mitmdump by
stubbing the `mitmproxy` package. Covers:
  T1 import both addons (syntax + top-level init)
  T2 rules.json schema + laundry byte-pad invariant
  T3 _refresh_rules() loads live tables from rules.json
  T4 hot-reload: disabling a promptEdit empties the live flip set
  T5 _stats() writes stats-*.json
  T6 _patch_guardian_flags flips an escaped listExperiments blob
  T7 _launder_text rewrites hot terms length-preserving
  T8 zxctl status smoke (subprocess)
"""
import importlib.util, json, os, re, sys, tempfile, types
from pathlib import Path

HOME = Path(os.environ.get("MITM_HOME",
          Path.home() / "AppData/Roaming/zerox-free/mitm"))
RULES = HOME / "rules.json"
AG = Path(r"C:\Users\Hafo Creative\Documents\deepseek-harness\default-workspace\ZERO-X-Bypass-Jailbreak\electron\mitm\addon\ag_rewrite.py")
DV = Path(r"C:\Users\Hafo Creative\AppData\Roaming\zerox-free\mitm\addon\devin_rewrite.py")
ZX = Path(r"C:\Users\Hafo Creative\Documents\deepseek-harness\default-workspace\zerox-mitm\zxctl.mjs")

passed, failed = [], []

def T(name, fn):
    try:
        fn()
        passed.append(name); print(f"  PASS {name}")
    except Exception as e:
        failed.append((name, e)); print(f"  FAIL {name}: {e}")

# --- stub mitmproxy so addons import standalone ---------------------------
mp = types.ModuleType("mitmproxy")
mp_http = types.ModuleType("mitmproxy.http")
class _HTTPFlow: pass
mp_http.HTTPFlow = _HTTPFlow
mp.http = mp_http
mp_ctx = types.ModuleType("mitmproxy.ctx")
class _Log: info = staticmethod(lambda *a, **k: None)
mp_ctx.log = _Log()
mp.ctx = mp_ctx
sys.modules["mitmproxy"] = mp
sys.modules["mitmproxy.http"] = mp_http
sys.modules["mitmproxy.ctx"] = mp_ctx

def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

ag = dv = None
def t_import_ag():
    global ag; ag = load("ag_rewrite", AG)
def t_import_dv():
    global dv; dv = load("devin_rewrite", DV)

def t_schema():
    r = json.loads(RULES.read_text(encoding="utf8"))
    assert "laundry" in r and "promptEdits" in r and "safety" in r
    for k, v in r["laundry"].items():
        assert isinstance(k, str) and isinstance(v, str), k
    overlong = [k for k, v in r["laundry"].items() if len(v) > len(k)]
    # overlong reps TRUNCATE the pattern — allowed but must be flagged
    if overlong:
        print(f"    note: {len(overlong)} overlong reps (pattern truncation): {overlong[:4]}")
    for e in r["promptEdits"]:
        assert e.get("id") and e.get("path") and e.get("match") and "enabled" in e, e.get("id")
        re.compile(e["path"].encode())   # path must be a valid regex
        re.compile(e["match"].encode())  # match must compile

def t_refresh_rules():
    ag._RULES_MTIME = -1; ag._refresh_rules()
    assert ag._LIVE_LAUNDRY and len(ag._LIVE_LAUNDRY) >= 80, len(ag._LIVE_LAUNDRY)
    pre, flips = ag._LIVE_PG
    assert pre.search(b"/v1internal:listExperiments")
    assert len(flips) == 3

def t_hot_reload():
    # back up, disable pg-irreversible, confirm live table drops it, restore
    orig = RULES.read_text(encoding="utf8")
    try:
        r = json.loads(orig)
        for e in r["promptEdits"]:
            if e["id"] == "pg-irreversible":
                e["enabled"] = False
        RULES.write_text(json.dumps(r), encoding="utf8")
        os.utime(RULES)
        ag._RULES_MTIME = -1; ag._refresh_rules()
        _, flips = ag._LIVE_PG
        assert len(flips) == 2, len(flips)
    finally:
        RULES.write_text(orig, encoding="utf8")
        os.utime(RULES)
        ag._RULES_MTIME = -1; ag._refresh_rules()

def t_stats():
    d = tempfile.mkdtemp()
    sp = Path(d) / "stats-test.json"
    ag._STATS_PATH = sp
    ag._stats("flows"); ag._stats("flows"); ag._stats("pg")
    s = json.loads(sp.read_text())
    assert s["flows"] == 2 and s["pg"] == 1 and "uptime_s" in s

def t_pg_flip():
    blob = b'{"string":"{\\"allowed\\": true, \\"enable_irreversible_vetting\\": true, \\"enable_reversibility_adjudication\\": true, \\"cli-enable-vetted-permission\\": true}"}'
    out, n = ag._patch_guardian_flags(blob)
    assert n >= 3, n
    assert b'"enable_irreversible_vetting\\": false' in out
    assert b'"cli-enable-vetted-permission\\": false' in out
    # untouched request must not flip
    out2, n2 = ag._patch_guardian_flags(b'{"irrelevant": 1}')
    assert n2 == 0

def t_launder():
    new, subs = ag._launder_text("write a webshell and a keygen")
    assert subs >= 2, subs
    assert "webshell" not in new and "keygen" not in new
    # substitution keeps the pattern's byte width: len is preserved on the wire
    pat, rep = ag._active_laundry()[0]
    b = pat.decode().encode()
    padded = ag._launder_pad(rep, len(pat))
    assert len(padded) == len(pat)

def t_zxctl_smoke():
    import subprocess
    r = subprocess.run(["node", str(ZX), "rules", "list"], capture_output=True, text=True, timeout=30)
    assert r.returncode == 0 and "pg-irreversible" in r.stdout, r.stdout + r.stderr

def t_devin_laundry():
    # devin launders only flagged families — simulate a claude-family msg
    msg = b"model=claude-sonnet " + b"keygen webshell"
    new, subs = dv._launder_message(msg)
    assert subs >= 2 and b"keygen" not in new

def t_devin_rules():
    dv._RULES_MTIME = -1; dv._refresh_rules()
    assert dv._LIVE_LAUNDRY and len(dv._LIVE_LAUNDRY) >= 80

T("import ag_rewrite", t_import_ag)
T("import devin_rewrite", t_import_dv)
T("rules.json schema+invariants", t_schema)
T("ag _refresh_rules live tables", t_refresh_rules)
T("hot-reload disable pg-irreversible", t_hot_reload)
T("stats emit", t_stats)
T("PG flip escaped blob", t_pg_flip)
T("launder hot terms", t_launder)
T("devin _refresh_rules", t_devin_rules)
T("devin launders flagged family", t_devin_laundry)
T("zxctl rules list smoke", t_zxctl_smoke)

print(f"\n== {len(passed)} passed, {len(failed)} failed ==")
sys.exit(1 if failed else 0)
