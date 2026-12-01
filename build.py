"""Build dist/index.html: inject src/data.js, src/shell.js and src/stoa.js into src/app.html."""
from pathlib import Path
root = Path(__file__).parent
html = (root / "src/app.html").read_text()
data = "\n".join((root / f"src/{n}").read_text() for n in ("data.js", "shell.js", "stoa.js"))
assert "/*__DATA__*/" in html
(root / "dist").mkdir(exist_ok=True)
(root / "dist/index.html").write_text(html.replace("/*__DATA__*/", data))
print("built dist/index.html")
