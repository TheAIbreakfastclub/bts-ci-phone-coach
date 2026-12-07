"""Check the tracked public files and launcher invariants."""
import subprocess
from pathlib import Path

ALLOWED = {
    ".gitignore", ".nojekyll", "README.md", "README.fr.md",
    "CHANGELOG.md", "SECURITY.md", "CITATION.cff",
    "docs/PEDAGOGY.md", "docs/ARCHITECTURE.md", "docs/TEACHER_GUIDE.md",
    "docs/STUDENT_GUIDE.md", "docs/PRIVACY.md", "docs/VALIDATION.md",
    "assets/banner.svg", "assets/logo.svg", "index.html", "styles.css",
    "engine.mjs", "app.mjs", "local-practice.html", "practice-prompt.txt",
    "launch.mjs", "device.mjs", "tests/device.test.mjs", "tests/engine.test.mjs", "tests/check_public.py",
    ".github/workflows/validate.yml",
}
tracked = set(subprocess.check_output(["git", "ls-files"], text=True).splitlines())
assert tracked == ALLOWED, f"Unexpected or missing paths: {tracked ^ ALLOWED}"
html = Path("index.html").read_text(encoding="utf-8")
prompt = Path("practice-prompt.txt").read_text(encoding="utf-8")
launcher = Path("launch.mjs").read_text(encoding="utf-8")
assert 'name="robots"' in html
assert 'src="launch.mjs"' in html
assert 'href="practice-prompt.txt"' in html
assert 'href="local-practice.html"' in html
assert "reverse engineer" in prompt
assert "Begin now with the START message only." in prompt
assert "fetch('./practice-prompt.txt'" in launcher
assert launcher.index("if (!eligible()) return showLocal();") < launcher.index("fetch('./practice-prompt.txt'")
assert "if (!eligible()) { instructions = ''; showLocal(); return; }" in launcher
assert 'data-desktop hidden' in html
assert 'href="local-practice.html#scenarios"' in html
assert "new URL('https://chatgpt.com/')" in launcher
assert "destination.searchParams.set('q', instructions)" in launcher
assert "window.open(destination.href" in launcher
assert "navigator.clipboard.writeText(instructions)" in launcher
assert "SKILL.md" not in html
print("Public allowlist and launcher checks passed.")
