"""پاسخ تمرین‌های جلسهٔ ۲۹."""

import re


def text(value):
    return str(value or "")


def all_numbers(value):
    return re.findall(r"\d+", text(value))


def count_matches(value, pattern):
    return len(re.findall(pattern, text(value)))


def titles(markdown):
    return re.findall(r"^[ \t]*#+[ \t]*(.+)$", text(markdown), re.M)


def replace_all(value, needle, replacement):
    raw = text(needle)
    if not raw:
        return text(value)
    return re.sub(re.escape(raw), lambda _m: text(replacement), text(value))


def split_keep(value, separator):
    raw = text(separator)
    if not raw:
        return [text(value)]
    return re.split(rf"({raw})", text(value))


def collapse_spaces(value):
    return re.sub(r"\s+", " ", text(value)).strip()


def line_words(value):
    return re.findall(r"^\s*(\w+)", text(value), re.M)


def mask_digits(value):
    return re.sub(r"\d", "#", text(value))
