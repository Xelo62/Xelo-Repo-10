#!/usr/bin/env python3
"""Inline every local asset into one self-contained page.

index.html is the real, deployable site (separate CSS/JS/images). The Artifact
host serves a single file behind a CSP that blocks every host except Google
Fonts, so this produces dist/index.html: the same page with CSS, JS and images
folded in as data URIs, and the document wrapper stripped (the host supplies
its own <!doctype>/<head>/<body>).
"""
import base64, mimetypes, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"

def data_uri(rel: str) -> str:
    path = ROOT / rel
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode("ascii")

def inline_assets(text: str) -> str:
    text = re.sub(r"assets/img/([A-Za-z0-9._-]+)",
                  lambda m: data_uri("assets/img/" + m.group(1)), text)
    # fonts.css addresses its files as ../fonts/NAME.woff2
    return re.sub(r"\.\./fonts/([A-Za-z0-9._-]+\.woff2)",
                  lambda m: data_uri("assets/fonts/" + m.group(1)), text)

html = (ROOT / "index.html").read_text(encoding="utf-8")
fonts = inline_assets((ROOT / "assets/fonts/fonts.css").read_text(encoding="utf-8"))
css   = fonts + "\n" + inline_assets((ROOT / "assets/css/style.css").read_text(encoding="utf-8"))
js   = (ROOT / "assets/js/main.js").read_text(encoding="utf-8")

title = re.search(r"<title>.*?</title>", html, re.S).group(0)

body = re.search(r"<body>(.*)</body>", html, re.S).group(1)
body = body.replace('<script src="assets/js/main.js" defer></script>', "")
body = inline_assets(body)

out = "\n".join([title, f"<style>\n{css}\n</style>", body.strip(), f"<script>\n{js}\n</script>", ""])

DIST.mkdir(exist_ok=True)
(DIST / "index.html").write_text(out, encoding="utf-8")

size = len(out.encode("utf-8"))
print(f"dist/index.html  {size:,} bytes  ({size / 1048576:.2f} MB of the 16 MB budget)")
if "assets/" in out or "../fonts/" in out:
    print("WARNING: unresolved local asset reference remains", file=sys.stderr)
    sys.exit(1)
