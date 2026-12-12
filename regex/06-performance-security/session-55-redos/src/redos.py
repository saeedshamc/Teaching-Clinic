"""جلسهٔ ۵۵: ReDoS و دفاع — سقف ورودی، بودجهٔ زمان و الگوی امن."""

import re
import time

MAX_INPUT = 512
BUDGET_MS = 50

NESTED_QUANT_RE = re.compile(r"\([^()]*[+*][^()]*\)[+*]")
UNSAFE_SAMPLES = [
    {"name": "تلفن ساده", "source": r"^\d{3}-\d{4}$", "risky": False},
    {"name": "کمیت‌سنج تودرتو", "source": r"^(a+)+$", "risky": True},
    {"name": "فاصله تکراری", "source": r"^(\s+\S+)+$", "risky": True},
]


def text(value):
    return str(value or "")


def looks_risky(source):
    return NESTED_QUANT_RE.search(text(source)) is not None


def guard_input(value, limit=MAX_INPUT):
    raw = text(value)
    if raw == "":
        return {"allowed": False, "reason": "empty"}
    if len(raw) > limit:
        return {"allowed": False, "reason": "too-long"}
    return {"allowed": True, "reason": ""}


def safe_match(pattern, value, limit=MAX_INPUT, budget_ms=BUDGET_MS):
    check = guard_input(value, limit)
    if not check["allowed"]:
        return {"matched": False, "ms": 0, "blocked": True, "reason": check["reason"]}
    start = time.perf_counter()
    matched = pattern.search(text(value)) is not None
    ms = (time.perf_counter() - start) * 1000
    over = ms > budget_ms
    return {
        "matched": matched,
        "ms": round(ms, 4),
        "blocked": over,
        "reason": "over-budget" if over else "",
    }


def attack_inputs(size):
    return ["a" * size + "b", "a " * (size // 2) + "!", '"' + "a" * size]


def defense_report(pattern, inputs):
    rows = []
    for value in inputs:
        row = {"length": len(value)}
        row.update(safe_match(pattern, value))
        rows.append(row)
    return rows


def verdict(results):
    for row in results:
        if row["reason"] in ("over-budget", "too-long") or row["blocked"]:
            return "blocked"
    return "safe"
