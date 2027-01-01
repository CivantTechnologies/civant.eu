#!/usr/bin/env python3
"""Verify the marketing export and write only a Vercel v3 static output and its digest list.

Run from any directory after building marketing/out. Requires Python 3.9+.
No network, environment inputs or credentials. Start with a clean output directory.
"""
import base64
import hashlib
import html
import json
import re
import tempfile
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

TOOLS = Path(__file__).resolve().parent
ROOT = TOOLS.parent
TARGET = ROOT / ".vercel" / "output"
MANIFEST = ROOT / ".output.sha256"
ORIGIN = "https://civant.eu"
NOINDEX = {"/legal/january-head-start-2027", "/billing", "/validation", "/resources/request-report"}
PANELS = {"alerts", "buyers", "competitors", "finder", "forecast", "reports"}
BID_GUIDE = "resources/what-does-a-public-sector-bid-really-cost/"
REDIRECTS = {
    "/about": "/company/", "/home": "/", "/solution": "/solutions/",
    "/proof": "/methodology/", "/challenge": "/methodology/",
    "/markets/netherlands": "/markets/", "/markets/czechia": "/markets/",
    "/resources/the-incumbent-advantage": "/resources/the-incumbent-advantage-in-public-sector-procurement/",
}
PRIVATE = (
    "^/(?:api|local-[^/]+|checkout|signup|sign-up|register|activate|purchase|admin|staff|"
    "private|demo|january-head-start/my-offer|_next/image)(?:/.*)?$"
)
HEADERS = {
    "Cache-Control": "public, max-age=0, must-revalidate",
    "Strict-Transport-Security": "max-age=31536000",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
    "X-DNS-Prefetch-Control": "off",
    "Content-Security-Policy": (
        "default-src 'none'; script-src 'self' 'unsafe-inline'; script-src-attr 'none'; "
        "connect-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; "
        "object-src 'none'; form-action 'none'; base-uri 'none'; frame-src 'none'; "
        "frame-ancestors 'none'; worker-src 'none'; manifest-src 'self'"
    ),
}

# A change to the reviewed public directory requires explicit reinspection.
PUBLIC_DIGEST = "17a19a0bffad559145a799ea0f7354133bd4042e07bfad1a3602f3e969959b28"
PRESS_CONTACT_DIGEST = "83d3f8f83adceb14c8bdc491b686d9945c82e5edd0be60404576489cc580b876"
ANAC_DIGEST = "4f9f3f7335241b10403d28d34e031a889d92728469b645af4ffb6785d54c8633"
EMAIL = re.compile(rb"[A-Za-z0-9_.%+-]+@[A-Za-z0-9_.-]+[.][A-Za-z]{2,}")
BAD = {
    "credentials": rb"(?:[srp]k_(?:test|live)_|\bre_[a-zA-Z0-9_]{28,}|whsec_|gh[pousr]_|AKIA[A-Z0-9]{16}|eyJ[A-Za-z0-9_-]{18,}\.eyJ|BEGIN (?:RSA |EC )?PRIVATE KEY|rediss?://|x-vercel-protection-bypass|[?&](?:access_token|auth_token|token|key|signature|secret)=.{9,})",
    "private path": rb"/(?:Users|private/var/folders|home/runner)/|\.vercel\.app|sourceMappingURL=",
    "non-public route": rb"/api/[a-zA-Z0-9]|/local-(?:review|testing|offers)|/january-head-start/my-offer|/(?:reports|downloads)/[^ ]+\.pdf",
    "restricted data": rb"\b\d{5,7}-202[0-9]\b|\b20[12][0-9]/S \d{3}-\d{6}\b|[A-Fa-f0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}|/concept/records/[a-z-]+\.png",
    "provider": rb"js\.stripe\.com|checkout\.stripe\.com|api\.stripe\.com|api\.resend\.com|upstash\.io|google-analytics\.com|googletagmanager\.com|vercel\.live|calendar\.google\.com|/_(?:vercel|next/image)/",
}


def require(ok, reason):
    if not ok:
        raise SystemExit("Static release blocked: " + reason)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def manifest(files):
    # Sort path components, matching the original Path order on every OS.
    return "".join(digest(files[k]) + "  " + k + "\n"
                   for k in sorted(files, key=lambda x: x.split("/"))).encode()


