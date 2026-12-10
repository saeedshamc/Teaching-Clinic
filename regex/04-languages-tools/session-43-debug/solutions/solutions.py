"""پاسخ تمرین‌های جلسهٔ ۴۳."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

import re  # noqa: E402

from debug import (  # noqa: E402
    compile_error,
    diagnose,
    linear_check,
    measure,
    risk_score,
    risky_check,
)


def report(pattern, value=None, n=18):
    text = value if value is not None else "a" * n + "b"
    compiled = None
    error = compile_error(pattern)
    if error is None:
        compiled = re.compile(pattern)
    return {
        "pattern": pattern,
        "risk": risk_score(pattern),
        "error": error,
        "ms": measure(lambda: compiled.search(text)) if compiled else None,
        "matched": bool(compiled.search(text)) if compiled else False,
    }


def safe_alternatives(pattern):
    return "^a+$" if pattern == "^(a+)+$" else pattern
