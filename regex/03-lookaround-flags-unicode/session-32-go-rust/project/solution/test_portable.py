"""تست پروژهٔ جلسهٔ ۳۲."""

from portable import (
    count_whole,
    extract_years,
    first_word,
    is_bounded,
    is_csv,
    split_csv,
)


def test_extract_years():
    assert extract_years("in 2026 and 1999") == ["2026", "1999"]
    assert extract_years("20260") == []


def test_split_csv():
    assert split_csv("a,b") == ["a", "b"]
    assert split_csv("") == []


def test_is_csv():
    assert is_csv("a,b") is True
    assert is_csv("a,") is False


def test_is_bounded():
    assert is_bounded("1234567890") is True
    assert is_bounded("12345678901") is False


def test_count_whole():
    assert count_whole("cat scatter cat", "cat") == 2
    assert count_whole("a.b a.b", "a.b") == 2
    assert count_whole("cat", "") == 0


def test_first_word():
    assert first_word("12 سلام abc") == "سلام"
    assert first_word("123") is None
