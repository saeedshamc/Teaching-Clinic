"""الگوهای جلسهٔ ۸: کمیت‌سنج‌های پایه."""

import re

CASES = [
    {
        "name": "* صفر یا بیشتر",
        "pattern": r"ab*c",
        "positives": ["ac", "abc", "abbbc"],
        "negatives": ["adc", "abb"],
        "note": "b* می‌تواند صفر بار تکرار شود.",
    },
    {
        "name": "+ یک یا بیشتر",
        "pattern": r"ab+c",
        "positives": ["abc", "abbbc"],
        "negatives": ["ac"],
        "note": "+ حداقل یک تکرار.",
    },
    {
        "name": "? صفر یا یک",
        "pattern": r"colou?r",
        "positives": ["color", "colour"],
        "negatives": ["colouur", "colr"],
        "note": "? کاراکتر قبلی را اختیاری می‌کند.",
    },
    {
        "name": "{n} دقیقاً n بار",
        "pattern": r"\d{4}",
        "positives": ["2026", "سال 1403"],
        "negatives": ["26"],
        "note": "دقیقاً چهار رقم.",
    },
    {
        "name": "{n,m} بین n و m",
        "pattern": r"\d{2,4}",
        "positives": ["12", "1234"],
        "negatives": ["1"],
        "note": "حداقل دو، حداکثر چهار.",
    },
    {
        "name": "{n,} n یا بیشتر",
        "pattern": r"\d{3,}",
        "positives": ["123", "12345"],
        "negatives": ["12"],
        "note": "حداقل سه رقم بدون سقف.",
    },
    {
        "name": "کمیت روی کاراکتر خاص",
        "pattern": r"a{2,3}",
        "positives": ["aa", "aaa"],
        "negatives": ["a", "b"],
        "note": "کمیت به کاراکتر قبل می‌چسبد.",
    },
    {
        "name": "{0} صفر بار = حذف",
        "pattern": r"xy{0}z",
        "positives": ["xz"],
        "negatives": ["xyz", "xyyz"],
        "note": "y{0} یعنی هیچ‌وقت.",
    },
    {
        "name": "کمیت روی کلاس",
        "pattern": r"[0-9a-f]{6}",
        "positives": ["a1b2c3", "1a2b3c"],
        "negatives": ["abc", "ABCDEF"],
        "note": "کلاس یک واحد است.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text) is not None


def match_info(pattern, text):
    m = re.search(pattern, text)
    if not m:
        return None
    return {"value": m.group(0), "length": len(m.group(0)), "index": m.start()}
