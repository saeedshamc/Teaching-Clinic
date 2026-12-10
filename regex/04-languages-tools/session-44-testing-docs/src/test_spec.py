"""تست ماتریس جلسهٔ ۴۴."""

import re

from spec import CASES, doc_row, doc_table, legacy_patterns, run_case, run_matrix


def test_five_cases():
    assert len(CASES) == 5


def test_matrix_passes():
    matrix = run_matrix(CASES)
    assert matrix["failed"] == 0
    assert matrix["total"] == 11
    assert matrix["passed"] == matrix["total"]


def test_broken_case_detected():
    broken = {"name": "خراب", "pattern": r"^\d+$", "positives": ["12a"], "negatives": ["1"]}
    result = run_case(broken)
    assert result["failures"] == ["مثبت شکست: 12a", "منفی شکست: 1"]
    assert result["total"] == 2


def test_doc_row():
    assert doc_row(CASES[0]) == "| عدد | `^\\d+$` | `123` | `12a` |"


def test_doc_table():
    table = doc_table(CASES)
    assert table.startswith("| نیاز | الگو | مثبت | منفی |")
    assert len(table.split("\n")) == 2 + len(CASES)


def test_legacy():
    rows = legacy_patterns()
    assert len(rows) == 3
    assert rows[1]["new"] == "a+"


def test_flags_in_matrix():
    matrix = run_matrix([{"name": "i", "pattern": "^cat$", "positives": ["Cat"], "negatives": ["dog"]}], re.I)
    assert matrix["failed"] == 0
