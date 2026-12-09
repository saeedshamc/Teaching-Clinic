"""الگوهای جلسهٔ ۲۲: lookahead."""

import re

CASES = [
    {
        "name": "عدد قبل از px",
        "pattern": r"\d+(?=px)",
        "flags": 0,
        "positives": ["12px", "12px 34em"],
        "negatives": ["12em", "12"],
        "note": "فقط شرط را بررسی می‌کند؛ px در تطابق نمی‌آید.",
    },
    {
        "name": "عدد که px بعدش نیست",
        "pattern": r"\d+(?![\dpx])",
        "flags": 0,
        "positives": ["34em"],
        "negatives": ["12px"],
        "note": "بدون [\\dpx] موتور به رقم قبل برمی‌گردد و 1 می‌دهد.",
    },
    {
        "name": "foo قبل از bar",
        "pattern": r"foo(?=bar)",
        "flags": 0,
        "positives": ["foobar"],
        "negatives": ["foobaz"],
        "note": "تطابق فقط foo است، نه foobar.",
    },
    {
        "name": "foo که bar بعدش نیست",
        "pattern": r"foo(?!bar)",
        "flags": 0,
        "positives": ["foobaz", "foo"],
        "negatives": ["foobar"],
        "note": "lookahead منفی: شرط نباید برقرار باشد.",
    },
    {
        "name": "رمز با حرف و رقم",
        "pattern": r"^(?=.*[a-z])(?=.*\d).{8,}$",
        "flags": 0,
        "positives": ["abc12345"],
        "negatives": ["abcdefgh", "12345678", "abc123"],
        "note": "دو lookahead روی هم یعنی AND. نقطه خط جدید را نمی‌خورد.",
    },
    {
        "name": "هم a هم b",
        "pattern": r"^(?=.*a)(?=.*b).*$",
        "flags": 0,
        "positives": ["ab", "ba"],
        "negatives": ["a", "b"],
        "note": "هر lookahead از همان ابتدا کل رشته را می‌بیند.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def first_match(pattern, text):
    m = re.search(pattern, str(text or ""))
    return m.group(0) if m else None


def peek_groups(pattern, text):
    m = re.search(pattern, str(text or ""))
    if not m:
        return None
    return {"match": m.group(0), "groups": list(m.groups())}


def password_ok(text):
    return re.search(r"^(?=.*[a-z])(?=.*\d).{8,}$", str(text or "")) is not None
