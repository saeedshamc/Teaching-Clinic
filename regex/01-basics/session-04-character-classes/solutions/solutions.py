"""پاسخ تمرین‌های جلسهٔ ۴."""

import re

ANSWERS = [
    {"id": 1, "pattern": "[aeiou]", "positives": ["cat"], "negatives": ["sky", "yyy"]},
    {"id": 2, "pattern": "[^0-9]", "positives": ["abc"], "negatives": ["12345"]},
    {"id": 3, "pattern": "[0-9a-fA-F]", "positives": ["9", "c", "B"], "negatives": ["g", "z", "G"]},
    {"id": 4, "pattern": "[A-Z]", "positives": ["A", "Z"], "negatives": ["a", "z"]},
    {"id": 5, "pattern": "[-a-c]", "positives": ["-", "b"], "negatives": ["d", "e"]},
    {"id": 6, "pattern": "[^abc]", "positives": ["\n"], "negatives": ["a"]},
    {"id": 7, "pattern": "[پچژگ]", "positives": ["پ", "گ"], "negatives": ["ب", "k"]},
]


def escape_in_class(ch):
    return re.sub(r"([\\\]^\-])", r"\\\1", ch)


def build_class(ranges=None, literals=None, negate=False):
    """پاسخ ۸: ساخت کلاس امن."""
    ranges = ranges or []
    literals = literals or []
    parts = []
    for span in ranges:
        if not re.fullmatch(r"[^-]-[^-]", span):
            raise ValueError(f"بازهٔ نامعتبر: {span!r}")
        parts.append(span)
    for literal in literals:
        if len(literal) != 1:
            raise ValueError(f"عضو کلاس باید یک کاراکتر باشد: {literal!r}")
        parts.append(escape_in_class(literal))
    if not parts:
        raise ValueError("کلاس خالی مجاز نیست")
    return f"[{'^' if negate else ''}{''.join(parts)}]"
