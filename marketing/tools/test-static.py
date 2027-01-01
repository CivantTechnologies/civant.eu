"""Rehearse the packaged route table and headers on loopback only."""
import hashlib
import http.client
import json
import mimetypes
import os
import re
import subprocess
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
TOOLS = ROOT / "tools"
PORT = int(os.environ.get("MARKETING_PORT", "3650"))
HOST = "127.0.0.1"
TYPES = {".webmanifest": "application/manifest+json", ".woff2": "font/woff2",
         ".js": "application/javascript", ".webp": "image/webp", ".avif": "image/avif"}


def require(ok, message):
    if not ok:
        raise RuntimeError(message)


def verify():
    manifest = (ROOT / ".output.sha256").read_text().splitlines()
    expected = {line[66:]: line[:64] for line in manifest}
    output = ROOT / ".vercel/output"
    require(not output.is_symlink() and not output.parent.is_symlink(), "linked build output")
    payload = {}
    for entry in output.rglob("*"):
        require(not entry.is_symlink(), "unexpected link")
        if entry.is_file():
            payload[entry.relative_to(ROOT).as_posix()] = entry.read_bytes()
    actual = {k: hashlib.sha256(data).hexdigest() for k, data in payload.items()}
    require(len(manifest) == len(expected) and expected == actual, "payload differs from manifest")
    config = json.loads(payload.pop(".vercel/output/config.json"))
    require(config.get("version") == 3 and set(config) == {"version", "routes"}, "invalid config")
    prefix = ".vercel/output/static/"
    require(all(p.startswith(prefix) for p in payload), "expected static files only")
    return {"/" + p[len(prefix):]: data for p, data in payload.items()}, config["routes"]


FILES, ROUTES = verify()
RULES = [(re.compile(r["src"]) if "src" in r else None, r) for r in ROUTES]


class StaticHandler(BaseHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def send(self, code, headers, file=None):
        data = FILES[file] if file else b""
        self.send_response_only(code)
        for key, value in headers.items():
            self.send_header(key, value)
        if file:
            kind = TYPES.get(Path(file).suffix) or mimetypes.guess_type(file)[0]
            self.send_header("Content-Type", kind or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        if self.command != "HEAD":
            try:
                self.wfile.write(data)
            except (ConnectionResetError, BrokenPipeError):
                pass

    def do_GET(self):
        if self.headers.get_all("Host") != [f"{HOST}:{PORT}"] or self.headers.get("Sec-Fetch-Site") == "cross-site":
            return self.send(403, {})
        path = unquote(urlsplit(self.path).path)
        headers = {}
        for pattern, rule in RULES:
            if rule.get("handle") == "filesystem":
                if path in FILES:
                    return self.send(200, headers, path)
                continue
            if pattern is None or not pattern.fullmatch(path):
                continue
            if "methods" in rule and self.command not in rule["methods"]:
                continue
            headers.update(rule.get("headers", {}))
            if not rule.get("continue"):
                return self.send(rule.get("status", 200), headers, rule.get("dest"))
        return self.send(404, headers)

    do_HEAD = do_POST = do_OPTIONS = do_PUT = do_DELETE = do_PATCH = do_TRACE = do_CONNECT = do_GET


def check(path, status, method="GET"):
    connection = http.client.HTTPConnection(HOST, PORT, timeout=5)
    try:
        connection.request(method, path)
        response = connection.getresponse()
        body = response.read()
        require(response.status == status, f"{method} {path} unexpected status {response.status}")
        require(response.getheader("X-Content-Type-Options") == "nosniff", "missing nosniff")
        require(not response.getheader("Set-Cookie"), "unexpected server cookie")
        if status == 200:
            require(b'<meta charset="utf-8"/>' in body[:1024].lower(), "missing early UTF-8")
            policy = body.partition(b"<script")[0]
            require(b"Content-Security-Policy" in policy and b"sha256-" in policy
                    and b"unsafe-inline" not in policy, "missing inline policy before scripts")
        if status == 404:
            require(not body and response.getheader("Cache-Control") == "private, no-store", "exposed route")
    finally:
        connection.close()


if __name__ == "__main__":
    require(PORT in (3650, 3651), "unexpected test port")
    with ThreadingHTTPServer((HOST, PORT), StaticHandler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            pages = json.loads((TOOLS / "routes.json").read_text())
            require(len(pages) == 109, "route count")
            for route in pages:
                check(route, 200)
                if route != "/":
                    check(route + "/", 200)
            for route in ("/api/billing/checkout", "/api/contact", "/api/booking", "/api/reports",
                          "/checkout", "/purchase", "/signup", "/register", "/activate", "/admin",
                          "/staff", "/private", "/local-offers", "/january-head-start/my-offer"):
                for method in ("GET", "HEAD"):
                    check(route, 404, method)
                for method in ("POST", "PUT", "DELETE", "PATCH", "OPTIONS"):
                    check(route, 405, method)
            print("Passed 109 public paths and 14 disabled routes across seven methods.", flush=True)
            subprocess.run(["node", "tools/browser-static.mjs"], cwd=ROOT, check=True)
            subprocess.run(["../node_modules/.bin/lhci", "autorun", "--config=tools/lighthouserc.cjs"],
                           cwd=ROOT, check=True)
        finally:
            server.shutdown()
