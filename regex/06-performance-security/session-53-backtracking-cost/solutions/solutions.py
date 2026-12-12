"""پاسخ تمرین‌های جلسهٔ ۵۳."""

import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from backtracking import measure  # noqa: E402


def measure_all(patterns, text, iterations=1):
    rows = []
    for pattern in patterns:
        rows.append(
            {
                "source": pattern.pattern,
                "matched": pattern.search(text) is not None,
                "ms": round(measure(pattern, text, iterations), 4),
            }
        )
    return rows


def is_anchored(pattern):
    return pattern.pattern.startswith("^") or pattern.pattern.startswith(r"\A")


def growth_ratio(samples):
    if len(samples) < 2:
        return 0
    first = samples[0]["ms"] or 0.0001
    return round(samples[-1]["ms"] / first, 2)


def is_superlinear(samples, threshold=8):
    return growth_ratio(samples) >= threshold


def safe_test(pattern, text, budget_ms=50):
    start = time.perf_counter()
    matched = pattern.search(text) is not None
    elapsed = (time.perf_counter() - start) * 1000
    return {"matched": matched, "elapsed": elapsed, "overBudget": elapsed > budget_ms}


def worst_case(pattern, build, sizes):
    worst = {"size": 0, "ms": 0}
    for size in sizes:
        ms = measure(pattern, build(size), 1)
        if ms > worst["ms"]:
            worst = {"size": size, "ms": round(ms, 4)}
    return worst
