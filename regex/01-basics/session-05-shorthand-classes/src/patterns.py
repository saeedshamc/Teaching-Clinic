"""الگوهای جلسهٔ ۵: کلاس‌های کوتاه \\d \\D \\w \\W \\s \\S."""

import re

CASES = [
    {
        "name": "\\d رقم",
        "pattern": r"\d",
        "positives": ["a1", "2026"],
        "negatives": ["abc"],
        "note": "در Python، \\d با رشتهٔ یونیکد ارقام غیراسکی را هم می‌گیرد.",
    },
    {
        "name": "\\D هر چیزی جز رقم",
        "pattern": r"\D",
        "positives": ["abc", "a1"],
        "negatives": ["123"],
        "note": "\\D یعنی [^\\d].",
    },
    {
        "name": "\\w حرف واژه",
        "pattern": r"\w",
        "positives": ["a", "Z", "7", "_"],
        "negatives": ["-", " "],
        "note": "\\w در Python حروف فارسی را هم می‌گیرد (برخلاف JS).",
    },
    {
        "name": "\\W غیرواژه",
        "pattern": r"\W",
        "positives": ["-", " "],
        "negatives": ["a", "_"],
        "note": "\\W نقطهٔ مقابل \\w.",
    },
    {
        "name": "\\s فاصله",
        "pattern": r"\s",
        "positives": ["a b", "a\tb", "a\nb"],
        "negatives": ["ab", "a-b"],
        "note": "\\s شامل فاصله، tab، خط جدید، \\r، \\f و \\v.",
    },
    {
        "name": "\\S غیرفاصله",
        "pattern": r"\S",
        "positives": ["ab", "a-b"],
        "negatives": ["   ", "\t"],
        "note": "\\S هر کاراکتری جز \\s.",
    },
    {
        "name": "کلاس کوتاه داخل براکت",
        "pattern": r"[\d\s]",
        "positives": ["a1", "a b"],
        "negatives": ["abc"],
        "note": "داخل براکت هم همان معنا را دارند.",
    },
    {
        "name": "نقیض ترکیبی",
        "pattern": r"[^\d\s]",
        "positives": ["ab"],
        "negatives": ["12", "  "],
        "note": "نه رقم، نه فاصله.",
    },
    {
        "name": "تاریخ ماه-روز",
        "pattern": r"\d\d-\d\d",
        "positives": ["12-07", "در 01-31"],
        "negatives": ["1-7", "12/07"],
        "note": "دو رقم، خط تیره، دو رقم.",
    },
    {
        "name": "دو کاراکتر واژه",
        "pattern": r"\w\w",
        "positives": ["ab", "a_", "42"],
        "negatives": ["a-", "a b"],
        "note": "دقیقاً دو کاراکتر واژه.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text) is not None


def shorthand_of(ch):
    if len(ch) != 1:
        raise ValueError("فقط یک کاراکتر مجاز است")
    return {
        "d": bool(re.match(r"^\d$", ch)),
        "w": bool(re.match(r"^\w$", ch)),
        "s": bool(re.match(r"^\s$", ch)),
    }
