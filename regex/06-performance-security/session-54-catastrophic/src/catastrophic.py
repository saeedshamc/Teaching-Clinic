"""جلسهٔ ۵۴: backtracking فاجعه‌بار — الگوی خطرناک، اندازه و مرز عملی."""

import re
import time

CASES = {
    "nested": re.compile(r"^(a+)+$"),
    "alternation": re.compile(r"^(a|aa)+$"),
    "optional": re.compile(r"^(a?){2,}$"),
    "spaces": re.compile(r"^(\s+\S+)+$"),
    "safeNested": re.compile(r"^a+$"),
    "safeSpaces": re.compile(r"^\S+(?:\s+\S+)*$"),
}

NESTED_QUANT_RE = re.compile(r"\([^()]*[+*][^()]*\)[+*]")
OVERLAP_ALT_RE = re.compile(r"\((\w)\|\1\1\)")
DOT_STAR_RE = re.compile(r"\.\*.*\.\*")


def time_it(fn):
    start = time.perf_counter()
    value = fn()
    return value, (time.perf_counter() - start) * 1000


def measure(pattern, text):
    _value, ms = time_it(lambda: pattern.search(text))
    return ms


def curve(pattern, build, sizes):
    return [{"size": size, "ms": round(measure(pattern, build(size)), 3)} for size in sizes]


def has_nested_quantifier(source):
    return NESTED_QUANT_RE.search(str(source)) is not None


def has_overlapping_alternation(source):
    return OVERLAP_ALT_RE.search(str(source)) is not None


def has_dot_star_chain(source):
    return DOT_STAR_RE.search(str(source)) is not None


def risk(source):
    reasons = []
    if has_nested_quantifier(source):
        reasons.append("nested-quantifier")
    if has_overlapping_alternation(source):
        reasons.append("overlapping-alternation")
    if has_dot_star_chain(source):
        reasons.append("dot-star-chain")
    return {"risky": bool(reasons), "reasons": reasons}
