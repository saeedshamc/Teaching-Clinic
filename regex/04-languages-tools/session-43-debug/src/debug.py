"""جلسهٔ ۴۳: دیباگ regex در پایتون."""

import re
import time


def compile_error(pattern, flags=0):
    try:
        re.compile(pattern, flags)
        return None
    except re.error as err:
        return type(err).__name__


def measure(fn):
    start = time.perf_counter()
    fn()
    return (time.perf_counter() - start) * 1000


def risk_score(pattern):
    src = str(pattern or "")
    score = 0
    if re.search(r"\([^)]*[+*]\)[+*]", src):
        score += 2
    if re.search(r"\(\.\*\)[+*]", src):
        score += 2
    if re.search(r"\[[^\]]*\][+*][+*]", src):
        score += 1
    if re.search(r"\([^)]*\|[^)]*\)[+*]", src):
        score += 1
    return score


def linear_check(value):
    return re.fullmatch(r"a+", str(value or "")) is not None


def risky_check(value):
    return re.fullmatch(r"(a+)+", str(value or "")) is not None


def diagnose(pattern):
    return {
        "pattern": pattern,
        "error": compile_error(pattern),
        "flatten": re.search(r"\([^)]*[+*]\)[+*]", str(pattern or "")) is not None,
        "alternatives": "|" in str(pattern or ""),
        "risk": risk_score(pattern),
    }
