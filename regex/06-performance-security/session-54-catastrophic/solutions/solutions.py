"""پاسخ تمرین‌های جلسهٔ ۵۴."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from catastrophic import measure, risk  # noqa: E402

SUGGESTIONS = {
    "nested-quantifier": "کمیت‌سنج تودرتو را باز کن: (a+)+ → a+",
    "overlapping-alternation": "شاخه‌های هم‌پوشان را یکی کن: (a|aa)+ → a+",
    "dot-star-chain": "نقطه‌ستاره را محدود کن: .*b.*c → [^b]*b[^c]*c",
}


def suggest(source):
    return [SUGGESTIONS[reason] for reason in risk(source)["reasons"] if reason in SUGGESTIONS]


def audit(sources):
    rows = []
    for source in sources:
        result = risk(source)
        rows.append(
            {
                "source": source,
                "risky": result["risky"],
                "reasons": result["reasons"],
                "suggestions": suggest(source),
            }
        )
    return rows


def count_risky(sources):
    return sum(1 for row in audit(sources) if row["risky"])


def compare(pattern, safe_pattern, inputs):
    rows = []
    for text in inputs:
        risky_hit = pattern.search(text) is not None
        safe_hit = safe_pattern.search(text) is not None
        rows.append(
            {
                "input": text,
                "risky": risky_hit,
                "safe": safe_hit,
                "same": risky_hit == safe_hit,
                "riskyMs": round(measure(pattern, text), 3),
                "safeMs": round(measure(safe_pattern, text), 3),
            }
        )
    return rows
