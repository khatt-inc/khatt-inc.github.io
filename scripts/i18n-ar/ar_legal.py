import importlib, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import build_ar as B
import nodes as N

PAGES = [("wasel/privacy", "legal_wasel_privacy"), ("wasel/child-safety", "legal_wasel_child_safety"),
         ("rasid/privacy", "legal_rasid_privacy"), ("ed-ai/privacy", "legal_ed_ai_privacy")]

def run(build):
    for path, modname in PAGES:
        m = importlib.import_module(modname)
        s = N.apply(path, m.AR)
        en_path = "/" + path + "/"
        s = B.chrome(s, path, en_path)
        for key in ("title", "desc"):
            en, ar = m.META[key]
            if key == "title":
                s = B.rep(s, f"<title>{en}</title>", f"<title>{ar}</title>", page=path)
            else:
                s = B.rep(s, f'content="{en}"', f'content="{ar}"', page=path)
        B.write("/ar" + en_path, s)
