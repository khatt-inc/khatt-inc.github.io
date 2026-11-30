#!/usr/bin/env python3
"""Text-node dump/apply for long documents (legal pages). dump: prints numbered text nodes of <main>.
apply: replaces them positionally from a JSON list (same length)."""
import json, re, sys, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))

def split_main(s):
    a = s.find("<main"); b = s.find("</main>") + 7
    return s[:a], s[a:b], s[b:]

TAG = re.compile(r"(<[^>]+>)")

def nodes(main):
    parts = TAG.split(main)
    out = []
    skip = 0
    for i, p in enumerate(parts):
        if p.startswith("<"):
            if re.match(r"<(script|style|svg)\b", p): skip += 1
            if re.match(r"</(script|style|svg)>", p): skip -= 1
            continue
        if skip: continue
        if p.strip():
            out.append(i)
    return parts, out

def dump(path):
    s = open(os.path.join(ROOT, path, "index.html")).read()
    pre, main, post = split_main(s)
    parts, idx = nodes(main)
    for n, i in enumerate(idx):
        print(n, json.dumps(parts[i].strip(), ensure_ascii=False))

def apply(path, ar_list):
    s = open(os.path.join(ROOT, path, "index.html")).read()
    pre, main, post = split_main(s)
    parts, idx = nodes(main)
    assert len(idx) == len(ar_list), (len(idx), len(ar_list))
    for n, i in enumerate(idx):
        lead = re.match(r"\s*", parts[i]).group(0)
        trail = re.search(r"\s*$", parts[i]).group(0)
        parts[i] = lead + ar_list[n] + trail
    return pre + "".join(parts) + post

if __name__ == "__main__":
    dump(sys.argv[1])
