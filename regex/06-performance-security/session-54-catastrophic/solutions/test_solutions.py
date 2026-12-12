"""تست پاسخ‌های جلسهٔ ۵۴."""

import re

from solutions import audit, compare, count_risky, suggest


def test_suggest():
    assert suggest("^a+$") == []
    assert len(suggest("^(a+)+$")) == 1
    assert len(suggest("^(a|aa)+$")) == 1


def test_audit():
    rows = audit(["^(a+)+$", "^a+$"])
    assert rows[0]["risky"] is True
    assert rows[1]["risky"] is False
    assert rows[0]["reasons"] == ["nested-quantifier"]


def test_count_risky():
    assert count_risky(["^(a+)+$", "^(a|aa)+$", "^a+$"]) == 2


def test_compare():
    rows = compare(re.compile(r"^(a+)+$"), re.compile(r"^a+$"), ["aaa", "aaab"])
    assert [row["same"] for row in rows] == [True, True]
    assert rows[0]["safe"] is True


def test_compare_failing_input():
    rows = compare(re.compile(r"^(a+)+$"), re.compile(r"^a+$"), ["a" * 16 + "b"])
    assert rows[0]["risky"] is False
    assert rows[0]["same"] is True


def test_audit_empty():
    assert audit([]) == []
