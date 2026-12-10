"""معادل‌های پایتون برای مقایسه با java.util.regex."""

import re

CASES = [
    {"name": "گروه نام‌دار", "pattern": r"^(?P<area>\d{3})-(?P<num>\d{4})$", "positives": ["021-1234"], "negatives": ["21-1234"]},
    {"name": "ریشهٔ کلمه", "pattern": r"\bcat\b", "positives": ["a cat"], "negatives": ["concat"]},
    {"name": "تملک", "pattern": r"^a++b$", "positives": ["aaab"], "negatives": ["b"]},
    {"name": "lookbehind", "pattern": r"(?<=ab)c", "positives": ["abc"], "negatives": ["ac"]},
    {"name": "تاریخ با فاصله", "pattern": r"^(?P<year>\d{4})\s*-\s*(?P<month>\d{2})$", "positives": ["2026 - 12"], "negatives": ["2026-1"]},
    {"name": "رنگ هگزا", "pattern": r"#(?:[0-9a-f]{6})", "positives": ["#a1b2c3"], "negatives": ["#a1b2c"]},
]


def text(value):
    return str(value or "")


def replace_words(value):
    return re.sub(r"(?P<w>[a-z]+)", r"[\g<w>]", text(value))


def split_limit(value, limit):
    raw = text(value)
    if limit < 1:
        return [raw]
    return raw.split(",", limit - 1)


def quote_literal(value):
    return re.escape(text(value))
