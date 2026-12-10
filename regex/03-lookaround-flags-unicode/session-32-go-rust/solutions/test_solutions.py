"""تست پاسخ‌های جلسهٔ ۳۲."""

from solutions import (
    cat_not_s,
    count_word,
    first_unicode_word,
    is_arabic_word,
    is_bounded_number,
    is_cat,
    is_csv,
    parse_year,
)


def test_is_arabic_word():
    assert is_arabic_word("سلام") is True
    assert is_arabic_word("سلام1") is False
    assert is_arabic_word("abc") is False


def test_parse_year():
    assert parse_year("2026") == "2026"
    assert parse_year("26") is None
    assert parse_year("2026x") is None


def test_is_cat():
    assert is_cat("cat") is True
    assert is_cat("scat") is False
    assert is_cat("cats") is False


def test_is_csv():
    assert is_csv("a,b,c") is True
    assert is_csv("a") is True
    assert is_csv("a,") is False
    assert is_csv(",a") is False


def test_is_bounded_number():
    assert is_bounded_number("1234567890") is True
    assert is_bounded_number("12345678901") is False
    assert is_bounded_number("") is False


def test_cat_not_s():
    assert cat_not_s("cat") is True
    assert cat_not_s("cats") is False
    assert cat_not_s("catx") is True


def test_count_word():
    assert count_word("cat scatter cat", "cat") == 2
    assert count_word("cat", "") == 0
    assert count_word("a.b a.b", "a.b") == 2


def test_first_unicode_word():
    assert first_unicode_word("12 سلام abc") == "سلام"
    assert first_unicode_word("123") is None
