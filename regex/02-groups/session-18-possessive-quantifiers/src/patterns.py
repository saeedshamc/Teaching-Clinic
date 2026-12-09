"""الگوهای جلسهٔ ۱۸: کمیت‌سنج possessive.

Python 3.11+ از `*+` `++` `?+` `{n,m}+` پشتیبانی می‌کند.
"""

import re

CASES = [
    {
        "name": "رشتهٔ داخل نقل‌قول",
        "pattern": r'^"[^"]*+"$',
        "flags": 0,
        "positives": ['"abc"', '""'],
        "negatives": ['"a"b"', "abc"],
        "note": "کلاس نقیض با possessive امن است؛ جداکننده را نمی‌خورد.",
    },
    {
        "name": "فقط رقم",
        "pattern": r"^\d++$",
        "flags": 0,
        "positives": ["123", "0"],
        "negatives": ["12a", ""],
        "note": "بدون backtracking روی رقم‌ها.",
    },
    {
        "name": "aها و بعد b",
        "pattern": r"^a*+b$",
        "flags": 0,
        "positives": ["aaab", "b"],
        "negatives": ["aaac", ""],
        "note": "a*+ همهٔ aها را می‌خورد و برنمی‌گردد.",
    },
    {
        "name": "ایمیل ساده",
        "pattern": r"^\w++@\w++\.\w++$",
        "flags": 0,
        "positives": ["a@b.co"],
        "negatives": ["a@@b.co", "a@b", "@b.co"],
        "note": "هر بخش possessive است.",
    },
    {
        "name": "تکرار بلوک ab",
        "pattern": r"^(?:ab)++$",
        "flags": 0,
        "positives": ["abab"],
        "negatives": ["aba", "abababx"],
        "note": "possessive روی گروه هم کار می‌کند.",
    },
    {
        "name": "هر خط",
        "pattern": r"^.*+$",
        "flags": 0,
        "positives": ["abc", ""],
        "negatives": ["a\nb"],
        "note": "نقطه خط جدید را نمی‌گیرد.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def atomic_quoted(text):
    """معادل اتمیک برای مقایسه با JS."""
    return re.search(r'^"(?=(.*))\1"$', str(text or "")) is not None
