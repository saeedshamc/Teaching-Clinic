"""تست پاسخ‌های جلسهٔ ۳۳."""

from solutions import (
    filter_lines,
    is_color,
    is_digits,
    is_identifier,
    is_pet,
    is_repeated_ab,
    is_year,
    remove_digits,
    second_field,
)


def test_is_digits():
    assert is_digits("0123") is True
    assert is_digits("12a") is False
    assert is_digits("") is False


def test_is_identifier():
    assert is_identifier("_x1") is True
    assert is_identifier("abc") is True
    assert is_identifier("1ab") is False
    assert is_identifier("a-b") is False


def test_is_pet():
    assert is_pet("cat") is True
    assert is_pet("dog") is True
    assert is_pet("cow") is False


def test_is_repeated_ab():
    assert is_repeated_ab("abab") is True
    assert is_repeated_ab("aba") is False


def test_is_color():
    assert is_color("color") is True
    assert is_color("colour") is True
    assert is_color("colr") is False


def test_is_year():
    assert is_year("12") is True
    assert is_year("1234") is True
    assert is_year("1") is False
    assert is_year("12345") is False


def test_remove_digits():
    assert remove_digits("a1b22") == "ab"
    assert remove_digits("abc") == "abc"


def test_second_field():
    assert second_field("a,b,c") == "b"
    assert second_field("a") is None


def test_filter_lines():
    assert filter_lines("cat\ndog\ncow", "^(cat|dog)$") == ["cat", "dog"]
    assert filter_lines("a\nb", "^a$") == ["a"]
