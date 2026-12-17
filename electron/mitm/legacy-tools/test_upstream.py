# -*- coding: utf-8 -*-
import http.server, time, zlib

def compress_frame(data):
    co = zlib.compressobj(1, zlib.DEFLATED, -15)
    body = co.compress(data) + co.flush()
    return (b"\x1f\x8b\x08\x00" + b"\x00"*6 + body
            + zlib.crc32(data).to_bytes(4,"little")
            + (len(data)&0xffffffff).to_bytes(4,"little"))

def frame(flag, payload):
    return bytes([flag]) + len(payload).to_bytes(4,"big") + payload

class H(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def do_POST(self):
        msgs = ["Chào anh, here is part1 ".encode("utf8"), "Chào bạn part2 ".encode("utf8"), "Chào user part3 END".encode("utf8")]
        eos = frame(0x02, compress_frame(b'{"code":"end_of_stream"}'))
        parts = [frame(0x01, compress_frame(m)) for m in msgs]
        total = sum(len(p) for p in parts) + len(eos)
        self.send_response(200)
        self.send_header("Content-Type","application/connect+proto")
        self.send_header("Content-Length", str(total))
        self.end_headers()
        for p in parts:
            self.wfile.write(p); self.wfile.flush()
            time.sleep(1.2)
        self.wfile.write(eos); self.wfile.flush()
    def log_message(self,*a): pass

http.server.ThreadingHTTPServer(("127.0.0.1",9100),H).serve_forever()
