"""جلسهٔ ۴۹: رمز عبور — قواعد جدا با lookahead و مرز سیاست امنیتی."""

import re

MIN = 8
MAX = 64

RULES = [
    ("length", re.compile(r"^[\s\S]{8,64}\Z")),
    ("lower", re.compile(r"[a-z]")),
    ("upper", re.compile(r"[A-Z]")),
    ("digit", re.compile(r"[0-9]")),
    ("symbol", re.compile(r"[^A-Za-z0-9\s]")),
    ("noSpace", re.compile(r"^\S*\Z")),
]

STRONG_RE = re.compile(
    r"^(?=[\s\S]*[a-z])(?=[\s\S]*[A-Z])(?=[\s\S]*[0-9])(?=[\s\S]*[^A-Za-z0-9\s])[\s\S]{8,64}\Z"
)
REPEAT_RE = re.compile(r"(.)\1{2,}")
SPACE_RE = re.compile(r"\s")


def text(value):
    return str(value or "")


def missing_rules(value):
    raw = text(value)
    return [name for name, pattern in RULES if pattern.search(raw) is None]


def is_valid(value):
    return not missing_rules(value)


def is_strong(value):
    return STRONG_RE.match(text(value)) is not None


def score(value):
    raw = text(value)
    if len(raw) < MIN:
        return 0
    return sum(1 for _name, pattern in RULES[1:] if pattern.search(raw))


def has_repeats(value):
    return REPEAT_RE.search(text(value)) is not None


def has_space(value):
    return SPACE_RE.search(text(value)) is not None


def mask(value):
    raw = text(value)
    if not raw:
        return ""
    if len(raw) == 1:
        return "*"
    return raw[0] + "*" * (len(raw) - 2) + raw[-1]