def read_tree(root):
    require(root.is_dir() and not root.is_symlink(), "invalid input folder")
    files = {}
    for entry in root.rglob("*"):
        path = entry.relative_to(root)
        require(not entry.is_symlink() and all(
            re.fullmatch(r"[a-zA-Z0-9_\[\].-]+", part) and not part.startswith(".")
            for part in path.parts), "unapproved input path")
        if not entry.is_dir():
            require(entry.is_file(), "non-file in input")
            files[path.as_posix()] = entry.read_bytes()
    return files


def page_map():
    routes = json.loads((TOOLS / "routes.json").read_bytes())
    require(len(routes) == len(set(routes)) == 109 and "/" in routes, "route inventory")
    for route in routes:
        require(re.fullmatch(r"/(?:[a-z0-9-]+(?:/[a-z0-9-]+)*)?", route)
                and not re.fullmatch(PRIVATE, route), "invalid or private page")
    return {route: route.strip("/") + ("/" if route != "/" else "") + "index.html"
            for route in routes}


def config(pages):
    rules = [
        {"src": "^/.*$", "headers": HEADERS, "continue": True},
        {"src": "^/.*$", "methods": ["PUT", "POST", "DELETE", "PATCH", "OPTIONS", "TRACE", "CONNECT"],
         "status": 405},
        {"src": PRIVATE, "status": 404,
         "headers": {"Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow"}},
    ]
    for src, dest in REDIRECTS.items():
        require((dest.rstrip("/") or "/") in pages and src not in pages, "redirect destination")
        rules.append({"src": "^" + src + "/?$", "status": 307 if src.startswith("/markets/") else 308,
                      "headers": {"Location": dest}})
    for route, path in pages.items():
        rules.append({"src": "^" + route + ("/?" if route != "/" else "") + "$", "dest": "/" + path})
    rules.extend([{"handle": "filesystem"}, {"src": "^/.*$", "status": 404, "dest": "/404.html"}])
    return (json.dumps({"version": 3, "routes": rules}, separators=(",", ":")) + "\n").encode()


