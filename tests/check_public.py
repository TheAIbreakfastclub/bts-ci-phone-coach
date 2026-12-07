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
    "engine.mjs", "app.mjs", "practice.js", "local-practice.html", "tests/ui.test.mjs",
    "tests/engine.test.mjs", "tests/check_public.py",
    ".github/workflows/validate.yml",
}
tracked = set(subprocess.check_output(["git", "ls-files"], text=True).splitlines())
assert tracked == ALLOWED, f"Unexpected or missing paths: {tracked ^ ALLOWED}"
landing = Path("index.html").read_text(encoding="utf-8")
assert 'href="local-practice.html?v=2#scenarios"' in landing
assert 'src="practice.js' not in landing
html = Path("local-practice.html").read_text(encoding="utf-8")
assert 'src="practice.js?v=2"' in html
assert "connect-src 'none'" in html
assert 'data-scenario="1" disabled' in html and 'data-scenario="2" disabled' in html
assert 'id="engine-status"' in html
engine = Path("engine.mjs").read_text(encoding="utf-8")
app = Path("app.mjs").read_text(encoding="utf-8")
import re
expected = "// Generated from engine.mjs and app.mjs; do not edit directly.\n(function(){\n'use strict';\n" + re.sub(r"^export ", "", engine, flags=re.M).strip() + "\n" + re.sub(r"^import .*;\n", "", app, count=1).strip() + "\nconst ready=document.getElementById('engine-status');\nready.textContent='Ready. Choose First call or Follow-up call. / Prêt : choisis un scénario.';\ndocument.querySelectorAll('[data-scenario]').forEach(b=>{b.disabled=false;});\n})();\n"
assert Path("practice.js").read_text(encoding="utf-8") == expected, "Bundle out of sync"
for path in ("index.html", "local-practice.html", "app.mjs", "engine.mjs", "practice.js"):
    content = Path(path).read_text(encoding="utf-8").lower()
    for forbidden in ("practice-prompt.txt", "chatgpt.com", "launch.mjs", "navigator.clipboard", "window.open(", "searchparams.set("):
        assert forbidden not in content, f"{forbidden} in {path}"
print("Public allowlist and no-prompt-transfer checks passed.")
