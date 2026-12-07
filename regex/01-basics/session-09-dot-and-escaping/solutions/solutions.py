"""پاسخ تمرین‌های جلسهٔ ۹."""

import re

ANSWERS = [
    {"id": 1, "pattern": r"a.b", "positives": ["axb", "a b"], "negatives": ["ab"]},
    {"id": 2, "pattern": r"a\.b", "positives": ["a.b"], "negatives": ["axb"]},
    {"id": 3, "pattern": r"\x41\x42", "positives": ["AB"], "negatives": ["ab"]},
    {"id": 5, "pattern": r"example\.com", "positives": ["example.com"], "negatives": ["exampleXcom"]},
    {"id": 6, "pattern": r"a[\s\S]b", "positives": ["a\nb", "axb"], "negatives": ["ab"]},
]

SPECIAL = set(r".^$*+?{}[]\|()")


def text_to_pattern(text):
    parts = []
    for ch in str(text):
        if ch == "\n":
            parts.append(r"\n")
        elif ch == "\r":
            parts.append(r"\r")
        elif ch == "\t":
            parts.append(r"\t")
        elif ch in SPECIAL:
            parts.append("\\" + ch)
        else:
            parts.append(ch)
    return "".join(parts)


def find_blocks(text, block):
    """پاسخ ۸: پیدا کردن بلوک چندخطی و شمارهٔ خط شروع."""
    if block == "":
        return []
    pattern = re.compile(text_to_pattern(block))
    return [
        {"index": m.start(), "line": text.count("\n", 0, m.start()) + 1}
        for m in pattern.finditer(text)
    ]
