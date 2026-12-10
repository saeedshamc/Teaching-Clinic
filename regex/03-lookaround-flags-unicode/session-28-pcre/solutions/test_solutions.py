"""تست پاسخ‌های جلسهٔ ۲۸."""

from solutions import (
    atomic_integer,
    is_hex_color,
    is_quoted,
    is_repeated_ab,
    number_before,
    parse_version,
    repeat_word,
    starts_with_ignore_case,
)


def test_is_hex_color():
    assert is_hex_color("#A1B2C3") is True
    assert is_hex_color("#a1b2c3") is True
    assert is_hex_color("#A1B2G3") is False
    assert is_hex_color("A1B2C3") is False


def test_atomic_integer():
    assert atomic_integer("123") == "123"
    assert atomic_integer("12a") is None
    assert atomic_integer("") is None


def test_parse_version():
    assert parse_version("2.14") == {"major": "2", "minor": "14"}
    assert parse_version("2") is None
    assert parse_version("2.14.1") is None


def test_is_quoted():
    assert is_quoted('"hi"') is True
    assert is_quoted("'hi'") is True
    assert is_quoted('"hi\'') is False
    assert is_quoted("hi") is False


def test_is_repeated_ab():
    assert is_repeated_ab("abab") is True
    assert is_repeated_ab("ab") is True
    assert is_repeated_ab("aba") is False
    assert is_repeated_ab("") is False


def test_repeat_word():
    assert repeat_word("go go") == "go"
    assert repeat_word("go stop") is None
    assert repeat_word("go") is None


def test_starts_with_ignore_case():
    assert starts_with_ignore_case("Hello", "he") is True
    assert starts_with_ignore_case("Hello", "lo") is False
    assert starts_with_ignore_case("a.b", "A.") is True
    assert starts_with_ignore_case("axb", "a.") is False


def test_number_before():
    assert number_before("12px", "px") == "12"
    assert number_before("12em", "px") is None
    assert number_before("12px", "x") is None
