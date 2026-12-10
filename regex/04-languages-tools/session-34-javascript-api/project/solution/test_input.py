"""تست پروژهٔ جلسهٔ ۳۴."""

from input import (
    all_numbers,
    group_spans,
    mask_digits,
    parse_phone,
    safe_match,
    split_head,
    word_positions,
)


def test_parse_phone():
    assert parse_phone("021-1234") == {"area": "021", "num": "1234"}
    assert parse_phone("21-1234") is None


def test_all_numbers():
    assert all_numbers("a1b22") == ["1", "22"]
    assert all_numbers("abc") == []


def test_mask_digits():
    assert mask_digits("a1b22") == "a#b##"
    assert mask_digits("abc") == "abc"


def test_safe_match():
    assert safe_match("a.b", "a.b") is True
    assert safe_match("a.b", "axb") is False
    assert safe_match("a+b", "a+b") is True


def test_split_head():
    assert split_head("a,b,c", 2) == ["a", "b,c"]
    assert split_head("a", 3) == ["a"]


def test_word_positions():
    assert word_positions("ab 12 cd") == [
        {"text": "ab", "index": 0},
        {"text": "cd", "index": 6},
    ]


def test_group_spans():
    assert group_spans("ab-12") == {"word": [0, 2], "num": [3, 5]}
    assert group_spans("nope") is None
