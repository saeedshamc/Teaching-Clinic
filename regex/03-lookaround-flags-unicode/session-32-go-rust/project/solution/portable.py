"""پردازشگر متن قابل حمل: فقط ساخت‌های RE2-safe."""

import re


def text(value):
    return str(value or "")


def extract_years(value):
    return re.findall(r"\b\d{4}\b", text(value))


def split_csv(value):
    raw = text(value)
    return [] if raw == "" else raw.split(",")


def is_csv(value):
    return re.fullmatch(r"\w+(?:,\w+)*", text(value)) is not None


def is_bounded(value):
    return re.fullmatch(r"\d{1,10}", text(value)) is not None


def count_whole(value, word):
    raw = text(word)
    if not raw:
        return 0
    return len(re.findall(rf"\b{re.escape(raw)}\b", text(value)))


def first_word(value):
    m = re.search(r"[^\W\d_]+", text(value))
    return m.group(0) if m else None
