"""معادل‌های پایتون برای مقایسه با Go regexp."""

import re

CASES = [
    {"name": "شمارهٔ تلفن", "pattern": r"^(?P<area>\d{3})-(?P<num>\d{4})$", "positives": ["021-1234"], "negatives": ["21-1234"]},
    {"name": "واژه", "pattern": r"[a-z]+", "positives": ["ab 12"], "negatives": ["12"]},
    {"name": "کاما", "pattern": r",", "positives": ["a,b"], "negatives": ["ab"]},
    {"name": "lookbehind", "pattern": r"(?<=ab)c", "positives": ["abc"], "negatives": ["ac"]},
    {"name": "ریشهٔ کلمه", "pattern": r"\bcat\b", "positives": ["a cat"], "negatives": ["concat"]},
    {"name": "رنگ هگزا", "pattern": r"#(?:[0-9a-f]{6})", "positives": ["#a1b2c3"], "negatives": ["#a1b2c"]},
]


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
