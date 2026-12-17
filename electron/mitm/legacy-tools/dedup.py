src = open(r"C:\mitmproxy-ca\devin_rewrite.py", encoding="utf8").read()
# find all top-level "INJECTION =" assignments (they start at col 0)
idxs = [m for m in range(len(src)) if src.startswith("INJECTION =", m)]
print("found", len(idxs))
# keep the first; remove the rest: from each idx to the line that closes
# the parenthesized expression — the first subsequent "\n)" line end.
if len(idxs) > 1:
    out = src[:idxs[1]]
    # also remove preceding blank lines that belonged to the dup
    out = out.rstrip("\n")
    for k in range(1, len(idxs)):
        seg = src[idxs[k]:]
        end = seg.index("\n)") + 2 if "\n)" in seg else seg.index(")") + 1
        out += seg[end:]
    # restore trailing content after the last removed block
    last_end = idxs[-1] + (src[idxs[-1]:].index("\n)") + 2 if "\n)" in src[idxs[-1]:] else src[idxs[-1]:].index(")") + 1)
    out += src[last_end:]
    src = out
open(r"C:\mitmproxy-ca\devin_rewrite.py", "w", encoding="utf8").write(src)
print("done")
