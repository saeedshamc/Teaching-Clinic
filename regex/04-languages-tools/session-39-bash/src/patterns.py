"""معادل‌های پایتون برای ابزارهای خط فرمان."""

import re

CASES = [
    {"name": "خط کامل", "pattern": r"^(cat|dog)$", "positives": ["cat"], "negatives": ["concat"]},
    {"name": "عدد", "pattern": r"[0-9]+", "positives": ["a1b22"], "negatives": ["abc"]},
    {"name": "واژه", "pattern": r"\bcat\b", "positives": ["a cat"], "negatives": ["concat"]},
    {"name": "کاما", "pattern": r",", "positives": ["a,b"], "negatives": ["ab"]},
    {"name": "حرف بزرگ", "pattern": r"^[A-Z]", "positives": ["Cat"], "negatives": ["cat"]},
    {"name": "رنگ هگزا", "pattern": r"#[0-9a-f]{6}", "positives": ["#a1b2c3"], "negatives": ["#a1b2c"]},
]


def text(value):
    return str(value or "")


def numbers(value):
    return re.findall(r"[0-9]+", text(value))


def count_matches(value, pattern):
    return len(re.findall(pattern, text(value)))


def swap_pair(value):
    m = re.fullmatch(r"([a-z]+)-([0-9]+)", text(value))
    return f"{m.group(2)}-{m.group(1)}" if m else text(value)


def substitute_all(value, pattern, replacement):
    return re.sub(pattern, replacement, text(value))
