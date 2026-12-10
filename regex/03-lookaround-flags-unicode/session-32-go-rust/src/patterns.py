"""الگوهای جلسهٔ ۳۲: Go (RE2) و Rust.

این الگوها lookaround و backreference ندارند و در چهار موتور یکسان کار می‌کنند.
"""

import re

CASES = [
    {
        "name": "حرف یونیکد",
        "pattern": r"^[^\W\d_]+$",
        "flags": 0,
        "positives": ["سلام", "abc"],
        "negatives": ["a1", ""],
        "note": "Go و Rust هم \\p{L} دارند.",
    },
    {
        "name": "گروه نام‌دار",
        "pattern": r"^(?P<year>\d{4})$",
        "flags": 0,
        "positives": ["2026"],
        "negatives": ["26", ""],
        "note": "Go و Rust با (?P<year>) می‌نویسند.",
    },
    {
        "name": "واژهٔ کامل",
        "pattern": r"^cat$",
        "flags": 0,
        "positives": ["cat"],
        "negatives": ["cats", "scat"],
        "note": "در RE2 مرز واژه با \\b ساخته می‌شود.",
    },
    {
        "name": "فهرست با کاما",
        "pattern": r"^\w+(?:,\w+)*$",
        "flags": 0,
        "positives": ["a", "a,b,c"],
        "negatives": ["a,", ""],
        "note": "تکرار گروه غیرگرفتن، بدون backreference.",
    },
    {
        "name": "رقم محدود",
        "pattern": r"^\d{1,10}$",
        "flags": 0,
        "positives": ["123", "1234567890"],
        "negatives": ["12345678901", ""],
        "note": "حد بالا برای متن ورودی، در RE2 بهتر است.",
    },
    {
        "name": "متن خاص",
        "pattern": r"^a\.b$",
        "flags": 0,
        "positives": ["a.b"],
        "negatives": ["axb"],
        "note": "هر چهار موتور escape یکسان دارند.",
    },
]


def text(value):
    return str(value or "")


def letters(value):
    return re.fullmatch(r"[^\W\d_]+", text(value)) is not None


def year(value):
    m = re.fullmatch(r"(?P<year>\d{4})", text(value))
    return m.group("year") if m else None


def is_whole_cat(value):
    return re.fullmatch(r"cat", text(value)) is not None


def is_csv_list(value):
    return re.fullmatch(r"\w+(?:,\w+)*", text(value)) is not None


def cat_not_s(value):
    return re.fullmatch(r"cat(?:[^s]|$)", text(value)) is not None
