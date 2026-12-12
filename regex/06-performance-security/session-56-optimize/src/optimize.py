"""جلسهٔ ۵۶: بهینه‌سازی — همان نتیجه با الگوی سریع‌تر و خوانا‌تر."""

import re
import time

PAIRS = [
    {
        "name": "گروه بی‌نام",
        "slow": re.compile(r"^(\w+)$"),
        "fast": re.compile(r"^\w+$"),
        "input": "abcdefghij",
    },
    {
        "name": "نقطه‌ستارهٔ تنبل",
        "slow": re.compile(r"<.*?>"),
        "fast": re.compile(r"<[^>]*>"),
        "input": "<a>" + "x" * 200 + "<b>",
    },
    {
        "name": "alternation تک‌نویسه",
        "slow": re.compile(r"(a|b|c|d|e|f)"),
        "fast": re.compile(r"[a-f]"),
        "input": "zzzzf",
    },
    {
        "name": "بدون لنگر",
        "slow": re.compile(r"needle"),
        "fast": re.compile(r"^needle"),
        "input": "x" * 2000 + "haystack",
    },
    {
        "name": "کمیت‌سنج باز",
        "slow": re.compile(r"^.*@"),
        "fast": re.compile(r"^[^@]*@"),
        "input": "a" * 200 + "@",
    },
]


def time_it(fn, iterations=2000):
    start = time.perf_counter()
    for _ in range(iterations):
        fn()
    return (time.perf_counter() - start) * 1000


def measure(pattern, text, iterations=2000):
    return round(time_it(lambda: pattern.search(text), iterations) / iterations, 5)


def compare(pair, iterations=2000):
    slow_ms = measure(pair["slow"], pair["input"], iterations)
    fast_ms = measure(pair["fast"], pair["input"], iterations)
    speedup = float("inf") if fast_ms == 0 else round(slow_ms / fast_ms, 2)
    return {
        "name": pair["name"],
        "slowMs": slow_ms,
        "fastMs": fast_ms,
        "speedup": speedup,
        "same": (pair["slow"].search(pair["input"]) is not None)
        == (pair["fast"].search(pair["input"]) is not None),
    }


def same_result(slow, fast, inputs):
    return all((slow.search(value) is not None) == (fast.search(value) is not None) for value in inputs)


def table(pairs):
    return [compare(pair) for pair in pairs]
