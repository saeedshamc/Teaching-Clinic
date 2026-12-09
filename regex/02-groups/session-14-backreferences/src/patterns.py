"""الگوهای جلسهٔ ۱۴: backreference.

آشکار در `${1}`: نحو نام‌دار در Python (`(?P=quote)`) با JS (`\\k<quote>`) فرق دارد.
"""

import re

CASES = [
    {
        "name": "دو کلمهٔ یکسان",
        "pattern": r"^(\w+) \1$",
        "flags": 0,
        "positives": ["hello hello", "abc abc"],
        "negatives": ["hello world", "hello  hello", "Hello hello"],
        "note": "مقایسه دقیق و حساس به حرف بزرگ است.",
    },
    {
        "name": "نقل‌قول جفتی",
        "pattern": r"^([\"']).*\1$",
        "flags": 0,
        "positives": ['"abc"', "'abc'"],
        "negatives": ["\"abc'", "'abc", '"abc'],
        "note": "کاراکتر شروع و پایان باید یکی باشد.",
    },
    {
        "name": "تگ HTML جفتی",
        "pattern": r"^<(\w+)>[^<]*</\1>$",
        "flags": 0,
        "positives": ["<b>hi</b>", "<p>text</p>"],
        "negatives": ["<b>hi</i>", "<b>hi</b></b>", "<B>hi</b>"],
        "note": "نام تگ در باز و بسته باید یکی باشد؛ حساس به حرف بزرگ.",
    },
    {
        "name": "نقل‌قول جفتی با نام",
        "pattern": r"^(?P<quote>[\"']).*(?P=quote)$",
        "flags": 0,
        "positives": ['"abc"', "'abc'"],
        "negatives": ["\"abc'", "'abc"],
        "note": "نحو نام‌دار در Python: (?P=quote).",
    },
    {
        "name": "عدد تکراری با خط تیره",
        "pattern": r"^(\d{2})-\1$",
        "flags": 0,
        "positives": ["12-12", "99-99"],
        "negatives": ["12-13", "12-1", "123-123"],
        "note": "گروه باید دو رقم باشد و هر دو طرف برابر.",
    },
    {
        "name": "پالندروم چهارحرفی",
        "pattern": r"^(\w)(\w)\2\1$",
        "flags": 0,
        "positives": ["abba", "1221"],
        "negatives": ["abca", "abab"],
        "note": "حرف اول = حرف آخر و حرف دوم = حرف سوم.",
    },
    {
        "name": "تکرار سه‌بارهٔ یک کاراکتر",
        "pattern": r"^(\w)\1{2}$",
        "flags": 0,
        "positives": ["aaa", "111"],
        "negatives": ["aa", "aaaa", "abab"],
        "note": "کمیت‌سنج روی backreference هم کار می‌کند.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def first_match(case, text):
    return re.search(case["pattern"], text, case["flags"])
