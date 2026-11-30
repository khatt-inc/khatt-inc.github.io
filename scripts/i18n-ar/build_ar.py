#!/usr/bin/env python3
"""Generate the Arabic (/ar/) mirror of the Khatt static site from the English pages.

Usage (from anywhere):  python3 scripts/i18n-ar/build_ar.py [home rasid wasel ed-ai legal]   (default: rasid)

Each page has a module (ar_<page>.py) with exact English -> Arabic replacement pairs; the build FAILS
and lists any pair that no longer matches, so English edits are never silently left untranslated.
Legal pages use positional text-node lists (legal_*.py) via nodes.py. Generated files live in /ar/.
Re-run after editing an English page, then review the diff of /ar/."""
import os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
BASE = "https://khatt-inc.github.io"
errors = []

def rep(s, en, ar, count=0, page=""):
    if en not in s:
        errors.append(f"[{page}] missing: {en[:90]!r}")
        return s
    return s.replace(en, ar) if count == 0 else s.replace(en, ar, count)

# ── shared chrome (header / footer) ─────────────────────────
COMMON = [
    ('<a class="skip" href="#main">Skip to content</a>', '<a class="skip" href="#main">انتقل إلى المحتوى</a>'),
    ('aria-label="Khatt home"', 'aria-label="خط، الصفحة الرئيسية"'),
    ('<span class="brand-word">Khatt <span class="ar" lang="ar" dir="rtl">خط</span></span>', '<span class="brand-word"><span class="ar" lang="ar">خط</span> <span class="brand-en" lang="en" dir="ltr">Khatt</span></span>'),
    ('aria-label="Main"', 'aria-label="القائمة الرئيسية"'),
    ('>Principles</a>', '>المبادئ</a>'),
    ('<a href="/#contact" class="m-only">Say hello</a>', '<a href="/ar/#contact" class="m-only">تواصل معنا</a>'),
    ('<a class="nav-cta" href="/#contact">Say hello</a>', '<a class="nav-cta" href="/ar/#contact">تواصل معنا</a>'),
    ('aria-label="Switch theme"', 'aria-label="تبديل المظهر"'),
    ('aria-label="Menu"', 'aria-label="القائمة"'),
    ('<h4>Solutions</h4>', '<h4>الحلول</h4>'),
    ('aria-label="Solutions"', 'aria-label="الحلول"'),
    ('<h4>Privacy &amp; safety</h4>', '<h4>الخصوصية والأمان</h4>'),
    ('aria-label="Privacy"', 'aria-label="الخصوصية"'),
    ('>Wasel privacy</a>', '>خصوصية وصل</a>'),
    ('>Wasel child safety</a>', '>سلامة الأطفال في وصل</a>'),
    ('>Rasid privacy</a>', '>خصوصية رصيد</a>'),
    ('>ED-AI privacy</a>', '>خصوصية ED-AI</a>'),
    ('<h4>Company</h4>', '<h4>الشركة</h4>'),
    ('aria-label="Company"', 'aria-label="الشركة"'),
    ('© <span id="year">2026</span> Khatt Inc. All rights reserved.', '© <span id="year">2026</span> شركة خط. جميع الحقوق محفوظة.'),
    ('No trackers. No third-party requests.', 'بلا أدوات تتبّع. بلا طلبات لجهات خارجية.'),
    ('>Wasel · وصل</a>', '>وصل · Wasel</a>'),
    ('>Rasid · رصيد</a>', '>رصيد · Rasid</a>'),
    ('>Khatt ED-AI</a>', '>خط للتعليم الذكي · ED-AI</a>'),
]
NAV_LINKS = [('<a href="/wasel/">Wasel</a>', '<a href="/ar/wasel/">وصل</a>'),
             ('<a href="/rasid/">Rasid</a>', '<a href="/ar/rasid/">رصيد</a>'),
             ('<a href="/rasid/" aria-current="page">Rasid</a>', '<a href="/ar/rasid/" aria-current="page">رصيد</a>'),
             ('<a href="/wasel/" aria-current="page">Wasel</a>', '<a href="/ar/wasel/" aria-current="page">وصل</a>'),
             ('<a href="/ed-ai/">ED-AI</a>', '<a href="/ar/ed-ai/">ED-AI</a>'),
             ('<a href="/ed-ai/" aria-current="page">ED-AI</a>', '<a href="/ar/ed-ai/" aria-current="page">ED-AI</a>')]

def chrome(s, page, en_path):
    ar_path = "/ar" + en_path
    s = re.sub(r'\n?\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*">', "", s)
    s = s.replace('<html lang="en">', '<html lang="ar" dir="rtl">')
    # language switch becomes "English"
    s = re.sub(r'<a class="lang-sw"[^>]*>[^<]*</a>',
               f'<a class="lang-sw en" href="{en_path}" hreflang="en" lang="en" dir="ltr" aria-label="English">English</a>', s, 1)
    for en, ar in COMMON:
        if en in s: s = s.replace(en, ar)
        else: errors.append(f"[{page}] chrome missing: {en[:60]!r}")
    for en, ar in NAV_LINKS:
        s = s.replace(en, ar)
    # internal links -> /ar/ versions (nav, footer, cross links); keep assets, downloads, mailto, external
    def fix(m):
        u = m.group(1)
        if u.startswith(("/assets/", "/downloads/", "/ar/", "//")): return m.group(0)
        if u.startswith("/"): return 'href="/ar' + u + '"'
        return m.group(0)
    s = re.sub(r'href="(/[^"]*)"', fix, s)
    # the language switch must keep pointing at the English page
    s = re.sub(r'(<a class="lang-sw en" href=")[^"]*(")', r'\g<1>' + en_path + r'\2', s, 1)
    # canonical + alternates
    s = re.sub(r'<link rel="canonical" href="[^"]*">',
               f'<link rel="canonical" href="{BASE}{ar_path}">\n  <link rel="alternate" hreflang="en" href="{BASE}{en_path}">\n  <link rel="alternate" hreflang="ar" href="{BASE}{ar_path}">\n  <link rel="alternate" hreflang="x-default" href="{BASE}{en_path}">', s, 1)
    s = re.sub(r'(<meta property="og:url" content=")[^"]*(")', r'\g<1>' + BASE + ar_path + r'\2', s, 1)
    if 'property="og:locale"' not in s:
        s = s.replace('<meta property="og:type" content="website">', '<meta property="og:type" content="website">\n  <meta property="og:locale" content="ar_EG">\n  <meta property="og:locale:alternate" content="en_US">', 1)
    s = re.sub(r'\?v=\d+', lambda m: m.group(0), s)
    return s

def write(path, s):
    out = os.path.join(ROOT, path.lstrip("/"), "index.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w").write(s)
    print("wrote", out, len(s))

def build(page, en_path, pairs, extra=None):
    src = open(os.path.join(ROOT, en_path.lstrip("/"), "index.html")).read()
    s = chrome(src, page, en_path)
    for en, ar in pairs:
        s = rep(s, en, ar, page=page)
    if extra: s = extra(s)
    write("/ar" + en_path, s)

if __name__ == "__main__":
    which = sys.argv[1:] or ["rasid"]
    if which == ["all"]: which = ["home", "rasid", "wasel", "ed-ai", "legal"]
    sys.path.insert(0, os.path.dirname(__file__))
    for w in which:
        mod = __import__("ar_" + w.replace("-", "_"))
        mod.run(build)
    # sitemap/alternates are handled separately
    if errors:
        print("\n".join(errors)); sys.exit(1)
    print("ok")
