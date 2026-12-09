"""الگوهای جلسهٔ ۱۹: گروه اتمیک.

Python 3.11+ از `(?>...)` پشتیبانی می‌کند.
"""

import re

CASES = [
    {
        "name": "aها و بعد b",
        "pattern": r"^(?>a+)b$",
        "flags": 0,
        "positives": ["aaab"],
        "negatives": ["aaac", "", "b"],
        "note": "گروه اتمیک بعد از اولین موفقیت قفل می‌شود.",
    },
    {
        "name": "alternation اتمیک",
        "pattern": r"^(?>a|ab)c$",
        "flags": 0,
        "positives": ["ac"],
        "negatives": ["abc"],
        "note": "شاخهٔ a گرفته می‌شود و دیگر backtrack نمی‌کند.",
    },
    {
        "name": "رقم و نقطه",
        "pattern": r"^(?>\d+)\.\d+$",
        "flags": 0,
        "positives": ["12.5"],
        "negatives": ["12.", ".5"],
        "note": "possessive روی عدد، بدون backtracking.",
    },
    {
        "name": "نقل‌قول ساده",
        "pattern": r'^"(?>[^"]*)"$',
        "flags": 0,
        "positives": ['"abc"', '""'],
        "negatives": ['"a"b"', "abc"],
        "note": "کلاس نقیض جداکننده را نمی‌خورد، پس امن است.",
    },
    {
        "name": "ایمیل با سه گروه اتمیک",
        "pattern": r"^(?>\w+)@(?>\w+)\.(?>\w+)$",
        "flags": 0,
        "positives": ["a@b.co"],
        "negatives": ["a@@b.co", "a@b", "@b.co"],
        "note": "هر بخش یک گروه اتمیک جدا.",
    },
    {
        "name": "بلوک ab اتمیک",
        "pattern": r"^(?>(?:ab)+)$",
        "flags": 0,
        "positives": ["abab"],
        "negatives": ["aba", "abababx"],
        "note": "گروه اتمیک دور یک تکرار.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def atomic_alternation(text):
    return re.search(r"^(?>a|ab)c$", str(text or "")) is not None


def plain_alternation(text):
    return re.search(r"^(?:a|ab)c$", str(text or "")) is not None
