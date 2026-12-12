"""پاسخ تمرین‌های جلسهٔ ۵۷."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from safe_re2 import analyze, is_linear_safe, to_go_syntax, validate_subset  # noqa: E402


def plan(patterns):
    re2 = []
    pcre = []
    for source in patterns:
        result = analyze(source)
        item = {
            "source": source,
            "goSource": to_go_syntax(source) if result["linear"] else None,
            "unsupported": result["unsupported"],
        }
        (re2 if result["linear"] else pcre).append(item)
    return {"re2": re2, "pcre": pcre}


def email_pattern_safe():
    return r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$"


def password_pattern_unsafe():
    return r"^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,64}$"


def password_pattern_linear():
    return r"^[A-Za-z0-9!@#$%^&*()_+=-]{8,64}$"


def can_run_on_re2(source):
    return is_linear_safe(source)


def migrate(patterns):
    return [
        {
            "source": row["source"],
            "linear": row["linear"],
            "goSource": to_go_syntax(row["source"]) if row["linear"] else None,
            "unsupported": row["unsupported"],
        }
        for row in validate_subset(patterns)
    ]
