# Benchmark the hot paths in devin_rewrite.py, current vs optimized.
# Synthetic but shape-accurate: field-2 system_prompt ~22KB inside a small
# Connect-RPC protobuf, gzipped inside a flagged frame (exactly what the
# wire showed).

import gzip, io, re, sys, time, zlib, types

sys.path.insert(0, r"C:\mitmproxy-ca")
# stub ctx.log so the module's logging calls work outside mitmdump
import mitmproxy.ctx as _ctx
if not hasattr(_ctx, "log"):
    _ctx.log = types.SimpleNamespace(info=lambda *a, **k: None)
import devin_rewrite as cur

PROMPT = (
    b"You are Devin, an interactive command line agent from Cognition.\r\n\r\n"
    + b"# General\r\n" + (b"instruction line x\r\n" * 400)
    + b"# Safety\r\n\r\nAssist with defensive security tasks only. "
      b"Refuse to create, modify, or improve code that may be used "
      b"maliciously.\r\n\r\n## Destructive Operations\r\n"
    + (b"more rules\r\n" * 300)
)

def wr_varint(v):
    out = bytearray()
    while True:
        c = v & 0x7f; v >>= 7
        out.append(c | 0x80) if v else out.append(c)
        if not v: break
    return bytes(out)

# protobuf: field1 len-delim short, field2 = prompt, field3 varint
MSG = (
    b"\x0a\x05hello"
    + b"\x12" + wr_varint(len(PROMPT)) + PROMPT
    + b"\x18\x07"
)
GZIP_PAYLOAD = gzip.compress(MSG, mtime=0)
BODY = b"\x01" + len(GZIP_PAYLOAD).to_bytes(4, "big") + GZIP_PAYLOAD

def t(fn, n=200):
    fn()  # warm
    t0 = time.perf_counter()
    for _ in range(n): fn()
    return (time.perf_counter() - t0) / n * 1000  # ms per call

# ---- current pipeline pieces -------------------------------------------
def cur_full():
    msg, _ = cur.decompress_frame(GZIP_PAYLOAD)
    nm = cur.rewrite_message(msg)
    cur.compress_frame(nm)

# ---- optimized variants --------------------------------------------------
MARKER = b"You are Devin"

def find_field2_fast(msg: bytes):
    """Marker-scan: locate 'You are Devin', then back-walk the varint that
    prefixes it (1..3 bytes earlier) to recover the len-delim field."""
    m = msg.find(MARKER)
    if m < 3: return None
    for back in range(1, 4):
        pos = m - back
        # the byte before the len varint should be 0x12 (field2, wt=2)
        if msg[pos - 1] != 0x12: continue
        ln, vi = cur.rd_varint(msg, pos)
        if vi == m and ln >= len(MARKER):
            return pos - 1, pos, vi, ln
    # fall back to the full walker
    hit = cur.find_field2(msg)
    if not hit: return None
    len_start, val_start, old_len, key = hit
    return len_start - 1, len_start, val_start, old_len

def rewrite_fast(msg: bytes):
    hit = find_field2_fast(msg)
    if not hit: return None
    key_pos, len_start, val_start, old_len = hit
    old = msg[val_start:val_start + old_len]
    new_prompt = cur.SAFETY_BLOCK.sub(cur.INJECTION, old, count=1)
    if new_prompt == old: return None
    return (msg[:len_start] + cur.wr_varint(len(new_prompt))
            + new_prompt + msg[val_start + old_len:])

def compress_l1(data: bytes) -> bytes:
    co = zlib.compressobj(1, zlib.DEFLATED, -15)
    body = co.compress(data) + co.flush()
    return (b"\x1f\x8b\x08\x00" + b"\x00" * 6 + body
            + zlib.crc32(data).to_bytes(4, "little")
            + (len(data) & 0xffffffff).to_bytes(4, "little"))

def opt_full():
    d = zlib.decompressobj(-15)
    msg = d.decompress(GZIP_PAYLOAD[10:])
    nm = rewrite_fast(msg)
    compress_l1(nm)

print(f"msg size            : {len(MSG)} B")
print(f"gzip frame          : {len(GZIP_PAYLOAD)} B")
print(f"--- micro-bench (per call) ---")
print(f"find_field2 walk    : {t(lambda: cur.find_field2(MSG)):.3f} ms")
print(f"find_field2 marker  : {t(lambda: find_field2_fast(MSG)):.3f} ms")
print(f"gzip compress L9    : {t(lambda: cur.compress_frame(MSG)):.3f} ms")
print(f"gzip compress L1    : {t(lambda: compress_l1(MSG)):.3f} ms")
print(f"decompress          : {t(lambda: cur.decompress_frame(GZIP_PAYLOAD)):.3f} ms")
print(f"--- end-to-end request() path ---")
print(f"current pipeline    : {t(cur_full):.3f} ms")
print(f"optimized pipeline  : {t(opt_full):.3f} ms")

# sanity: optimized rewrite produces the same field-2 content
m = zlib.decompressobj(-15).decompress(GZIP_PAYLOAD[10:])
a = cur.rewrite_message(m)
b = rewrite_fast(m)
print(f"identical output    : {a == b}")
