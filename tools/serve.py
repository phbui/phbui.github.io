"""Shows the built page on the network, for a test on a phone. It answers several requests at once, sends the small copies the build made, and lets the browser keep every file with a number in its name.
Run: python3 <mockup>/tools/serve.py --bind <address> --port 8766 [<folder>]     The folder is <mockup>-dist beside the source when none is named. Run tools/build.py first."""
import argparse, functools, http.server, os, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
FOREVER = re.compile(r"/data-[0-9a-f]{10}/|-[0-9a-f]{10}\.\w+$|/js/[A-Z0-9]{8}\.js$")
TYPES = {".js": "text/javascript", ".json": "application/json", ".html": "text/html; charset=utf-8", ".webp": "image/webp", ".woff2": "font/woff2", ".bin": "application/octet-stream", ".txt": "text/plain; charset=utf-8"}


class Handler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"  # one connection carries many files
    timeout = 30  # and is closed when nothing comes
    disable_nagle_algorithm = True

    def do_GET(self): self.answer(True)
    def do_HEAD(self): self.answer(False)

    def answer(self, body):
        file = pathlib.Path(self.translate_path(self.path))
        if file.is_dir(): file /= "index.html"
        kind = TYPES.get(file.suffix)
        if not kind or not file.is_file(): return self.send_error(404)
        small = file.with_name(file.name + ".gz"); zipped = "gzip" in self.headers.get("Accept-Encoding", "") and small.is_file(); sent = small if zipped else file
        about = sent.stat(); tag = f'"{about.st_mtime_ns:x}-{about.st_size:x}"'; same = self.headers.get("If-None-Match") == tag
        self.send_response(304 if same else 200)
        self.send_header("Cache-Control", "public, max-age=31536000, immutable" if FOREVER.search("/" + self.path.split("?")[0]) else "no-cache")
        self.send_header("ETag", tag); self.send_header("Vary", "Accept-Encoding")
        if not same:
            self.send_header("Content-Type", kind); self.send_header("Content-Length", str(about.st_size))
            if zipped: self.send_header("Content-Encoding", "gzip")
        self.end_headers()
        if body and not same: self.wfile.write(sent.read_bytes())

    def log_message(self, *_): pass


if __name__ == "__main__":
    a = argparse.ArgumentParser(description=__doc__); a.add_argument("folder", nargs="?", default=str(ROOT.with_name(ROOT.name + "-dist"))); a.add_argument("--bind", default="127.0.0.1"); a.add_argument("--port", type=int, default=8766); o = a.parse_args()
    if not os.path.isfile(os.path.join(o.folder, "index.html")): a.error(f"{o.folder} has no page. Run tools/build.py first")
    with http.server.ThreadingHTTPServer((o.bind, o.port), functools.partial(Handler, directory=o.folder)) as server:
        print(f"http://{o.bind}:{o.port}/", flush=True)
        try: server.serve_forever()
        except KeyboardInterrupt: pass
