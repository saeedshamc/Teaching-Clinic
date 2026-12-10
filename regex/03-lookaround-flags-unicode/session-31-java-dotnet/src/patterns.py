"""الگوهای جلسهٔ ۳۱: مقایسه با Java و .NET.

Python با (?P<name>) می‌نویسد. \\Q...\\E ندارد، پس escape لازم است.
"""

import re

CASES = [
    {
        "name": "گروه نام‌دار",
        "pattern": r"^(?P<year>\d{4})-(?P<month>\d{2})$",
        "flags": 0,
        "positives": ["2026-12"],
        "negatives": ["2026-1", ""],
        "note": "Java هم (?<name>) دارد؛ .NET همین شکل و یک شکل قدیمی‌تر دارد.",
    },
    {
        "name": "lookbehind ثابت",
        "pattern": r"(?<=\$)\d+",
        "flags": 0,
        "positives": ["$12"],
        "negatives": ["12$"],
        "note": "Java پیش از ۹ فقط طول ثابت را می‌پذیرفت.",
    },
    {
        "name": "حرف یونیکد",
        "pattern": r"^[^\W\d_]+$",
        "flags": 0,
        "positives": ["سلام"],
        "negatives": ["12"],
        "note": "re معادل \\p{L} را با کلاس منفی می‌سازد.",
    },
    {
        "name": "flag محدود",
        "pattern": r"^(?i:ab)c$",
        "flags": 0,
        "positives": ["ABc"],
        "negatives": ["ABC"],
        "note": ".NET گزینهٔ RegexOptions.IgnoreCase دارد؛ Java با (?i).",
    },
    {
        "name": "متن نقل‌شده",
        "pattern": r"^3\.14$",
        "flags": 0,
        "positives": ["3.14"],
        "negatives": ["3x14"],
        "note": "Java \\Q3.14\\E دارد؛ JS و Python باید escape کنند.",
    },
    {
        "name": "بدون atomic",
        "pattern": r"^<[^>]+>",
        "flags": 0,
        "positives": ["<a><b>"],
        "negatives": ["ab"],
        "note": "Java (?>...) دارد؛ Python 3.11+ هم؛ کلاس نقیض ساده‌تر است.",
    },
]


def text(value):
    return str(value or "")


def parse_month(value):
    m = re.fullmatch(r"(?P<year>\d{4})-(?P<month>\d{2})", text(value))
    return m.groupdict() if m else None


def dollars(value):
    return re.findall(r"(?<=\$)\d+", text(value))


def letters(value):
    return re.fullmatch(r"[^\W\d_]+", text(value)) is not None


def scoped_case(value):
    return re.fullmatch(r"(?i:ab)c", text(value)) is not None


def first_tag(value):
    m = re.search(r"^<[^>]+>", text(value))
    return m.group(0) if m else None
