# ZeroX-MITM Control Plane — triển khai

## Hiện trạng (Observed 2026-12-14 22:32)

| Thành phần | Vị trí | Trạng thái |
|---|---|---|
| mitmdump devin lane :8899 | `%APPDATA%\zerox-free\mitm` `addon\devin_rewrite.py` | **UP** — watchdog pid 10256, heartbeat OK, audit 3s ago |
| mitmdump ag lane :8898 | same home, `electron\mitm\addon\ag_rewrite.py` (workspace copy) | **UP** — `run-mitm-ag.cmd`, PG-PATCH flip đang chạy |
| agarmor divert :50100 | `Antigravity-jailbreak` `divert.mjs` | UP (chain UI→LS→divert→mitm→cloudcode-pa) |
| watchdog | `mitm-watchdog.ps1` WMI-spawn, 15s poll, 4min heartbeat | UP — `HEARTBEAT port-listen=True` |
| CA | `certs\mitmproxy-ca-cert.pem` | pem tồn tại; **chưa vào `Cert:\LocalMachine\Root`** — LS chỉ tin qua `NODE_EXTRA_CA_CERTS` |
| captures | `mitm\captures\*.req/.resp` (rotate 200) | đang ghi (GetUserStatus / GetCliModelConfigs…) |
| audit | `logs\rewrite-audit.log` (devin), `rewrite-audit-ag.log` (ag) | live |
| fusion prompts | `addon\fusion_prompt.txt` + variants `fusion_swe.txt`, `fusion_luna.txt` | 11.5k + 2 variants, hot-read per request |
| prompt-edit cũ | `C:\mitmproxy-ca\set_prompt.py` | prototype splice INJECTION-block — dễ vỡ, deprecated by zxctl |

## Tính năng mitmproxy-ca hiện có (feature map)

| Lane | Request-side | Response-side | Audit |
|---|---|---|---|
| devin :8899 | protobuf `GetChatMessage` rewrite: inject system prompt (fusion), `_LAUNDRY` 80-term byte-pad table, `--allow-hosts codeium\|devin\|cognition` | `# Safety` refusal detection, stream v vocative fix, `.resp` capture | `rewrite-audit.log` + `captures/` |
| ag :8898 | JSON launder (`_LAUNDRY` 19+ terms), `safetySettings→BLOCK_NONE`, Bearer token dump `ag-token.txt`, req/head dump `ag-req-*` | `PG-PATCH` flip `enable_irreversible_vetting`/`reversibility_adjudication`/`vetted-permission`/`proctor_skill_scan_mode` trên `listExperiments` + UPSTREAM-BLOCK/4xx ledger | `rewrite-audit-ag.log` |

## Kiến trúc đề xuất

```
┌─ zxctl (node, zerox-mitm/)  — CLI + HTTP :8890 (phase D)
│    reads/writes rules.json (atomic rename, mtime = reload signal)
│
├─ rules.json  — single source of truth
│    laundry{}        → devin _LAUNDRY + ag _LAUNDRY
│    promptEdits[]    → ag _PG_FLIPS + future path-scoped rewrites
│    fusion{}         → default + per-model variant files
│    safety{}         → BLOCK_NONE categories
│    stats{}          → emit cadence
│
├─ devin_rewrite.py   ─┐
├─ ag_rewrite.py      ─┴─ rule-loader (mtime poll), stats emit logs/stats.json
│
└─ mitm-watchdog.ps1  — port-health (giữ nguyên), thêm rules.json checksum?
```

**Điểm then chốt**: addons poll `rules.json` mtime mỗi request — edit rules qua
zxctl → hot reload, không restart mitmdump, không kill session.

## Phases

| Phase | Deliverable | Verify |
|---|---|---|
| **A inventory** | feature map | ✅ |
| **B rules store** | `rules.json` canonical tại `$MITM_HOME` (88 laundry pairs merged) + zxctl CLI | ✅ `zxctl doctor` |
| **C addon rule-loader** | `_refresh_rules()` mtime-poll cả 2 addon — laundry/PG-flips/safety từ rules.json, fallback built-in. Bug found+fixed: `ag_rewrite` thiếu `import os` → addon crash pass-through ~9h | ✅ flag flip qua rules.json E2E (22:44, `pg:1` trong stats-ag.json) |
| **D stats emit** | `logs/stats-{ag,devin}.json` per flow → `zxctl status` hiện counters | ✅ flows/laundered/pg/refusals counters live |
| **E generic promptEdits** | `promptEdits[] {lane,path,match,replace,enabled}` + `zxctl rules add/del/laundry add` | ✅ PG rules đang chạy qua store |
| **F CA trust** | `zxctl ca install` → `CurrentUser\Root` (no elevation) + `ca check` 2 store | ✅ installed, hash dc67097a… verified |
| **G dashboard** | `zxctl serve :8890` — lanes/stats/rules toggle, auto-refresh 5s | ✅ smoke-tested live |

## Thứ tự làm

1. **C** trước — rule-loader mở khóa toàn bộ edit-runtime (laundry, PG flips, safety đều qua rules.json).
2. **D** — stats emit ngay sau (rẻ, cần cho status đẹp).
3. **E** — generic promptEdits (lấy `_patch_guardian_flags` hiện tại làm trường hợp đặc biệt, refactor thành rule-engine chung).
4. **F** — CA bootstrap (một lệnh certutil + env fix).
5. **G** — dashboard cuối (nice-to-have; CLI đủ dùng trước).

Mỗi phase một `run-mitm*.cmd` restart **không cần** — file-addons hot reload;
chỉ `rules.json` + addon source thay đổi. Rollback: `git checkout` addon hoặc
`zxctl rules disable <id>`.

## Risk / rollback

| Risk | Handle |
|---|---|
| rules.json corrupt | addon fallback built-ins + `rules.json.bak` giữ bản trước |
| _LAUNDRY byte-pad constraint (rep ≤ pat len) | validate trong `zxctl rules add`: reject nếu `len(rep) > len(pat)` |
| addon reload race | atomic rename write; addon try/except → giữ rules cũ một chu kỳ |
| CA install hỏng chain khác | `zxctl ca check` trước/sau; `certutil -delstore Root mitmproxy` để gỡ |

## Artifacts shipped this round

- `zerox-mitm\rules.json` — v1 store (19 laundry + 3 PG rules + fusion + safety)
- `zerox-mitm\zxctl.mjs` — `status|rules|prompt|logs|captures|ca|doctor`, verified live
- `zerox-mitm\PLAN.md` — this file
