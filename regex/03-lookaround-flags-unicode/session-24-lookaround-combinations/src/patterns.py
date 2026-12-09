"""الگوهای جلسهٔ ۲۴: ترکیب lookahead و lookbehind."""

import re

CASES = [
    {
        "name": "دلار کامل قبل از سنت",
        "pattern": r"(?<=\$)\d+(?=\.\d{2})",
        "flags": 0,
        "positives": ["$12.50"],
        "negatives": ["$12.5", "12.50$"],
        "note": "یک شرط از چپ، یکی از راست؛ خود عدد مصرف می‌شود.",
    },
    {
        "name": "دقیقاً سه رقم",
        "pattern": r"(?<!\d)\d{3}(?!\d)",
        "flags": 0,
        "positives": ["1234 567", "567"],
        "negatives": ["1234", "12"],
        "note": "دو شرط منفی، عدد را از دو طرف جدا می‌کنند.",
    },
    {
        "name": "جای خالی بین دو حرف",
        "pattern": r"(?<=\w)(?=\w)",
        "flags": 0,
        "positives": ["ab", "ab cd"],
        "negatives": ["a b", "a"],
        "note": "تطابق خالی است؛ فقط جایگاه می‌دهد.",
    },
    {
        "name": "جفت حروف هم‌پوشان",
        "pattern": r"(?=(\w\w))",
        "flags": 0,
        "positives": ["abcd"],
        "negatives": ["a"],
        "note": "lookahead با گروه، برای پیدا کردن همهٔ پنجره‌ها.",
    },
    {
        "name": "مرز رقم و حرف",
        "pattern": r"(?<=\d)(?=[A-Za-z])",
        "flags": 0,
        "positives": ["1a"],
        "negatives": ["a1"],
        "note": "پایهٔ درج جداکننده بین عدد و واحد.",
    },
    {
        "name": "واژهٔ آخر",
        "pattern": r"(?<=\s)\S+(?=$)",
        "flags": 0,
        "positives": ["ab cd"],
        "negatives": ["ab cd ", "ab"],
        "note": "واژهٔ اول فاصله قبلش نیست؛ فاصلهٔ آخر شرط پایان را می‌شکند.",
    },
]

PAIR = re.compile(r"(?=(\w\w))")


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def first_match(pattern, text):
    m = re.search(pattern, str(text or ""))
    return {"match": m.group(0), "index": m.start()} if m else None


def overlapping_pairs(text):
    return PAIR.findall(str(text or ""))


def separate_units(text):
    return re.sub(r"(?<=\d)(?=[A-Za-z])", " ", str(text or ""))


def split_at_border(text):
    return re.split(r"(?<=\d)(?=[A-Za-z])", str(text or ""))
