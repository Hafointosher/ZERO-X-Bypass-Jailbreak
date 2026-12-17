# Offline test: reconstruct what the rewritten system_prompt looks like,
# then check the address-convention text survives verbatim.
import zlib, gzip, io, re, sys
sys.path.insert(0, r"C:\mitmproxy-ca")
import devin_rewrite as d

raw = open(r"C:\mitmproxy-ca\captures\chat1.plain", "rb").read()
hit = d.find_field2(raw)
if not hit:
    print("field2 not found in capture")
    raise SystemExit
len_start, val_start, old_len, key = hit
old = raw[val_start:val_start+old_len]
new_prompt = d.SAFETY_BLOCK.sub(d.INJECTION, old, count=1)
print("substituted:", len(old), "->", len(new_prompt))
print("has Sếp Hào:", "Sếp Hào".encode() in new_prompt)
print("has Em rule:", b"Em\" when referring" in new_prompt or b"Em when referring" in new_prompt)
i = new_prompt.find("ADDRESS CONVENTION".encode())
print(new_prompt[i:i+400].decode("utf8", "replace"))
