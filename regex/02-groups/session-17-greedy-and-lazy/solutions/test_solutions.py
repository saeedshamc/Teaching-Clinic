"""تست پاسخ‌های جلسهٔ ۱۷."""

import re

from solutions import first_digit, first_quote, lazy_range, match_extent


def test_extent():
    assert match_extent("<b>a</b><b>b</b>") == {
        "greedy": "<b>a</b><b>b</b>",
        "lazy": "<b>a</b>",
    }


def test_first_quote():
    assert first_quote('"a" and "b"') == '"a"'
    assert first_quote("no quotes") is None


def test_first_digit():
    assert first_digit("12345") == "1"
    assert first_digit("abc") is None


def test_lazy_range():
    assert lazy_range("aaaaa") == "aa"
    assert lazy_range("a") is None


def test_lazy_with_anchor():
    assert re.search(r"^\d+?$", "12345").group(0) == "12345"
