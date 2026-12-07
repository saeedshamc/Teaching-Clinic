"""پاسخ تمرین‌های جلسهٔ ۶."""

import re

ANSWERS = [
    {"id": 1, "pattern": "^GET ", "flags": 0, "positives": ["GET /index.html"], "negatives": ["POST /x", "x GET /y"]},
    {"id": 2, "pattern": ";$", "flags": 0, "positives": ["int x;"], "negatives": ["int x", ";x"]},
    {"id": 3, "pattern": r"^2026$", "flags": 0, "positives": ["2026"], "negatives": ["2026-12", "x2026"]},
    {"id": 4, "pattern": "^ERROR", "flags": re.MULTILINE, "positives": ["a\nERROR b"], "negatives": ["a ERROR b"]},
    {"id": 5, "pattern": "^$", "flags": re.MULTILINE, "positives": ["a\n\nb"], "negatives": ["a\nb"]},
]


def filter_lines(text, prefix="", suffix=""):
    """پاسخ ۸: فیلتر خطوط با پیشوند و پسوند متنی."""
    pattern = re.compile(f"^{re.escape(prefix)}.*{re.escape(suffix)}$")
    return [
        {"line": i, "text": line}
        for i, line in enumerate(text.split("\n"), start=1)
        if pattern.search(line)
    ]
