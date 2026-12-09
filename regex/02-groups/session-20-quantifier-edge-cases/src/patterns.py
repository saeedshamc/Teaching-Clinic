"""الگوهای جلسهٔ ۲۰: حالت‌های حدی کمیت‌سنج."""

import re

CASES = [
    {
        "name": "صفر تکرار",
        "pattern": r"^a{0}$",
        "flags": 0,
        "positives": [""],
        "negatives": ["a"],
        "note": "a{0} یعنی «هیچ‌وقت a»؛ فقط رشتهٔ خالی را می‌گیرد.",
    },
    {
        "name": "صفر تا دو رقم",
        "pattern": r"^\d{0,2}$",
        "flags": 0,
        "positives": ["", "7", "42"],
        "negatives": ["123", "4a"],
        "note": "حد پایین صفر یعنی بخش اختیاری؛ سه رقم رد می‌شود.",
    },
    {
        "name": "دست‌کم دو",
        "pattern": r"^a{2,}$",
        "flags": 0,
        "positives": ["aa", "aaaa"],
        "negatives": ["a", ""],
        "note": "حد بالا حذف شده است؛ بالا بی‌نهایت است.",
    },
    {
        "name": "گروه صفر تا دو بار",
        "pattern": r"^(?:ab){0,2}$",
        "flags": 0,
        "positives": ["", "ab", "abab"],
        "negatives": ["ababab", "aba"],
        "note": "کمیت روی کل گروه کار می‌کند، نه روی یک کاراکتر.",
    },
    {
        "name": "تکرار تودرتو با تهی",
        "pattern": r"^(?:a?)*$",
        "flags": 0,
        "positives": ["", "a", "aaa"],
        "negatives": ["b"],
        "note": "گروه می‌تواند تهی باشد؛ موتور از حلقهٔ تهی جلوگیری می‌کند.",
    },
    {
        "name": "تکرار lookahead",
        "pattern": r"^(?:(?=a))*a$",
        "flags": 0,
        "positives": ["a"],
        "negatives": ["", "aa"],
        "note": "(?=a) عرض صفر دارد؛ تکرارش رشته را جلو نمی‌برد.",
    },
    {
        "name": "تنبل با لنگر",
        "pattern": r"^a{0,2}?$",
        "flags": 0,
        "positives": ["", "a", "aa"],
        "negatives": ["aaa"],
        "note": "با ^ و $ تنبلی تفاوتی در نتیجه ندارد؛ فقط ترتیب تلاش عوض می‌شود.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def first_match(pattern, text):
    m = re.search(pattern, text)
    return m.group(0) if m else None


def compile_error(pattern):
    try:
        re.compile(pattern)
        return None
    except re.error as error:
        return str(error)
