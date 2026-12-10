"""الگوهای جلسهٔ ۲۸: PCRE.

Python 3.11+ کمیت‌سنج possessive و گروه اتمیک را دارد. چیزهایی که re ندارد
(\\K، branch reset، بازگشت) در demo به‌عنوان خطا نشان داده می‌شوند.
"""

import re

CASES = [
    {
        "name": "flag محدود",
        "pattern": r"(?i:abc)",
        "flags": 0,
        "positives": ["ABC", "xABCy"],
        "negatives": ["abd", ""],
        "note": "flag داخل گروه فقط تا پایان همان گروه اثر دارد.",
    },
    {
        "name": "اتمیک با lookahead",
        "pattern": r"^(?=(\d+))\1px$",
        "flags": 0,
        "positives": ["12px", "1px"],
        "negatives": ["12em", "px"],
        "note": "lookahead حریص می‌گیرد و بک‌رفرنس بدون backtrack مصرف می‌کند.",
    },
    {
        "name": "گروه نام‌دار",
        "pattern": r"^(?P<word>\w+)$",
        "flags": 0,
        "positives": ["abc", "a1"],
        "negatives": ["ab-", ""],
        "note": "Python با (?P<name>) می‌نویسد.",
    },
    {
        "name": "بک‌رفرنس نام‌دار",
        "pattern": r"^(?P<q>['\"]).*(?P=q)$",
        "flags": 0,
        "positives": ['"hi"', "'hi'"],
        "negatives": ['"hi\'', "hi"],
        "note": "کوتیشن باز و بسته باید یکی باشد.",
    },
    {
        "name": "گروه بدون گرفتن",
        "pattern": r"^(?:ab)+$",
        "flags": 0,
        "positives": ["ab", "abab"],
        "negatives": ["aba", ""],
        "note": "?: گروه می‌سازد ولی گروه شماره نمی‌گیرد.",
    },
    {
        "name": "واژهٔ تکراری",
        "pattern": r"^(\w+)\s\1$",
        "flags": 0,
        "positives": ["ab ab", "x1 x1"],
        "negatives": ["ab ac", "ab"],
        "note": "بک‌رفرنس عددی، همان متن گروه را می‌خواهد.",
    },
]


def text(value):
    return str(value or "")


def first_match(pattern, flags, value):
    m = re.search(pattern, text(value), flags)
    return {"match": m.group(0), "index": m.start()} if m else None


def scoped_ignore_case(value):
    return re.search(r"(?i:abc)", text(value)) is not None


def parse_date(value):
    m = re.search(r"(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})", text(value))
    return m.groupdict() if m else None


def duplicate_word(value):
    m = re.fullmatch(r"(\w+)\s\1", text(value))
    return m.group(1) if m else None


def atomic_number_before_px(value):
    m = re.fullmatch(r"(?=(\d+))\1px", text(value))
    return m.group(1) if m else None