def validate_inventory(files, pages):
    assets = read_tree(ROOT / "public")
    require(digest(manifest(assets)) == PUBLIC_DIGEST, "public assets differ from review")
    require(all(files.get(k) == v for k, v in assets.items()), "public asset missing or changed")
    expected = set(assets) | set(pages.values()) | {k[:-4] + "txt" for k in pages.values()}
    expected.update({"404.html", "404/index.html", "sitemap.xml", "robots.txt", "manifest.webmanifest"})
    require(expected <= files.keys(), "incomplete export")
    require(files["404.html"] == files["404/index.html"], "404 mismatch")
    for k in files.keys() - expected:
        require(k.startswith("_next/static/") and k.endswith((".js", ".css", ".woff2")), "unexpected file")
    require(files["robots.txt"].splitlines() == [
        b"User-Agent: *", b"Allow: /", b"", b"Sitemap: https://civant.eu/sitemap.xml"
    ], "robots policy")
    xml = ET.fromstring(files["sitemap.xml"])
    locs = [n.text for n in xml.iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
    require(len(locs) == len(set(locs)) == 105 and
            {ORIGIN + p for p in pages if p not in NOINDEX} == set(locs), "sitemap mismatch")


def normalise(value):
    return re.sub("[^0-9a-z]", "", html.unescape(value).lower())


def office_lines(files):
    # Check containment of the build input without storing or logging the address.
    blocks = re.findall(r"<address>(.*?)</address>", files["company-details/index.html"].decode(), re.S)
    require(len(blocks) == 1, "registered office markup")
    lines = [normalise(v) for v in re.findall(r"<span>([^<>]+)</span>", blocks[0])]
    require(1 < len(lines) < 10 and all(lines) and sum(map(len, lines)) > 10, "office lines")
    return lines


def scan(k, data, office):
    suffix = Path(k).suffix
    if suffix in (".html", ".js", ".txt", ".xml", ".css", ".webmanifest", ".svg"):
        text = normalise(re.sub("<[^>]+>", "", data.decode()))
        require(all(line in text for line in office) == (k in {
            "company-details/index.html", "company-details/index.txt"
        }), "office isolation")
        if k.startswith(BID_GUIDE):
            for host, code in [(b"single-market-economy.ec.europa.eu", b"a7bd4700-7601-4c63-b5ab-21f6a532e6b8"),
                               (b"op.europa.eu", b"d8e2e8e0-daf4-11f0-8da2-01aa75ed71a1")]:
                citation = rb'https://' + re.escape(host) + rb'/[^"]{0,180}?' + code
                require(re.search(citation, data), "missing bid study")
                data = re.sub(citation, lambda m: m[0][:-len(code)] + b"EU_STUDY", data)
        # Exempt the exact published citations only in the scan copy.
        data = data.replace(b"https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages/111392-2026",
                            b"PUBLIC_NOTICE").replace(b"111392-2026", b"PUBLIC_NOTICE_ID")
        data = re.sub(rb'https://www[.]anticorruzione[.]it/documents/[^"\\\s<>]+',
                      lambda m: b"ANAC_REFERENCE" if digest(m[0]) == ANAC_DIGEST else m[0], data)
        if suffix == ".js":
            data = data.replace(b'path:"/_next/image/",loader:"default"', b"NEXT_DEFAULT_IMAGE_PATH_UNUSED")
    for email in EMAIL.findall(data):
        require(email in (b"hello@civant.eu", b"dorian@civant.eu") or
                (k.startswith("press/") and digest(email) == PRESS_CONTACT_DIGEST), "unapproved email")
    for rule, pattern in BAD.items():
        require(not re.search(pattern, data), rule)
    if suffix == ".svg":
        require(not re.search(rb"""<(?:script|foreignObject|image|use|iframe)\b|\son\w+\s*=|(?:href|src)\s*=\s*["'](?!#)""", data, re.I),
                "active SVG content")
    if suffix == ".css":
        require(not re.search(rb"""@import|url\(["']?(?:https?:|//)""", data, re.I), "remote CSS")


class Document(HTMLParser):
    def __init__(self, source, error_page):
        self.error_page = error_page
        super().__init__()
        self.ids = set()
        self.refs = []
        self.meta = {}
        self.canonicals = []
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, fields):
        attrs = dict(fields)
        require(tag not in {"iframe", "object", "form", "embed", "base"} and
                not any(name.startswith("on") for name in attrs), "unexpected active HTML")
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "img":
            require("alt" in attrs, "image lacks alt")
        if tag == "script" and "src" in attrs:
            require(attrs["src"].startswith("/_next/static/"), "non-local script")
        if tag == "link":
            require(attrs.get("rel") not in {"preconnect", "dns-prefetch"}, "speculative connection")
            if attrs.get("rel") == "canonical":
                self.canonicals.append(attrs["href"])
        if tag == "meta":
            key = attrs.get("name") or attrs.get("property")
            if key in {"robots", "og:url", "description", "og:image", "twitter:image"}:
                # Next adds noindex to the 404 alongside inherited layout defaults.
                if key == "robots" and self.error_page and self.meta.get(key) == "noindex":
                    return
                require(key not in self.meta and attrs.get("content"), "duplicate or empty metadata")
                self.meta[key] = attrs["content"]
        for key in ["src", "href", "action", "poster"]:
            if attrs.get(key):
                self.refs.append(attrs[key])
        for url in attrs.get("srcset", "").split(","):
            if url.strip():
                self.refs.append(url.strip().split()[0])


def protect(source):
    # This stricter, per-document policy precedes every script. The global
    # response policy also prohibits inline handlers and external services.
    require(source.count("<head>") == 1 and "<script" not in source.split("<head>")[0],
            "document head")
    hashes = set()
    for attrs, body in re.findall(r"<script([^>]*)>(.*?)</script>", source, re.S):
        if body:
            token = base64.b64encode(hashlib.sha256(body.encode()).digest()).decode()
            hashes.add("'sha256-" + token + "'")
            if "ld+json" in attrs:
                json.loads(body)
                require(not re.search(r'"@type"\s*:\s*"Offer"', body), "purchase schema")
    require(hashes, "missing bootstrap scripts")
    meta = ('<meta http-equiv="Content-Security-Policy" content="script-src \'self\' '
            + " ".join(sorted(hashes)) + '; script-src-attr \'none\'"/>')
    # The HTML encoding declaration must fit in the first 1024 bytes. Keep
    # every script after the policy, even when the page has many hashes.
    prefix = '<head><meta charSet="utf-8"/>'
    require(source.count(prefix) == 1 and
            len(source.split(prefix, 1)[0].encode()) + len(prefix) <= 1024, "early UTF-8 declaration")
    return source.replace(prefix, prefix + meta, 1).encode()


