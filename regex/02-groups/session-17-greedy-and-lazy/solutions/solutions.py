"""پاسخ تمرین‌های جلسهٔ ۱۷."""

import re


def _text(value):
    return str(value) if value is not None else ""


def match_extent(value):
    greedy = re.search(r"<b>.*</b>", _text(value))
    lazy = re.search(r"<b>.*?</b>", _text(value))
    return {
        "greedy": greedy.group(0) if greedy else None,
        "lazy": lazy.group(0) if lazy else None,
    }


def first_quote(value):
    m = re.search(r'".*?"', _text(value))
    return m.group(0) if m else None


def first_digit(value):
    m = re.search(r"\d+?", _text(value))
    return m.group(0) if m else None


def lazy_range(value):
    m = re.search(r"a{2,4}?", _text(value))
    return m.group(0) if m else None
