"""پاسخ تمرین‌های جلسهٔ ۳۸."""

import re


def text(value):
    return str(value or "")


def find_all(value, pattern):
    return re.findall(pattern, text(value))


def double_digits(value):
    return re.sub(r"\d", lambda m: m.group(0) * 2, text(value))


def bracket_words(value):
    return re.sub(r"(?P<w>[a-z]+)", r"[\g<w>]", text(value))


def split_limit(value, limit):
    raw = text(value)
    if limit < 1:
        return [raw]
    return raw.split(",", limit - 1)


def engine_limits():
    results = {}
    for name, pattern in (("lookahead", r"a(?=b)"), ("backreference", r"(a)\1")):
        try:
            re.compile(pattern)
            results[name] = "accepted"
        except re.error:
            results[name] = "rejected"
    return results
