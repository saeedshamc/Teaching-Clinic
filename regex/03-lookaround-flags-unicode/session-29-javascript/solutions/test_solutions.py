"""تست پاسخ‌های جلسهٔ ۲۹."""

from solutions import (
    all_numbers,
    collapse_spaces,
    count_matches,
    line_words,
    mask_digits,
    replace_all,
    split_keep,
    titles,
)


def test_all_numbers():
    assert all_numbers("a1b22") == ["1", "22"]
    assert all_numbers("abc") == []
    assert all_numbers("") == []


def test_count_matches():
    assert count_matches("a1b2", r"\d") == 2
    assert count_matches("abc", r"\d") == 0


def test_titles():
    assert titles("# A\ntext\n## B") == ["A", "B"]
    assert titles("text") == []


def test_replace_all():
    assert replace_all("a.b a.b", "a.b", "X") == "X X"
    assert replace_all("aaa", "a", r"\g<0>\g<0>") == r"\g<0>\g<0>" * 3
    assert replace_all("abc", "", "X") == "abc"


def test_split_keep():
    assert split_keep("a1b", r"\d") == ["a", "1", "b"]
    assert split_keep("abc", "") == ["abc"]


def test_collapse_spaces():
    assert collapse_spaces("a   b\t c") == "a b c"
    assert collapse_spaces("  ") == ""


def test_line_words():
    assert line_words("ab cd\nxy") == ["ab", "xy"]
    assert line_words("   ab") == ["ab"]


def test_mask_digits():
    assert mask_digits("a1b22") == "a#b##"
    assert mask_digits("abc") == "abc"
