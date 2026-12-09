"""الگوهای جلسهٔ ۱۲: گروه‌های non-capturing."""

import re

CASES = [
    {
        "name": "تکرار «ab»",
        "pattern": r"^(?:ab)+$",
        "flags": 0,
        "positives": ["ab", "abab", "ababab"],
        "negatives": ["aba", "aab", ""],
        "note": "گروه بدون شماره، فقط برای تکرار.",
    },
    {
        "name": "تاریخ با بخش تکراری",
        "pattern": r"^\d{4}(?:-\d{2}){2}$",
        "flags": 0,
        "positives": ["2024-07-15", "1999-01-01"],
        "negatives": ["2024-7-15", "2024-07", "2024-07-15-01"],
        "note": "هیچ گروهی لازم نیست؛ فقط شکل را می‌سنجیم.",
    },
    {
        "name": "تاریخ با فقط گروه سال",
        "pattern": r"^(\d{4})(?:-\d{2}){2}$",
        "flags": 0,
        "positives": ["2024-07-15"],
        "negatives": ["2024-7-15", "2024"],
        "note": "تنها گروه، سال است.",
    },
    {
        "name": "کد تکراری دو‌حرفی و سه‌رقمی",
        "pattern": r"^(?:[A-Z]{2}\d{3})+$",
        "flags": 0,
        "positives": ["AB123", "AB123CD456"],
        "negatives": ["AB12", "ab123", "AB123-C", "AB123 CD456"],
        "note": "هر بلوک دو حرف بزرگ و سه رقم؛ بلوک‌ها پشت هم.",
    },
    {
        "name": "گروه بیرونی با بخش non-capturing",
        "pattern": r"^((?:\d{2})-(\d{2}))$",
        "flags": 0,
        "positives": ["12-34"],
        "negatives": ["1234", "12-3", "12-345"],
        "note": "گروه ۱ هر دو بخش است؛ گروه ۲ بخش دوم؛ بخش اول شماره نمی‌گیرد.",
    },
    {
        "name": "نسخه با بخش تکراری",
        "pattern": r"^v\d+(?:\.\d+){2}$",
        "flags": 0,
        "positives": ["v1.2.3", "v10.0.42"],
        "negatives": ["v1.2", "1.2.3", "v1.2.x", "v1.2.3.4"],
        "note": "دو بخش «.عدد» بعد از نسخهٔ اصلی.",
    },
    {
        "name": "مدت زمان با واحدهای اختیاری",
        "pattern": r"^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$",
        "flags": 0,
        "positives": ["1h30m", "45s", "2h15m10s", "1h"],
        "negatives": ["1x", "30m1h", "h30m", "1h 30m"],
        "note": "هر واحد گروه خودش را دارد؛ رشتهٔ خالی هم match می‌شود (تله).",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def groups(case, text):
    m = re.search(case["pattern"], text, case["flags"])
    return list(m.groups()) if m else None
