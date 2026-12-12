"""جلسهٔ ۵۳: هزینهٔ backtracking — اندازه‌گیری واقعی زمان اجرا."""

import re
import time

CASES = [
    {"name": "^a+$", "re": re.compile(r"^a+$"), "slow": False},
    {"name": "^(a+)+$", "re": re.compile(r"^(a+)+$"), "slow": True},
    {"name": "^a*a*$", "re": re.compile(r"^a*a*$"), "slow": True},
    {"name": "a+$ بدون لنگر", "re": re.compile(r"a+$"), "slow": False},
    {"name": "a.*a.*a.*b", "re": re.compile(r"a.*a.*a.*b"), "slow": False},
]


def time_it(fn, iterations=1):
    start = time.perf_counter()
    for _ in range(iterations):
        fn()
    return (time.perf_counter() - start) * 1000


def measure(pattern, text, iterations=1):
    return time_it(lambda: pattern.search(text), iterations)


def doubling_steps(pattern, build, sizes):
    return [{"size": size, "ms": round(measure(pattern, build(size)), 4)} for size in sizes]


def matches(pattern, values):
    return [pattern.search(value) is not None for value in values]
