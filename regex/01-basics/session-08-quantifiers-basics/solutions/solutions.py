"""پاسخ تمرین‌های جلسهٔ ۸."""

import re

ANSWERS = [
    {"id": 1, "pattern": r"^colou?r$", "positives": ["color", "colour"], "negatives": ["colouur", "colr"]},
    {"id": 2, "pattern": r"^\d{4}$", "positives": ["2026"], "negatives": ["26", "20261"]},
    {"id": 3, "pattern": r"[a-z]{3,5}", "positives": ["abc", "abcde"], "negatives": ["AB", "12345"]},
    {"id": 4, "pattern": r"^ab*c$", "positives": ["ac", "abc", "abbbc"], "negatives": ["adc"]},
    {"id": 5, "pattern": r"^\d{3,}$", "positives": ["123", "123456"], "negatives": ["12"]},
    {"id": 6, "pattern": r"^a{2,3}$", "positives": ["aa", "aaa"], "negatives": ["a", "aaaa"]},
]


def digit_runs(text):
    """پاسخ ۸: استخراج دنباله‌های رقم و طول آن‌ها."""
    return [
        {"value": m.group(0), "length": len(m.group(0)), "index": m.start()}
        for m in re.finditer(r"\d+", text)
    ]
