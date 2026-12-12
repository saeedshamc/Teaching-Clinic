"""تست پاسخ‌های جلسهٔ ۵۳."""

import re

from solutions import growth_ratio, is_anchored, is_superlinear, measure_all, safe_test, worst_case


def test_measure_all():
    rows = measure_all([re.compile(r"^a+$"), re.compile(r"^b+$")], "aaa")
    assert [row["matched"] for row in rows] == [True, False]
    assert all(isinstance(row["ms"], float) for row in rows)


def test_is_anchored():
    assert is_anchored(re.compile(r"^a")) is True
    assert is_anchored(re.compile(r"a")) is False


def test_growth():
    assert growth_ratio([{"ms": 1}, {"ms": 10}]) == 10
    assert is_superlinear([{"ms": 1}, {"ms": 10}]) is True
    assert is_superlinear([{"ms": 1}, {"ms": 2}]) is False


def test_safe_test():
    result = safe_test(re.compile(r"^a+$"), "aaa")
    assert result["matched"] is True
    assert result["overBudget"] is False


def test_worst_case():
    worst = worst_case(re.compile(r"^a+$"), lambda n: "a" * n + "b", [2, 4, 8])
    assert worst["size"] >= 2


def test_flag():
    assert measure_all([re.compile(r"^A+$", re.I)], "aaa")[0]["matched"] is True
