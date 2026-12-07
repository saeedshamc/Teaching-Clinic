"""تست پاسخ‌های جلسهٔ ۲."""

import re

from solutions import (
    DATE_PATTERN,
    DATE_PATTERN_PLUS,
    check_environment,
    is_node_new_enough,
    parse_version,
    version_at_least,
)


def test_exercise_3_exact_date_pattern():
    assert re.search(DATE_PATTERN, "2026-12-07")
    assert re.search(DATE_PATTERN, "26-1-7") is None
    assert re.search(DATE_PATTERN_PLUS, "123-4-56")
    assert re.search(DATE_PATTERN, "123-4-56") is None


def test_exercise_4_enough_version():
    assert is_node_new_enough("v20.11.1") == {"ok": True, "reason": ""}
    assert is_node_new_enough("18.0.0") == {"ok": True, "reason": ""}
    assert is_node_new_enough("v16.20.2")["ok"] is False
    assert is_node_new_enough("v16.20.2")["reason"] == "حداقل 18.0.0 لازم است"


def test_exercise_4_invalid_input():
    assert is_node_new_enough("نامعتبر") == {"ok": False, "reason": "نسخه قابل خواندن نیست"}


def test_exercise_4_short_version():
    assert version_at_least("18", "18.0.0")
    assert not version_at_least("17.99.99", "18.0.0")
    assert parse_version("v1.2") == [1, 2]


def test_exercise_8_missing_tools():
    assert check_environment({"node": "x", "python": "y", "git": "z"}) == []
    assert check_environment({"node": "x"}) == ["python نصب نیست", "git نصب نیست"]
