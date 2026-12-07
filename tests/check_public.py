"""Check the tracked public files against an explicit allowlist."""
import subprocess
from pathlib import Path

ALLOWED = {
    ".gitignore", ".nojekyll", "README.md", "README.fr.md",
    "CHANGELOG.md", "SECURITY.md", "CITATION.cff",
    "docs/PEDAGOGY.md", "docs/ARCHITECTURE.md",
    "docs/TEACHER_GUIDE.md", "docs/STUDENT_GUIDE.md",
    "docs/PRIVACY.md", "docs/VALIDATION.md",
    "assets/banner.svg", "assets/logo.svg", "index.html", "styles.css", "engine.mjs", "app.mjs", "tests/engine.test.mjs",
    "tests/check_public.py", ".github/workflows/validate.yml",
}
tracked = set(subprocess.check_output(["git", "ls-files"], text=True).splitlines())
assert not tracked - ALLOWED, f"Unexpected public files: {tracked - ALLOWED}"
assert ALLOWED <= tracked, f"Missing files: {ALLOWED - tracked}"
html = Path("index.html").read_text(encoding="utf-8")
assert "rules-based practice" in html
assert 'name="robots"' in html
assert 'src="app.mjs"' in html
assert "connect-src 'none'" in html
assert "SKILL.md" not in html
print("Public file allowlist and basic HTML checks passed.")
