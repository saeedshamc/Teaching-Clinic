"""پاسخ تمرین‌های جلسهٔ ۳۷."""

import re


def text(value):
    return str(value or "")


def phone_parts(value):
    m = re.fullmatch(r"(?P<area>\d{3})-(?P<num>\d{4})", text(value))
    return m.groupdict() if m else None


def replace_words(value):
    return re.sub(r"(?P<w>[a-z]+)", r"[\g<w>]", text(value))


def split_limit(value, limit):
    raw = text(value)
    if limit < 1:
        return [raw]
    return raw.split(",", limit - 1)


def quote_literal(value):
    return re.escape(text(value))


def has_ascii_digit(value):
    return re.search(r"\d", text(value)) is not None
