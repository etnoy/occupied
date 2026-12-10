import ast
import io
import re
import tokenize
from pathlib import Path

ROOT = Path(__file__).parents[2]
PYTHON_DIRECTORIES = ("custom_components", "tests", "scripts")
FRONTEND = ROOT / "custom_components" / "occupied" / "frontend" / "src"
GENERATED_CSS = {FRONTEND / "lib" / "styles" / "kumo.css"}
CONFIG_FILES = ("oxlint.config.ts", "eslint.config.mjs")
ALLOWED_DOCSTRINGS = {
    "custom_components/occupied/actions.py:ServiceWaitTimeout",
    "custom_components/occupied/models.py:RunCondition",
    "custom_components/occupied/models.py:TimingBoundary",
    "custom_components/occupied/plan_codec.py:PlannerVersionChanged",
    "custom_components/occupied/validation.py:RevisionConflict",
    "scripts/check_core_wheels.py:module",
    "scripts/ha_matrix.py:module",
    "scripts/release_preflight.py:module",
}
DIRECTIVE = re.compile(r"#\s*(pylint:|type:|noqa|pragma|fmt:|ruff:|remove_when_floor:)")
CSS_COMMENT = re.compile(r"/\*.*?\*/", re.DOTALL)
STYLE_BLOCK = re.compile(r"<style\b[^>]*>(.*?)</style>", re.DOTALL)
CONFIG_COMMENT = re.compile(r"^\s*/\*|(^|\s)//\s", re.MULTILINE)
HINT = "Comments are banned (docs/adr/0001-decisions-live-in-adrs-not-comments.md)"


def _python_files():
    for directory in PYTHON_DIRECTORIES:
        for path in sorted((ROOT / directory).rglob("*.py")):
            yield path.relative_to(ROOT).as_posix(), path.read_text()


def test_python_has_no_comments() -> None:
    found = [
        f"{name}:{token.start[0]}"
        for name, source in _python_files()
        for token in tokenize.generate_tokens(io.StringIO(source).readline)
        if token.type == tokenize.COMMENT
        and not DIRECTIVE.match(token.string)
        and not (token.start[0] == 1 and token.string.startswith("#!"))
    ]
    assert not found, f"{HINT}: {found}"


def test_python_has_only_the_allowed_docstrings() -> None:
    found = set()
    for name, source in _python_files():
        for node in ast.walk(ast.parse(source)):
            if not isinstance(
                node, (ast.Module, ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)
            ):
                continue
            if ast.get_docstring(node) is not None:
                found.add(f"{name}:{getattr(node, 'name', 'module')}")
    assert found == ALLOWED_DOCSTRINGS, HINT


def test_styles_and_lint_configs_have_no_comments() -> None:
    styles = [
        (path, path.read_text())
        for path in sorted(FRONTEND.rglob("*.css"))
        if path not in GENERATED_CSS
    ]
    styles += [
        (path, "".join(STYLE_BLOCK.findall(path.read_text())))
        for path in sorted(FRONTEND.rglob("*.svelte"))
    ]
    found = [path.name for path, source in styles if CSS_COMMENT.search(source)]
    found += [name for name in CONFIG_FILES if CONFIG_COMMENT.search((ROOT / name).read_text())]
    assert not found, f"{HINT}: {found}"
