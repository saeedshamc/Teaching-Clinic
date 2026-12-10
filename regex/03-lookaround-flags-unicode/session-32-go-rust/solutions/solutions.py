"""پاسخ تمرین‌های جلسهٔ ۳۲ (سازگار با RE2)."""

import re


def text(value):
    return str(value or "")


def is_arabic_word(value):
    return re.fullmatch(r"[\u0621-\u06FF]+", text(value)) is not None


def parse_year(value):
    m = re.fullmatch(r"(\d{4})", text(value))
    return m.group(1) if m else None


def is_cat(value):
    return re.fullmatch(r"cat", text(value)) is not None


def is_csv(value):
    return re.fullmatch(r"\w+(?:,\w+)*", text(value)) is not None


def is_bounded_number(value):
    return re.fullmatch(r"\d{1,10}", text(value)) is not None


def cat_not_s(value):
    return re.fullmatch(r"cat(?:[^s]|$)", text(value)) is not None


def count_word(value, word):
    raw = text(word)
    if not raw:
        return 0
    return len(re.findall(rf"\b{re.escape(raw)}\b", text(value)))


def first_unicode_word(value):
    m = re.search(r"[^\W\d_]+", text(value))
    return m.group(0) if m else None
