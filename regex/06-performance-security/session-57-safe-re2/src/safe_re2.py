"""جلسهٔ ۵۷: اعتبارسنجی امن و RE2 — انتخاب موتور و زیرمجموعهٔ خطی."""

import re

FEATURES = [
    {"name": "lookahead", "re": re.compile(r"\(\?="), "engine": "backtracking"},
    {"name": "negative-lookahead", "re": re.compile(r"\(\?!"), "engine": "backtracking"},
    {"name": "lookbehind", "re": re.compile(r"\(\?<="), "engine": "backtracking"},
    {"name": "negative-lookbehind", "re": re.compile(r"\(\?<!"), "engine": "backtracking"},
    {"name": "backreference", "re": re.compile(r"\\[1-9]"), "engine": "backtracking"},
    {"name": "atomic", "re": re.compile(r"\(\?>"), "engine": "backtracking"},
    # `}+` در `\p{L}+` کمیت‌سنج possessive نیست؛ پس `}` را جدا نمی‌گیریم.
    {"name": "possessive", "re": re.compile(r"[+*?]\+"), "engine": "backtracking"},
    {"name": "named-capture", "re": re.compile(r"\(\?<[A-Za-z]|\(\?P<"), "engine": "both"},
    {"name": "unicode-class", "re": re.compile(r"\\p\{"), "engine": "both"},
]


def text(value):
    return str(value or "")


def analyze(source):
    raw = text(source)
    found = [feature["name"] for feature in FEATURES if feature["re"].search(raw)]
    unsupported = [name for name in found if name not in ("named-capture", "unicode-class")]
    return {"source": raw, "features": found, "unsupported": unsupported, "linear": not unsupported}


def is_linear_safe(source):
    return analyze(source)["linear"]


def engine_hint(source):
    return "re2" if is_linear_safe(source) else "pcre"


def to_go_syntax(source):
    return re.sub(r"\(\?<([A-Za-z][A-Za-z0-9]*)>", r"(?P<\1>", text(source))


def validate_subset(patterns):
    return [analyze(source) for source in patterns]


def unsafe_count(patterns):
    return sum(1 for row in validate_subset(patterns) if not row["linear"])
