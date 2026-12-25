"""Download the page's Google Fonts once into mac/fonts/ so the Mac app looks the same offline.

Reads the stylesheet URL from template.html, saves each .woff2 file next to a rewritten fonts.css.
Only needed again if the fonts in template.html change (delete mac/fonts/ and rebuild).
"""
import html, re, subprocess
from pathlib import Path

HERE = Path(__file__).parent
OUT = HERE / "fonts"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15"

template = (HERE.parent / "template.html").read_text()
url = html.unescape(re.search(r'href="(https://fonts\.googleapis\.com/css2[^"]+)"', template).group(1))


def fetch(u):
    return subprocess.run(["curl", "-fsSL", "-A", UA, u], check=True, capture_output=True).stdout


OUT.mkdir(exist_ok=True)
css = fetch(url).decode()


def localise(m):
    name = m.group(1).rsplit("/", 1)[-1]
    (OUT / name).write_bytes(fetch(m.group(1)))
    return f"url({name})"


css = re.sub(r"url\((https://[^)]+)\)", localise, css)
(OUT / "fonts.css").write_text(css)
print(f"fonts: {len(list(OUT.glob('*.woff2')))} files, {sum(p.stat().st_size for p in OUT.glob('*.woff2')) // 1024} KB")
