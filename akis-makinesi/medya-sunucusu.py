#!/usr/bin/env python3
"""Akış Makinesi için yerel medya sunucusu.

Dosyaya çift tıklanınca sayfa file:// ile açılır; YouTube bu durumda gömülü
oynatıcıyı engelleyebilir. Bu betik yalnızca 127.0.0.1 üzerinde geçici bir
yerel sunucu açar ve tarayıcıyı doğru adrese yönlendirir.
"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

root = Path(__file__).resolve().parent

def handler(*args, **kwargs):
    return SimpleHTTPRequestHandler(*args, directory=str(root), **kwargs)

server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
port = server.server_address[1]
url = f"http://127.0.0.1:{port}/index.html"
print("Akış Makinesi yerel medya sunucusu çalışıyor.")
print(url)
print("Kapatmak için bu pencerede Ctrl+C'ye basın veya pencereyi kapatın.")
webbrowser.open(url)
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
