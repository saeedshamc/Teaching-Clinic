"""تست پروژهٔ جلسهٔ ۲۴."""

from overlap import count_plain, find_overlaps, is_valid_word, windows


def test_find_overlaps():
    assert find_overlaps("aaaa", "aa") == [0, 1, 2]
    assert find_overlaps("abab", "ab") == [0, 2]
    assert find_overlaps("abc", "x") == []


def test_find_overlaps_empty():
    assert find_overlaps("", "a") == []
    assert find_overlaps("abc", "") == []


def test_find_overlaps_escapes_special_characters():
    assert find_overlaps("a.b a.b", "a.b") == [0, 4]


def test_count_plain():
    assert count_plain("aaaa", "aa") == 2
    assert count_plain("abab", "ab") == 2
    assert count_plain("abc", "x") == 0
    assert count_plain("abc", "") == 0


def test_windows():
    assert windows("abcd", 2) == ["ab", "bc", "cd"]
    assert windows("ab", 5) == []
    assert windows("abcd", 1) == ["a", "b", "c", "d"]


def test_windows_bad_size():
    assert windows("abcd", 0) == []
    assert windows("abcd", -1) == []


def test_is_valid_word():
    assert is_valid_word("abc123") is True
    assert is_valid_word("ab c") is False
    assert is_valid_word("") is False
    assert is_valid_word("ab-c") is False
