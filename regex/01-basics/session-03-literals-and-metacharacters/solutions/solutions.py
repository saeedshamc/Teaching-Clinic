"""پاسخ تمرین‌های جلسهٔ ۳."""

import re

ANSWERS = [
    {"id": 1, "pattern": r"file\.txt", "positives": ["file.txt"], "negatives": ["filextxt", "file_txt"]},
    {"id": 2, "pattern": r"\(a\+b\)", "positives": ["(a+b)"], "negatives": ["aaab", "ab", "(ab)"]},
    {"id": 3, "pattern": r"3\.14", "positives": ["3.14"], "negatives": ["3X14", "314"]},
    {"id": 4, "pattern": r"\$9\.99", "positives": ["$9.99"], "negatives": ["$9999", "$9X99"]},
    {
        "id": 5,
        "pattern": r"C:\\new\\test\.txt",
        "positives": ["C:\\new\\test.txt"],
        "negatives": ["C:/new/test.txt"],
    },
    {"id": 6, "pattern": r"a\*b", "positives": ["a*b"], "negatives": ["aab", "ab", "aaab"]},
]


def literal_pattern(text):
    """پاسخ ۷: ساخت الگوی امن از ورودی خام."""
    return re.escape(str(text))


def find_literal_occurrences(text, needle):
    """پاسخ ۸: شمارش و موقعیت رخدادهای یک عبارت متنی."""
    if needle == "":
        return []
    return [
        {"value": m.group(0), "index": m.start()}
        for m in re.finditer(literal_pattern(needle), text)
    ]
