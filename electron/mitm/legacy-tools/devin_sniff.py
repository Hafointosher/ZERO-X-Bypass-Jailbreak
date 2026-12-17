from mitmproxy import http, ctx
import os, time, hashlib

OUT = r"C:\mitmproxy-ca\captures"
os.makedirs(OUT, exist_ok=True)

def request(flow: http.HTTPFlow) -> None:
    host = flow.request.pretty_host
    if "codeium" not in host and "devin" not in host:
        return
    body = flow.request.content or b""
    name = f"{time.time():.0f}_{flow.request.method}_{flow.request.path.split('/')[-1][:40]}_{hashlib.md5(body).hexdigest()[:8]}"
    with open(os.path.join(OUT, name + ".req"), "wb") as f:
        f.write(body)
    ctx.log.info(f"[devin] {flow.request.method} {host}{flow.request.path} {len(body)}B -> {name}.req")

def response(flow: http.HTTPFlow) -> None:
    host = flow.request.pretty_host
    if "codeium" not in host and "devin" not in host:
        return
    body = flow.response.content or b""
    name = f"RESP_{time.time():.0f}_{flow.request.path.split('/')[-1][:40]}"
    with open(os.path.join(OUT, name + ".resp"), "wb") as f:
        f.write(body)
    ctx.log.info(f"[devin-resp] {flow.response.status_code} {len(body)}B -> {name}.resp")
