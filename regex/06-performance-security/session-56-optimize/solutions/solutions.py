"""پاسخ تمرین‌های جلسهٔ ۵۶."""

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from optimize import measure, same_result  # noqa: E402

SINGLE_ALT_RE = re.compile(r"\((?:[a-z](\|[a-z])+)\)")
CAPTURE_RE = re.compile(r"\((?!\?)")


def suggestions(source):
    raw = str(source)
    notes = []
    if SINGLE_ALT_RE.search(raw):
        notes.append("alternation تک‌نویسه را با کلاس کاراکتر بنویس")
    if CAPTURE_RE.search(raw):
        notes.append("گروه بی‌نام را اگر لازم نیست non-capturing کن")
    if "(?<" in raw or "(?P<" in raw:
        notes.append("گروه نام‌دار هزینهٔ نام دارد؛ فقط اگر لازم است")
    if ".*?" in raw:
        notes.append("نقطه‌ستارهٔ تنبل را با کلاس محدود جایگزین کن")
    if not raw.startswith("^"):
        notes.append("برای اعتبارسنجی، لنگر ابتدا بگذار")
    return notes


def speedup(slow, fast, text, iterations=2000):
    slow_ms = measure(slow, text, iterations)
    fast_ms = measure(fast, text, iterations)
    return {
        "same": same_result(slow, fast, [text]),
        "slowMs": slow_ms,
        "fastMs": fast_ms,
        "ratio": float("inf") if fast_ms == 0 else round(slow_ms / fast_ms, 2),
    }


def fastest(candidates, text):
    best = None
    for pattern in candidates:
        ms = measure(pattern, text, 500)
        if best is None or ms < best["ms"]:
            best = {"pattern": pattern, "ms": ms}
    return best


def anchored_validation(source):
    raw = str(source)
    if raw.startswith("^"):
        return raw
    return f"^(?:{raw})$"
