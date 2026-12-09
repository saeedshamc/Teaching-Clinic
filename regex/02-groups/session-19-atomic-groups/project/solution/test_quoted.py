"""تست‌های اعتبارسنج نقل‌قول."""

import pytest

from quoted import GREEDY, analyze, is_quoted, unquote


def test_is_quoted():
    assert is_quoted('"abc"') is True
    assert is_quoted('""') is True
    assert is_quoted('"a"b"') is False
    assert is_quoted("abc") is False


def test_unquote():
    assert unquote('"abc"') == "abc"
    assert unquote('""') == ""
    assert unquote('"a"b"') is None
    assert unquote(None) is None


def test_trim():
    assert unquote('  "abc"  ') == "abc"


def test_greedy_accepts_broken_quote():
    assert GREEDY.search('"a"b"') is not None
    assert is_quoted('"a"b"') is False


def test_analyze():
    assert analyze('"report"') == {"ok": True, "inner": "report", "length": 6}
    assert analyze("report") == {"ok": False, "inner": None, "length": 0}


def test_atomic_group_exists():
    import re

    m = re.search(r"^(?>(a+))b$", "aaab")
    assert m.group(1) == "aaa"
