"""گزارش‌ساز لاگ با API پایتون."""

import re

DATE = re.compile(r"^(?P<year>\d{4})\s*-\s*(?P<month>\d{2})$")
NUMBER = re.compile(r"\d+")


def text(value):
    return str(value or "")


def parse_date(value):
    m = DATE.fullmatch(text(value))
    return m.groupdict() if m else None


def mask_numbers(value):
    result, count = NUMBER.subn("#", text(value))
    return {"text": result, "count": count}


def words_with_spans(value):
    return [[m.group(0), list(m.span())] for m in re.finditer(r"[A-Za-z]+", text(value))]


def split_numbers(value):
    return NUMBER.split(text(value))


def bracket_first_word(value):
    return re.sub(r"(?P<word>[A-Za-z]+)", r"[\g<word>]", text(value), count=1)


def find_in_window(value, start, end):
    m = NUMBER.search(text(value), start, end)
    return m.group(0) if m else None
