"""پاسخ پروژهٔ جلسهٔ ۱: بازرس متن."""

from pathlib import Path
import re

RULES = [
    {"label": "تاریخ میلادی", "source": r"\d\d\d\d-\d\d-\d\d", "flags": re.MULTILINE},
    {"label": "خط ERROR", "source": r"^ERROR", "flags": re.MULTILINE},
    {"label": "کد محصول", "source": r"PRD-\d\d\d", "flags": 0},
]


def inspect(text, rules=RULES):
    """برای هر قاعده تعداد، موقعیت اولین match و نمونهٔ آن را برمی‌گرداند."""
    results = []
    for rule in rules:
        found = list(re.finditer(rule["source"], text, rule["flags"]))
        first = found[0] if found else None
        results.append(
            {
                "label": rule["label"],
                "count": len(found),
                "firstIndex": first.start() if first else -1,
                "sample": first.group(0)[:30] if first else None,
            }
        )
    return results


def format_report(text, results):
    lines = text.split("\n")
    out = ["=== گزارش بازرس متن ===", f"متن: {len(text)} نویسه، {len(lines)} خط"]
    for i, r in enumerate(results, start=1):
        if r["count"] == 0:
            out.append(f"[{i}] {r['label']} | بدون match")
            continue
        out.append(
            f"[{i}] {r['label']} | {r['count']} match | "
            f"اولین موقعیت: {r['firstIndex']} | نمونه: {r['sample']!r}"
        )
    return "\n".join(out)


if __name__ == "__main__":
    text = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")
    print(format_report(text, inspect(text)))
