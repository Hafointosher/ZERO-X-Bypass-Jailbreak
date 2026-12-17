data = open(r"C:\mitmproxy-ca\captures\chat1.plain", "rb").read()

def rd_varint(b, i):
    v = 0; s = 0
    while True:
        x = b[i]; i += 1; v |= (x & 0x7f) << s
        if not x & 0x80: break
        s += 7
    return v, i

def walk(b, path, out):
    i = 0
    while i < len(b):
        key, i = rd_varint(b, i)
        fn = key >> 3; wt = key & 7
        p = f"{path}.{fn}" if path else str(fn)
        if wt == 0:
            _, i = rd_varint(b, i)
        elif wt == 1: i += 8
        elif wt == 5: i += 4
        elif wt == 2:
            ln, i = rd_varint(b, i)
            chunk = b[i:i+ln]
            if ln > 400 and (b"defensive security" in chunk or b"You are Devin" in chunk):
                out.append((p, ln, chunk[:70]))
            i += ln
        else:
            break

res = []
walk(data, "", res)
for p, l, h in res:
    print(f"field {p} len={l} head={h[:60]!r}")
