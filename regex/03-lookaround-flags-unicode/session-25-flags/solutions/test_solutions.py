"""تست پاسخ‌های جلسهٔ ۲۵."""

from solutions import (
    first_line_word,
    has_dot_all,
    has_word_ignore_case,
    is_hex_color,
    is_iso_date,
    is_one_code_point,
    line_count,
    same_ignore_case,
)


def test_is_hex_color():
    assert is_hex_color("#A1B2C3") is True
    assert is_hex_color("a1b2c3") is True
    assert is_hex_color("#A1B2G3") is False
    assert is_hex_color("#A1B2C") is False
    assert is_hex_color("") is False


def test_line_count():
    assert line_count("a\n\nb\n") == 2
    assert line_count("a b\nc") == 1
    assert line_count("") == 0


def test_has_dot_all():
    assert has_dot_all("a\nb") is True
    assert has_dot_all("ab") is False
    assert has_dot_all("a\n\nb") is True


def test_is_iso_date():
    assert is_iso_date("2026-12-10") is True
    assert is_iso_date("2026-12-1") is False
    assert is_iso_date("2026 12 10") is False


def test_is_one_code_point():
    assert is_one_code_point("a") is True
    assert is_one_code_point("😀") is True
    assert is_one_code_point("ab") is False
    assert is_one_code_point("") is False


def test_same_ignore_case():
    assert same_ignore_case("Hello", "hELLo") is True
    assert same_ignore_case("a.b", "A.B") is True
    assert same_ignore_case("a.b", "axb") is False
    assert same_ignore_case("Hello", "Hello!") is False


def test_first_line_word():
    assert first_line_word("ab\ncd") == "ab"
    assert first_line_word("  ab") == "ab"
    assert first_line_word("") is None


def test_has_word_ignore_case():
    assert has_word_ignore_case("Cat scatter", "cat") is True
    assert has_word_ignore_case("scatter", "cat") is False
    assert has_word_ignore_case("a.b and a.b", "A.B") is True
