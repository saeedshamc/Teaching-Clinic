"""تست پاسخ‌های جلسهٔ ۲۶."""

from solutions import (
    ascii_digits,
    count_persian_letters,
    has_uppercase,
    is_emoji_only,
    is_valid_username,
    only_digits,
    only_letters,
    split_words,
)


def test_only_letters():
    assert only_letters("a1ب!") == "aب"
    assert only_letters("😀") == ""
    assert only_letters("") == ""


def test_only_digits():
    assert only_digits("a1۲!") == "1۲"
    assert only_digits("abc") == ""
    assert only_digits("٤٥") == "٤٥"


def test_count_persian_letters():
    assert count_persian_letters("سلام 123") == 4
    assert count_persian_letters("abc") == 0
    assert count_persian_letters("") == 0


def test_is_emoji_only():
    assert is_emoji_only("😀🎉") is True
    assert is_emoji_only("😀a") is False
    assert is_emoji_only("") is False


def test_is_valid_username():
    assert is_valid_username("کاربر_۱") is True
    assert is_valid_username("abc") is True
    assert is_valid_username("ab") is False
    assert is_valid_username("ab!") is False
    assert is_valid_username("a" * 17) is False


def test_split_words():
    assert split_words("سلام، دنیا!") == ["سلام", "دنیا"]
    assert split_words("a-b c") == ["a", "b", "c"]
    assert split_words("!!!") == []


def test_has_uppercase():
    assert has_uppercase("abcÄ") is True
    assert has_uppercase("abc") is False
    assert has_uppercase("") is False


def test_ascii_digits():
    assert ascii_digits("۱۲3") == "123"
    assert ascii_digits("٤٥") == "45"
    assert ascii_digits("abc") == "abc"
    assert ascii_digits("") == ""
