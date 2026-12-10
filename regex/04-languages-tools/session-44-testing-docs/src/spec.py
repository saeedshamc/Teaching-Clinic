"""جلسهٔ ۴۴: ماتریس تست و مستندسازی."""

import re

CASES = [
    {"name": "عدد", "pattern": r"^\d+$", "positives": ["123"], "negatives": ["12a", ""]},
    {"name": "واژهٔ cat", "pattern": r"\bcat\b", "positives": ["a cat"], "negatives": ["concat"]},
    {"name": "شمارهٔ تلفن", "pattern": r"^(?P<area>\d{3})-(?P<num>\d{4})$", "positives": ["021-1234"], "negatives": ["21-1234"]},
    {"name": "رنگ هگزا", "pattern": r"#[0-9a-f]{6}", "positives": ["#a1b2c3"], "negatives": ["#a1b2c"]},
    {"name": "تاریخ", "pattern": r"^\d{4}-\d{2}$", "positives": ["2026-12"], "negatives": ["2026-1"]},
]


def matches(pattern, value, flags=0):
    return re.search(pattern, str(value), flags) is not None


def run_case(item, flags=0):
    positives = [{"value": v, "ok": matches(item["pattern"], v, flags)} for v in item["positives"]]
    negatives = [{"value": v, "ok": not matches(item["pattern"], v, flags)} for v in item["negatives"]]
    failures = [
        *[f"مثبت شکست: {r['value']}" for r in positives if not r["ok"]],
        *[f"منفی شکست: {r['value']}" for r in negatives if not r["ok"]],
    ]
    return {"name": item["name"], "pattern": item["pattern"], "total": len(positives) + len(negatives), "failures": failures}


def run_matrix(cases, flags=0):
    results = [run_case(item, flags) for item in cases]
    total = sum(result["total"] for result in results)
    failed = sum(len(result["failures"]) for result in results)
    return {"results": results, "total": total, "failed": failed, "passed": total - failed}


def doc_row(item):
    example = item["positives"][0] if item["positives"] else ""
    negative = item["negatives"][0] if item["negatives"] else ""
    return f"| {item['name']} | `{item['pattern']}` | `{example}` | `{negative}` |"


def doc_table(cases):
    head = ["| نیاز | الگو | مثبت | منفی |", "|---|---|---|---|"]
    return "\n".join(head + [doc_row(item) for item in cases])


def legacy_patterns():
    return [
        {"old": "[0-9]", "new": r"\d", "reason": "کوتاه‌تر و روشن‌تر"},
        {"old": "(a+)+", "new": "a+", "reason": "بازگشت فاجعه‌بار"},
        {"old": ".*", "new": r"[^\n]*", "reason": "مرز روشن"},
    ]
