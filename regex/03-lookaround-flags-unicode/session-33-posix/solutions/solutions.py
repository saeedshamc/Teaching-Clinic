"""پاسخ تمرین‌های جلسهٔ ۳۳."""

import re


def text(value):
    return str(value or "")


def is_digits(value):
    return re.fullmatch(r"[0-9]+", text(value)) is not None


def is_identifier(value):
    return re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", text(value)) is not None


def is_pet(value):
    return re.fullmatch(r"(cat|dog)", text(value)) is not None


def is_repeated_ab(value):
    return re.fullmatch(r"(ab)+", text(value)) is not None


def is_color(value):
    return re.fullmatch(r"colou?r", text(value)) is not None


def is_year(value):
    return re.fullmatch(r"[0-9]{2,4}", text(value)) is not None


def remove_digits(value):
    return re.sub(r"[0-9]", "", text(value))


def second_field(value):
    parts = text(value).split(",")
    return parts[1] if len(parts) > 1 else None


def filter_lines(value, pattern):
    regex = re.compile(pattern)
    return [line for line in text(value).splitlines() if regex.search(line)]
