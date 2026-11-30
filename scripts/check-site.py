#!/usr/bin/env python3
"""Static checks for the Khatt site (no dependencies). Run from anywhere:

    python3 scripts/check-site.py

Fails (exit 1) on: inline <style>/style=""/inline <script> (strict CSP), broken internal
links/assets, ?v= cache-busters that differ between pages, missing or asymmetric hreflang
between English and /ar/ pages, /ar/ pages without lang="ar" dir="rtl", Arabic pages that still
carry large English text blocks, and an APK whose SHA-256 differs from the one printed on the page.
"""
import glob, hashlib, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
os.chdir(ROOT)
BASE = "https://khatt-inc.github.io"
problems = []
def bad(f, msg): problems.append(f"{f}: {msg}")

pages = sorted(f for f in glob.glob("**/*.html", recursive=True) if not f.startswith(("node_modules/", ".git/")))
versions = {}

def exists(url):
    p = url.split("#")[0].split("?")[0].lstrip("/")
    if not p: return True
    return os.path.isfile(p) or os.path.isfile(os.path.join(p, "index.html")) or os.path.isfile(p + "/")

for f in pages:
    s = open(f, encoding="utf-8").read()
    body = re.sub(r"<script[^>]*type=\"application/ld\+json\"[^>]*>.*?</script>", "", s, flags=re.S)
    if re.search(r"<style[\s>]", body): bad(f, "inline <style>")
    if re.search(r"<[a-z][^>]*\sstyle=\"", body, re.I): bad(f, 'inline style="" attribute')
    for m in re.finditer(r"<script(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>", body): bad(f, "inline <script>")
    for m in re.finditer(r"""(?:href|src)="(/[^"]*)\"""", s):
        u = m.group(1)
        if u.startswith("//"): continue
        if not exists(u): bad(f, f"broken link {u}")
    for m in re.finditer(r'(?:href|src)="(/assets/[^"?]+)\?v=([^"]+)"', s):
        versions.setdefault(m.group(1), {}).setdefault(m.group(2), []).append(f)
    is_ar = f.startswith("ar/")
    if is_ar and not re.search(r'<html[^>]*lang="ar"[^>]*dir="rtl"|<html[^>]*dir="rtl"[^>]*lang="ar"', s):
        bad(f, 'missing <html lang="ar" dir="rtl">')
    if f != "404.html":
        path = "/" + (os.path.dirname(f) + "/" if os.path.dirname(f) else "")
        en = path[3:] if is_ar else path
        want = {"en": BASE + en, "ar": BASE + "/ar" + en, "x-default": BASE + en}
        for lang, href in want.items():
            if f'hreflang="{lang}" href="{href}"' not in s: bad(f, f"hreflang {lang} -> {href} missing")
        if is_ar:
            if f'rel="canonical" href="{BASE}/ar{en}"' not in s: bad(f, "canonical should point to the /ar/ page")
            b = re.sub(r"<(script|style|svg)\b.*?</\1>", "", s[s.find("<body"):], flags=re.S)
            texts = [t.strip() for t in re.findall(r">([^<>]+)<", b)]
            eng = [t for t in texts if len([w for w in t.split() if re.fullmatch(r"[A-Za-z]{3,}[,.]?", w)]) >= 4 and not re.search(r"[\u0600-\u06FF]", t)]
            if eng: bad(f, f"untranslated English text: {eng[:2]}")

for asset, vs in versions.items():
    if len(vs) > 1:
        bad(asset, "different ?v= across pages: " + ", ".join(f"{v} ({len(fs)}x)" for v, fs in vs.items()))

apk = "downloads/rasid-release.apk"
if os.path.isfile(apk):
    h = hashlib.sha256(open(apk, "rb").read()).hexdigest()
    for f in ("rasid/index.html", "ar/rasid/index.html"):
        if h not in open(f, encoding="utf-8").read(): bad(f, f"page does not show the APK's SHA-256 {h}")
else:
    bad(apk, "missing (Download button would 404)")

for u in re.findall(r"<loc>([^<]+)</loc>", open("sitemap.xml").read()):
    if not exists(u.replace(BASE, "")): bad("sitemap.xml", f"{u} does not exist")

print(f"checked {len(pages)} pages")
if problems:
    print("\n".join(problems)); sys.exit(1)
print("ok")
