"""تست پاسخ‌های جلسهٔ ۳۸."""

from solutions import (
    bracket_words,
    double_digits,
    engine_limits,
    find_all,
    split_limit,
)


def test_find_all():
    assert find_all("ab 12 cd", r"[a-z]+") == ["ab", "cd"]
    assert find_all("12", r"[a-z]+") == []


def test_double_digits():
    assert double_digits("a1b2") == "a11b22"
    assert double_digits("abc") == "abc"


def test_bracket_words():
    assert bracket_words("ab 12 cd") == "[ab] 12 [cd]"
    assert bracket_words("12") == "12"


def test_split_limit():
    assert split_limit("a,b,c", 2) == ["a", "b,c"]
    assert split_limit("a", 2) == ["a"]


def test_engine_limits():
    assert engine_limits() == {"lookahead": "accepted", "backreference": "accepted"}
