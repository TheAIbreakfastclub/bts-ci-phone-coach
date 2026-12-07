"""Check the tracked public files and absence of prompt transfer."""
import subprocess
from pathlib import Path

ALLOWED = {
    ".gitignore", ".nojekyll", "README.md", "README.fr.md",
    "CHANGELOG.md", "SECURITY.md", "CITATION.cff",
    "docs/PEDAGOGY.md", "docs/ARCHITECTURE.md",
    "docs/TEACHER_GUIDE.md", "docs/STUDENT_GUIDE.md",
    "docs/PRIVACY.md", "docs/VALIDATION.md",
    "assets/banner.svg", "assets/logo.svg", "index.html", "styles.css",
    "engine.mjs", "app.mjs", "local-practice.html",
    "tests/engine.test.mjs", "tests/check_public.py",
    ".github/workflows/validate.yml",
}
tracked = set(subprocess.check_output(["git", "ls-files"], text=True).splitlines())
assert tracked == ALLOWED, f"Unexpected or missing paths: {tracked ^ ALLOWED}"
for path in ("index.html", "local-practice.html"):
    html = Path(path).read_text(encoding="utf-8")
    assert 'src="app.mjs?v=local-20261207"' in html
    assert "connect-src 'none'" in html
    assert 'data-scenario="1"' in html and 'data-scenario="2"' in html
for path in ("index.html", "local-practice.html", "app.mjs", "engine.mjs"):
    content = Path(path).read_text(encoding="utf-8").lower()
    for forbidden in ("practice-prompt.txt", "chatgpt.com", "launch.mjs", "navigator.clipboard", "window.open(", "searchparams.set("):
        assert forbidden not in content, f"{forbidden} in {path}"
print("Public allowlist and no-prompt-transfer checks passed.")
