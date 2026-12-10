"""تست پروژهٔ جلسهٔ ۲۸."""

from config import (
    duplicated_word,
    is_quoted,
    is_repeated_units,
    parse_assignment,
    parse_version,
    same_key,
)


def test_parse_assignment():
    assert parse_assignment("theme = dark") == {"key": "theme", "value": "dark"}
    assert parse_assignment("a=1") == {"key": "a", "value": "1"}
    assert parse_assignment("theme") is None


def test_is_quoted():
    assert is_quoted('"hi"') is True
    assert is_quoted("'hi'") is True
    assert is_quoted('"hi\'') is False


def test_is_repeated_units():
    assert is_repeated_units("abab", "ab") is True
    assert is_repeated_units("aba", "ab") is False
    assert is_repeated_units("a.a.", "a.") is True
    assert is_repeated_units("", "ab") is False


def test_duplicated_word():
    assert duplicated_word("go go") == "go"
    assert duplicated_word("go stop") is None


def test_parse_version():
    assert parse_version("2.14") == {"major": "2", "minor": "14"}
    assert parse_version("2") is None


def test_same_key():
    assert same_key("Theme", "theme") is True
    assert same_key("Theme", "themex") is False
    assert same_key("a.b", "A.B") is True
    assert same_key("a.b", "axb") is False
