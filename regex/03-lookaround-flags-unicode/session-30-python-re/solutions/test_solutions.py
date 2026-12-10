"""تست پاسخ‌های جلسهٔ ۳۰."""

from solutions import (
    all_numbers,
    escape_input,
    extract_named,
    is_valid_code,
    match_or_search,
    overlapping_spans,
    replace_tags,
    split_limited,
)


def test_all_numbers():
    assert all_numbers("a1b22") == ["1", "22"]
    assert all_numbers("abc") == []


def test_is_valid_code():
    assert is_valid_code("AB-123") is True
    assert is_valid_code("ab-123") is False
    assert is_valid_code("AB-12") is False
    assert is_valid_code("AB-123x") is False


def test_extract_named():
    assert extract_named("2026-12-10") == {"year": "2026", "month": "12", "day": "10"}
    assert extract_named("2026-12") is None


def test_replace_tags():
    assert replace_tags("[b]hi[/b]") == "<b>hi</b>"
    assert replace_tags("none") == "none"


def test_split_limited():
    assert split_limited("a;b;c", 1) == ["a", "b;c"]
    assert split_limited("a;b;c", 0) == ["a;b;c"]


def test_escape_input():
    assert escape_input("a.b", "a.b") is True
    assert escape_input("a.b", "axb") is False


def test_match_or_search():
    assert match_or_search("ab12") == {"match": "ab", "search": "ab"}
    assert match_or_search("12ab") == {"match": None, "search": "ab"}


def test_overlapping_spans():
    assert overlapping_spans("aaaa", "aa") == [(0, 2), (1, 3), (2, 4)]
    assert overlapping_spans("abc", "") == []
