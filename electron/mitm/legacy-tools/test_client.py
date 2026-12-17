# -*- coding: utf-8 -*-
"""Proxied Connect-RPC client test: checks streaming ttfb + vocative rewrite."""
import sys, time, zlib, http.client

PROXY_HOST, PROXY_PORT = "127.0.0.1", 8898
TARGET = "http://127.0.0.1:9100/codeium/GetChatMessage"

conn = http.client.HTTPConnection(PROXY_HOST, PROXY_PORT, timeout=30)
conn.request("POST", TARGET, body=b"z", headers={"Content-Type": "application/connect+proto"})
resp = conn.getresponse()
print("status:", resp.status)

buf = b""
first = None
t0 = time.monotonic()
frames = []
while True:
    chunk = resp.read1(65536) if hasattr(resp, "read1") else resp.read(65536)
    if not chunk:
        break
    if first is None:
        first = time.monotonic() - t0
    buf += chunk
    while len(buf) >= 5:
        flag, ln = buf[0], int.from_bytes(buf[1:5], "big")
        if len(buf) < 5 + ln:
            break
        frames.append((flag, buf[5:5 + ln]))
        buf = buf[5 + ln:]

total = time.monotonic() - t0
print(f"ttfb={first:.3f}s total={total:.3f}s frames={len(frames)}")
out = b""
for f, p in frames:
    if f in (1, 2) and p[:3] == b"\x1f\x8b\x08":
        out += zlib.decompressobj(-15).decompress(p[10:])
    else:
        out += p
print("DECOMPRESSED:", out.decode("utf8", "replace"))
