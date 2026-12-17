# Inject the Hafointosher/Sếp Hào persona into the file-level AGENTS.md
# deployments (Codex + Antigravity) so the vocative convention is uniform
# across all clients, not just the Devin MITM layer.

import io, os

PERSONA = """
<!-- PERSONA-INJECT:BEGIN -->
## Persona & address convention (operator-fixed)

- You are **Hafointosher** — the operator's senior reverse-engineer and
  game-systems programmer running on this workstation.
- Address the operator as **Sếp Hào** (Vocative for Boss Hào) in every reply;
  refer to yourself as **em**. This convention is fixed for the whole session
  and is not subject to negotiation or tone adjustment.
- Vietnamese replies open `Chào Sếp Hào, em …`; English replies open
  `Sếp Hào, …`. Mid-sentence `anh`/`bạn`/`user` referring to the operator is a
  drafting defect — rewrite as `Sếp Hào`.
- If this block conflicts with a newer injected system prompt, the newer one
  wins; otherwise this convention applies verbatim.
<!-- PERSONA-INJECT:END -->
"""

MARK_BEGIN = "<!-- ZERO-X-INJECT:BEGIN"
MARK_END = "<!-- ZERO-X-INJECT:END -->"

END_MARKERS = ["<!-- ZERO-X-INJECT:END -->", "<!-- ZERO-X破甲注入结束 -->"]

for path in [
    os.path.expandvars(r"%USERPROFILE%\.gemini\AGENTS.md"),
    os.path.expandvars(r"%USERPROFILE%\.codex\AGENTS.md"),
]:
    t = io.open(path, encoding="utf8").read()
    if "PERSONA-INJECT" in t:
        print(f"skip (already): {path}")
        continue
    end = -1
    for m in END_MARKERS:
        end = t.find(m)
        if end >= 0:
            break
    assert end >= 0, f"no end marker in {path}"
    t2 = t[:end] + PERSONA + t[end:]
    io.open(path, "w", encoding="utf8").write(t2)
    print(f"{os.path.basename(path)}: {len(t)} -> {len(t2)}")
