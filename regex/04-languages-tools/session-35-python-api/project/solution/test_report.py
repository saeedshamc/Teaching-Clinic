"""تست پروژهٔ جلسهٔ ۳۵."""

from report import (
    bracket_first_word,
    find_in_window,
    mask_numbers,
    parse_date,
    split_numbers,
    words_with_spans,
)


def test_parse_date():
    assert parse_date("2026-12") == {"year": "2026", "month": "12"}
    assert parse_date("2026-1") is None


def test_mask_numbers():
    assert mask_numbers("a1b22") == {"text": "a#b#", "count": 2}
    assert mask_numbers("abc") == {"text": "abc", "count": 0}


def test_words_with_spans():
    assert words_with_spans("ab 12 cd") == [["ab", [0, 2]], ["cd", [6, 8]]]


def test_split_numbers():
    assert split_numbers("a1b22c") == ["a", "b", "c"]
    assert split_numbers("abc") == ["abc"]


def test_bracket_first_word():
    assert bracket_first_word("ab 12 cd") == "[ab] 12 cd"


def test_find_in_window():
    assert find_in_window("a12b34", 1, 3) == "12"
    assert find_in_window("a12b34", 2, 4) == "2"
    assert find_in_window("a12b34", 4, 4) is None
