"""الگوهای جلسهٔ ۹: نقطه، escape و کاراکترهای ویژه."""

import re

CASES = [
    {
        "name": "نقطه هر کاراکتری جز خط جدید",
        "pattern": r"a.b",
        "flags": 0,
        "positives": ["axb", "a b", "a-b", "a1b"],
        "negatives": ["ab", "a\nb"],
        "note": "نقطه خط جدید را نمی‌گیرد.",
    },
    {
        "name": "نقطهٔ escape‌شده",
        "pattern": r"a\.b",
        "flags": 0,
        "positives": ["a.b"],
        "negatives": ["axb", "a b"],
        "note": "برای نقطهٔ واقعی باید escape شود.",
    },
    {
        "name": "با DOTALL",
        "pattern": r"a.b",
        "flags": re.DOTALL,
        "positives": ["a\nb", "axb"],
        "negatives": ["ab"],
        "note": "DOTALL نقطه را با خط جدید هماهنگ می‌کند.",
    },
    {
        "name": "کد هگز کاراکتر",
        "pattern": r"\x41\x42",
        "flags": 0,
        "positives": ["AB"],
        "negatives": ["ab", "A B"],
        "note": "\\xNN کاراکتر با کد هگز.",
    },
    {
        "name": "کد یونیکد",
        "pattern": r"\u0645\u06CC",
        "flags": 0,
        "positives": ["می"],
        "negatives": ["م ی"],
        "note": "«م» و «ی».",
    },
    {
        "name": "بک‌اسلش واقعی",
        "pattern": r"C:\\temp",
        "flags": 0,
        "positives": ["C:\\temp"],
        "negatives": ["C:/temp", "C:temp"],
        "note": "هر بک‌اسلش واقعی دو بک‌اسلش در الگو.",
    },
    {
        "name": "ایدهٔ [\\s\\S]",
        "pattern": r"a[\s\S]b",
        "flags": 0,
        "positives": ["a\nb", "axb"],
        "negatives": ["ab"],
        "note": "کلاس ترکیبی همه‌چیز را می‌گیرد.",
    },
    {
        "name": "دامنهٔ نام با نقطه",
        "pattern": r"example\.com",
        "flags": 0,
        "positives": ["example.com"],
        "negatives": ["exampleXcom", "examplecom"],
        "note": "بدون escape، exampleXcom هم match می‌شود.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


SPECIAL = set(r".^$*+?{}[]\|()")


def text_to_pattern(text):
    """تبدیل متن دلخواه به الگویی که دقیقاً همان را بگیرد."""
    parts = []
    for ch in str(text):
        if ch == "\n":
            parts.append(r"\n")
        elif ch == "\r":
            parts.append(r"\r")
        elif ch == "\t":
            parts.append(r"\t")
        elif ch in SPECIAL:
            parts.append("\\" + ch)
        else:
            parts.append(ch)
    return "".join(parts)
