#!/usr/bin/env python3
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re, sys

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = [ROOT / "index.html", *sorted((ROOT / "pages").glob("*.html"))]
VOID = {"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}

class Audit(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.stack = []
        self.ids = set()
        self.errors = []
        self.refs = []
        self.lang_ok = False
        self.title_seen = False
        self.viewport_seen = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.lang_ok = a.get("lang") == "ar" and a.get("dir") == "rtl"
        if tag == "title": self.title_seen = True
        if tag == "meta" and a.get("name", "").lower() == "viewport": self.viewport_seen = True
        if "id" in a:
            if a["id"] in self.ids: self.errors.append(f"duplicate id: {a['id']}")
            self.ids.add(a["id"])
        for key in ("href","src"):
            value = a.get(key)
            if value: self.refs.append(value)
        if tag not in VOID: self.stack.append(tag)
    def handle_endtag(self, tag):
        if tag in VOID: return
        if tag in self.stack:
            while self.stack:
                popped = self.stack.pop()
                if popped == tag: break
        else:
            self.errors.append(f"unexpected closing tag: {tag}")

errors = []
if len(HTML_FILES) != 16:
    errors.append(f"expected 16 HTML pages, found {len(HTML_FILES)}")
for file in HTML_FILES:
    if not file.exists():
        errors.append(f"missing page: {file.relative_to(ROOT)}")
        continue
    parser = Audit(file)
    try:
        parser.feed(file.read_text(encoding="utf-8"))
        parser.close()
    except Exception as exc:
        errors.append(f"{file.relative_to(ROOT)}: HTML parse error: {exc}")
        continue
    rel = file.relative_to(ROOT)
    if not parser.lang_ok: errors.append(f"{rel}: missing Arabic RTL html attributes")
    if not parser.title_seen: errors.append(f"{rel}: missing title")
    if not parser.viewport_seen: errors.append(f"{rel}: missing viewport meta")
    errors.extend(f"{rel}: {e}" for e in parser.errors)
    if rel.name == "index.html":
        expected_home = {
            "الرئيسية": "#home",
            "نبذة عنا": "/pages/about.html",
            "خدماتنا": "/pages/services.html",
            "فروعنا": "/pages/branches.html",
            "تواصل معنا": "/pages/contact.html",
        }
        source = file.read_text(encoding="utf-8")
        for nav_class in ("main-nav", "footer-links"):
            for nav in re.findall(r'<nav class="' + nav_class + r'"[^>]*>(.*?)</nav>', source, flags=re.S):
                for href, label_html in re.findall(r'<a\\b[^>]*href="([^"]+)"[^>]*>(.*?)</a>', nav, flags=re.S | re.I):
                    label = re.sub(r"<[^>]+>", "", label_html).strip()
                    if label in expected_home and href != expected_home[label]:
                        errors.append(f"{rel}: {nav_class} link {label!r} must target {expected_home[label]}, got {href}")
    if rel.parts and rel.parts[0] == "pages":
        expected = {
            "الرئيسية": "/index.html",
            "نبذة عنا": "/pages/about.html",
            "خدماتنا": "/pages/services.html",
            "فروعنا": "/pages/branches.html",
            "تواصل معنا": "/pages/contact.html",
        }
        source = file.read_text(encoding="utf-8")
        for nav in re.findall(r'<nav class="xd-nav"[^>]*>(.*?)</nav>', source, flags=re.S):
            for href, label_html in re.findall(r'<a\b[^>]*href="([^"]+)"[^>]*>(.*?)</a>', nav, flags=re.S | re.I):
                label = re.sub(r"<[^>]+>", "", label_html).strip()
                if label in expected and href != expected[label]:
                    errors.append(f"{rel}: navigation {label!r} must target {expected[label]}, got {href}")
    for ref in parser.refs:
        parsed = urlsplit(ref)
        if parsed.scheme or ref.startswith(("#","//")): continue
        path = unquote(parsed.path)
        if not path: continue
        target = ((ROOT / path.lstrip("/")) if path.startswith("/") else (file.parent / path)).resolve()
        try: target.relative_to(ROOT.resolve())
        except ValueError:
            errors.append(f"{rel}: reference escapes project: {ref}")
            continue
        if not target.exists(): errors.append(f"{rel}: missing local reference: {ref}")


# Validate assets referenced from stylesheets, including page-board artwork.
for css_file in sorted((ROOT / "css").glob("*.css")):
    if not css_file.exists():
        errors.append(f"missing stylesheet: {css_file.relative_to(ROOT)}")
        continue
    css = css_file.read_text(encoding="utf-8")
    for raw in re.findall(r"url\(\s*['\"]?([^'\"\)]+)", css, flags=re.I):
        raw = raw.strip()
        parsed = urlsplit(raw)
        if parsed.scheme or raw.startswith("//") or not parsed.path:
            continue
        target = (css_file.parent / unquote(parsed.path)).resolve()
        try:
            target.relative_to(ROOT.resolve())
        except ValueError:
            errors.append(f"{css_file.relative_to(ROOT)}: reference escapes project: {raw}")
            continue
        if not target.exists():
            errors.append(f"{css_file.relative_to(ROOT)}: missing local asset: {raw}")

if errors:
    print("\n".join("ERROR: " + e for e in errors))
    sys.exit(1)
print(f"Site audit passed: {len(HTML_FILES)} HTML pages and all local asset/page references resolved.")
