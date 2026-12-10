"""تست پاسخ‌های جلسهٔ ۴۴."""

from solutions import doc_for, doc_table, failing_cases, legacy_patterns, run_matrix, strict_matrix
from spec import CASES


def test_strict_matrix():
    result = strict_matrix(CASES)
    assert result["ok"] is True
    assert result["failed"] == 0


def test_failing_cases_empty():
    assert failing_cases(CASES) == []


def test_failing_cases_one():
    broken = [{"name": "x", "pattern": r"^\d+$", "positives": ["a"], "negatives": ["1"]}]
    failing = failing_cases(broken)
    assert len(failing) == 1
    assert len(failing[0]["failures"]) == 2


def test_doc_for():
    assert doc_for("عدد") == "| عدد | `^\\d+$` | `123` | `12a` |"
    assert doc_for("ناموجود") is None


def test_doc_table():
    assert len(doc_table(CASES).split("\n")) == 2 + len(CASES)


def test_legacy():
    assert legacy_patterns()[1]["new"] == "a+"


def test_run_matrix_with_flag():
    import re

    assert run_matrix([{"name": "i", "pattern": "^cat$", "positives": ["Cat"], "negatives": []}], re.I)["failed"] == 0
