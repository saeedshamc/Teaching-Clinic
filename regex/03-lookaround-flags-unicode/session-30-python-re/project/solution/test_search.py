"""تست پروژهٔ جلسهٔ ۳۰."""

from search import (
    fuzzy_contains,
    is_code,
    named_pairs,
    overlapping_spans,
    split_limited,
    words,
)


def test_named_pairs():
    assert named_pairs("a=1 x=2") == [
        {"key": "a", "value": "1"},
        {"key": "x", "value": "2"},
    ]
    assert named_pairs("a=") == []


def test_overlapping_spans():
    assert overlapping_spans("aaaa", "aa") == [(0, 2), (1, 3), (2, 4)]
    assert overlapping_spans("ab", "") == []


def test_words_uses_unicode_property():
    assert words("سلام abc 42") == ["سلام", "abc"]
    assert words("123") == []


def test_fuzzy_contains_one_error():
    assert fuzzy_contains("say hallo now", "hello") == {"match": "hallo", "span": (4, 9)}
    # فازی یک خطای درج هم می‌پذیرد، پس فاصله را جزء تطابق می‌گیرد.
    assert fuzzy_contains("say hello", "hello") == {"match": " hello", "span": (3, 9)}
    assert fuzzy_contains("say hello", "hello", 0) == {"match": "hello", "span": (4, 9)}


def test_fuzzy_contains_zero_errors():
    assert fuzzy_contains("say hallo", "hello", 0) is None
    assert fuzzy_contains("say hello", "hello", 0) == {"match": "hello", "span": (4, 9)}


def test_split_limited():
    assert split_limited("a,b;c", 1) == ["a", "b;c"]
    assert split_limited("a,b;c", 0) == ["a,b;c"]


def test_is_code():
    assert is_code("AB-123") is True
    assert is_code("AB-12") is False
