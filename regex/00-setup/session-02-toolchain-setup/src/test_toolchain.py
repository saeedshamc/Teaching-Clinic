"""تست ابزارهای جلسهٔ ۲."""

import re

from toolchain import FIRST_PATTERN, build_report, parse_version, version_at_least


def test_parse_version():
    assert parse_version("v24.20.0") == [24, 20, 0]
    assert parse_version("3.14.2") == [3, 14, 2]
    assert parse_version("git version 2.47.1.windows.1") == [2, 47, 1]
    assert parse_version("نامعتبر") == []


def test_version_at_least():
    assert version_at_least("v24.20.0", "18.0.0")
    assert not version_at_least("v16.20.2", "18.0.0")
    assert version_at_least("3.14.2", "3.8.0")
    assert not version_at_least("3.7.9", "3.8.0")
    assert version_at_least("2.47.1", "2.30.0")
    assert not version_at_least("1.9.0", "2.0.0")
    assert version_at_least("18.0.0", "18.0.0")


def test_report_all_ready():
    text, failed = build_report(
        {"node": "v24.20.0", "python": "3.14.2", "git": "git version 2.47.1"}
    )
    assert failed == 0
    assert "node: v24.20.0 ✓" in text
    assert "python: 3.14.2 ✓" in text
    assert "git: git version 2.47.1 ✓" in text
    assert "همه‌چیز آماده است" in text


def test_report_missing_tool():
    text, failed = build_report({"node": "v24.20.0", "git": "git version 2.47.1"})
    assert failed == 1
    assert "python: نصب نشده یا در PATH نیست ✗" in text


def test_report_old_version():
    text, failed = build_report(
        {"node": "v14.0.0", "python": "3.14.2", "git": "git version 2.47.1"}
    )
    assert failed == 1
    assert "حداقل 18.0.0" in text


def test_first_pattern():
    assert re.search(FIRST_PATTERN, "2026-12-07")
    assert re.search(FIRST_PATTERN, "2026/12/07") is None