def check_pages(files, pages, docs):
    titles, descriptions, covers, anchors = set(), set(), set(), set()
    for route, key in pages.items():
        doc, source = docs[key], files[key].decode()
        require(not re.search(
            r"(?i)\b(?:Local preview|simulation only|Fictional data|Buy now|Start a free trial|Book a walkthrough)\b"
            r"|/checkout|stripe\.com|googletagmanager|\b(?-i:(?:G|AW)-[A-Z0-9]{9,})\b", source),
            "unavailable action or tracking")
        require(("noindex" in doc.meta["robots"]) == (route in NOINDEX), "indexing policy")
        require(len(doc.canonicals) == 1 and
                doc.canonicals[0].rstrip("/") == doc.meta["og:url"].rstrip("/") == ORIGIN + route.rstrip("/"),
                "canonical URL")
        title = re.findall("<title>(.*?)</title>", source)
        require(len(title) == 1 and title[0].strip(), "page title")
        titles.add(title[0])
        descriptions.add(doc.meta["description"])
        for name in ("og:image", "twitter:image"):
            ref = doc.meta[name]
            require(ref.startswith(ORIGIN + "/") and ref[len(ORIGIN) + 1:] in files, "social image")
            if route.startswith("/resources"):
                covers.add(ref)
        if route in ("/", "/press", "/january-head-start"):
            for mark in ("logos/av-news.png", "logos/av-magazine.png", "logos/pan-european-it-reseller.png",
                         "images/press/seedcorn-regional-finalist-2026-stamp.png"):
                require("/" + mark in source and mark in files, "press mark")
        if route in ("/", "/pricing"):
            require("€10,000" in source and BID_GUIDE.rstrip("/") in source, "calculator or research link")
        if route == "/billing":
            require('href="https://app.civant.eu/"' in source, "existing customer access")
        if route == "/contact":
            require("mailto:dorian@civant.eu" in source, "executive contact")
        if route == "/legal/january-head-start-2027":
            require("2026-12-15" in source and "2026-12-29" not in source, "public terms edition")
        for ref in doc.refs:
            link = urlsplit(urljoin(ORIGIN + route.rstrip("/") + "/", ref))
            if link.scheme == "mailto" or (link.scheme == "https" and link.hostname != "civant.eu"):
                continue
            require(link.scheme == "https" and link.netloc == "civant.eu", "invalid link scheme")
            path = unquote(link.path)
            dest = path.rstrip("/") or "/"
            require(dest in pages or dest in REDIRECTS or path.lstrip("/") in files, "missing internal link")
            if link.fragment and dest in pages and link.fragment not in docs[pages[dest]].ids:
                anchors.add((dest, link.fragment))
    require(len(titles) == len(descriptions) == len(pages), "duplicate title or description")
    require(len(covers) == 74, "resource covers")
    require(anchors == {("/platform", key) for key in PANELS}, "unresolved page fragments")


def write_output(payload):
    # Never overwrite an earlier package or an existing Vercel project link.
    host = TARGET.parent
    require(not host.is_symlink() and (not host.exists() or (host.is_dir() and not any(host.iterdir()))),
            "requires a clean, unlinked .vercel directory")
    require(not MANIFEST.is_symlink() and not MANIFEST.exists(), "prior output manifest exists")
    host.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=ROOT) as folder:
        scratch = Path(folder)
        for path, data in payload.items():
            dest = scratch / path
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
        require(read_tree(scratch) == payload, "failed output readback")
        scratch.rename(TARGET)
    hashes = manifest({".vercel/output/" + k: v for k, v in payload.items()})
    with MANIFEST.open("xb") as f:
        f.write(hashes)
    return digest(hashes)


def main():
    pages = page_map()
    files = read_tree(ROOT / "out")
    validate_inventory(files, pages)
    office = office_lines(files)
    docs = {}
    payload = {"config.json": config(pages)}
    for path, data in sorted(files.items()):
        scan(path, data, office)
        if path.endswith(".html"):
            source = data.decode()
            docs[path] = Document(source, path in ("404.html", "404/index.html"))
            require("robots" in docs[path].meta, "missing robots metadata")
            data = protect(source)
        payload["static/" + path] = data
    check_pages(files, pages, docs)
    checksum = write_output(payload)
    print(json.dumps({"files": len(payload), "pages": len(pages), "redirects": len(REDIRECTS),
                      "manifest": checksum}, sort_keys=True))


if __name__ == "__main__":
    main()
