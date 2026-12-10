"""الگوهای جلسهٔ ۳۴: مقایسهٔ API پایتون.

پایتون شیء الگوی حالت‌دار ندارد؛ span جای indices را می‌دهد و نسخهٔ escape
همان RegExp.escape است.
"""

import re

CASES = [
    {
        "name": "گروه نام‌دار",
        "pattern": r"(?P<word>[A-Za-z]+)",
        "flags": 0,
        "positives": ["abc 123"],
        "negatives": ["123"],
        "note": "finditer گروه نام‌دار را با m.group('word') می‌دهد.",
    },
    {
        "name": "شمارهٔ تلفن",
        "pattern": r"^(?P<area>\d{3})-(?P<num>\d{4})$",
        "flags": 0,
        "positives": ["021-1234"],
        "negatives": ["21-1234"],
        "note": "گروه‌های نام‌دار برای تجزیه خوانا هستند.",
    },
    {
        "name": "جایگاه حروف",
        "pattern": r"[A-Za-z]+",
        "flags": 0,
        "positives": ["ab 12 cd"],
        "negatives": ["12"],
        "note": "m.start() جای شروع را می‌دهد.",
    },
    {
        "name": "رقم",
        "pattern": r"\d",
        "flags": 0,
        "positives": ["a1"],
        "negatives": ["ab"],
        "note": "sub با تابع، محاسبه روی هر تطابق.",
    },
    {
        "name": "کاما",
        "pattern": r",",
        "flags": 0,
        "positives": ["a,b"],
        "negatives": ["ab"],
        "note": "split با maxsplit، تعداد برش را کنترل می‌کند.",
    },
    {
        "name": "متن خاص",
        "pattern": r"^a\.b$",
        "flags": 0,
        "positives": ["a.b"],
        "negatives": ["axb"],
        "note": "re.escape برای ساختن الگو از متن.",
    },
]


def text(value):
    return str(value or "")


def search_index(value, pattern):
    m = re.search(pattern, text(value))
    return m.start() if m else None


def positions(value, pattern):
    return [{"text": m.group(0), "index": m.start()} for m in re.finditer(pattern, text(value))]


def named_groups(value, pattern):
    m = re.search(pattern, text(value))
    return m.groupdict() if m else None


def double_digits(value):
    return re.sub(r"\d", lambda m: str(int(m.group(0)) * 2), text(value))


def split_limit(value, limit):
    raw = text(value)
    if limit < 1:
        return [raw]
    return raw.split(",", limit - 1)


def escape_literal(value):
    return re.escape(text(value))
