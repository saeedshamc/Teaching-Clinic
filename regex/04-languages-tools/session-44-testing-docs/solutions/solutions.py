"""پاسخ تمرین‌های جلسهٔ ۴۴."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from spec import CASES, doc_row, doc_table, legacy_patterns, run_case, run_matrix  # noqa: E402


def strict_matrix(cases, flags=0):
    matrix = run_matrix(cases, flags)
    return {**matrix, "ok": matrix["failed"] == 0}


def failing_cases(cases, flags=0):
    return [result for result in run_matrix(cases, flags)["results"] if result["failures"]]


def doc_for(name):
    for item in CASES:
        if item["name"] == name:
            return doc_row(item)
    return None
