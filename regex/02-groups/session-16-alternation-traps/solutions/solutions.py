"""پاسخ تمرین‌های جلسهٔ ۱۶."""

import re


def _text(value):
    return str(value).strip() if value is not None else ""


def match_extent(value):
    short_first = re.search(r"a|ab", _text(value))
    long_first = re.search(r"ab|a", _text(value))
    return {
        "shortFirst": short_first.group(0) if short_first else None,
        "longFirst": long_first.group(0) if long_first else None,
    }


def is_word_only(value):
    return re.search(r"^\b(?:cat|dog)\b$", _text(value)) is not None


def escape_literal(text):
    return re.sub(r"([.*+?^${}()|\[\]\\])", r"\\\1", str(text))


def replace_longest_first(text, mapping):
    keys = sorted(mapping, key=len, reverse=True)
    if not keys:
        return str(text or "")

    pattern = "|".join(escape_literal(key) for key in keys)
    return re.sub(pattern, lambda m: mapping[m.group(0)], str(text or ""))
