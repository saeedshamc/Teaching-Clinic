"""پاسخ تمرین‌های جلسهٔ ۱۵."""

import re

COLOR = re.compile(r"^(?:red|green|blue)$", re.I)
ANIMAL = re.compile(r"^(cat|dog)$")


def _text(value):
    return str(value).strip() if value is not None else ""


def is_animal(value):
    return ANIMAL.search(_text(value)) is not None


def is_fixed_words(value):
    return re.search(r"^(?:abc|def)$", _text(value)) is not None


def is_color(value):
    return COLOR.search(_text(value)) is not None


def match_extent(value):
    """با لنگر، backtracking شاخهٔ بلند را هم امتحان می‌کند؛ بدون لنگر، شاخهٔ اول برنده است."""
    short_first = re.search(r"a|ab", _text(value))
    long_first = re.search(r"ab|a", _text(value))
    return {
        "shortFirst": short_first.group(0) if short_first else None,
        "longFirst": long_first.group(0) if long_first else None,
    }
