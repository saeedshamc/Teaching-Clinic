"""تست پاسخ‌های جلسهٔ ۳۴."""

import re

from solutions import (
    all_words,
    double_digits,
    first_index,
    group_spans,
    mask_digits,
    phone_parts,
    safe_pattern,
    split_head,
)


def test_first_index():
    assert first_index("ab12", r"\d+") == 2
    assert first_index("ab", r"\d") is None


def test_all_words():
    assert all_words("ab 12 cd") == [
        {"text": "ab", "index": 0},
        {"text": "cd", "index": 6},
    ]
    assert all_words("12") == []


def test_phone_parts():
    assert phone_parts("021-1234") == {"area": "021", "num": "1234"}
    assert phone_parts("21-1234") is None


def test_double_digits():
    assert double_digits("a1b2") == "a2b4"
    assert double_digits("abc") == "abc"


def test_split_head():
    assert split_head("a,b,c", 2) == ["a", "b,c"]
    assert split_head("a,b,c", 1) == ["a,b,c"]
    assert split_head("a", 5) == ["a"]


def test_safe_pattern():
    assert safe_pattern("a.b") is True
    assert safe_pattern("a+b(c)") is True
    assert re.fullmatch(re.escape("a.b"), "axb") is None


def test_group_spans():
    assert group_spans("ab-12") == {"word": [0, 2], "num": [3, 5]}
    assert group_spans("ab") is None


def test_mask_digits():
    assert mask_digits("a1b22") == "a#b##"
    assert mask_digits("abc") == "abc"
