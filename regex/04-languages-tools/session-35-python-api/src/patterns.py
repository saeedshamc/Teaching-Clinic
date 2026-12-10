"""الگوهای جلسهٔ ۳۵: API پایتون در عمل."""

import re

CASES = [
    {
        "name": "گروه نام‌دار",
        "pattern": r"(?P<word>[A-Za-z]+)",
        "positives": ["abc 123"],
        "negatives": ["123"],
        "note": "groupdict نام‌ها را می‌دهد.",
    },
    {
        "name": "تاریخ",
        "pattern": r"^(?P<year>\d{4})-(?P<month>\d{2})$",
        "positives": ["2026-12"],
        "negatives": ["26-12"],
        "note": "fullmatch کل رشته را می‌سنجد.",
    },
    {
        "name": "عدد",
        "pattern": r"\d+",
        "positives": ["a1"],
        "negatives": ["ab"],
        "note": "subn تعداد جایگزینی را هم می‌دهد.",
    },
    {
        "name": "ایمیل ساده",
        "pattern": r"\w+@\w+\.\w+",
        "positives": ["a@b.co"],
        "negatives": ["a@b"],
        "note": "الگوی ساده، نه اعتبارسنجی کامل.",
    },
    {
        "name": "فاصله",
        "pattern": r"\s+",
        "positives": ["a b"],
        "negatives": ["ab"],
        "note": "split بدون گروه، فاصله‌ها را حذف می‌کند.",
    },
    {
        "name": "رنگ هگز",
        "pattern": r"#(?:[0-9a-f]{6})",
        "positives": ["#a1b2c3"],
        "negatives": ["#a1b2c"],
        "note": "گروه غیرگرفتن برای تجمع.",
    },
]


def text(value):
    return str(value or "")


def compiled(pattern, flags=0):
    return re.compile(pattern, flags)


def numbered(value):
    result, count = re.subn(r"\d+", "#", text(value))
    return {"text": result, "count": count}


def expand(value):
    return re.sub(r"(?P<word>[A-Za-z]+)", r"[\g<word>]", text(value), count=1)


def split_keep(value):
    return re.split(r"(\d+)", text(value))


def spans(value):
    return [[m.group(0), list(m.span())] for m in re.finditer(r"[A-Za-z]+", text(value))]


DEADLINE = re.compile(
    r"""
    ^
    (?P<year>\d{4})
    \s* - \s*
    (?P<month>\d{2})
    $
    """,
    re.VERBOSE,
)


def parse_deadline(value):
    m = DEADLINE.fullmatch(text(value))
    return m.groupdict() if m else None


def search_window(value, pos, endpos):
    m = re.compile(r"\d+").search(text(value), pos, endpos)
    return m.group(0) if m else None
