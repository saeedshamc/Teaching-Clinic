"""الگوهای جلسهٔ ۳۳: POSIX BRE و ERE.

ERE همان سینتکس grep -E و awk است: ( ) { } | ? + بدون بک‌اسلش.
"""

import re

CASES = [
    {
        "name": "رقم با کلاس POSIX",
        "pattern": r"^[0-9]+$",
        "flags": 0,
        "positives": ["123"],
        "negatives": ["12a", ""],
        "note": "در POSIX کلاس [0-9] پرکاربردترین است.",
    },
    {
        "name": "شناسه",
        "pattern": r"^[A-Za-z_][A-Za-z0-9_]*$",
        "flags": 0,
        "positives": ["_x1", "abc"],
        "negatives": ["1ab", "a-b"],
        "note": "ERE برای \\w معادل ندارد؛ بازه بنویس.",
    },
    {
        "name": "alternation",
        "pattern": r"^(cat|dog)$",
        "flags": 0,
        "positives": ["cat", "dog"],
        "negatives": ["cow", ""],
        "note": "در BRE باید \\| بنویسی.",
    },
    {
        "name": "گروه تکرارشده",
        "pattern": r"^(ab)+$",
        "flags": 0,
        "positives": ["ab", "abab"],
        "negatives": ["aba", ""],
        "note": "BRE پرانتز را با \\( \\) می‌نویسد.",
    },
    {
        "name": "حرف اختیاری",
        "pattern": r"^colou?r$",
        "flags": 0,
        "positives": ["color", "colour"],
        "negatives": ["colr", "colorr"],
        "note": "? در BRE معنی \\? دارد.",
    },
    {
        "name": "بازهٔ رقم",
        "pattern": r"^[0-9]{2,4}$",
        "flags": 0,
        "positives": ["12", "1234"],
        "negatives": ["1", "12345"],
        "note": "BRE با \\{2,4\\} می‌نویسد.",
    },
]


def text(value):
    return str(value or "")


def is_digits(value):
    return re.fullmatch(r"[0-9]+", text(value)) is not None


def is_identifier(value):
    return re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", text(value)) is not None


def is_pet(value):
    return re.fullmatch(r"(cat|dog)", text(value)) is not None


def is_range(value):
    return re.fullmatch(r"[0-9]{2,4}", text(value)) is not None


def strip_digits(value):
    return re.sub(r"[0-9]", "", text(value))
