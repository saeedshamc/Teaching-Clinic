"""تست پاسخ‌های جلسهٔ ۳۷."""

import re

from solutions import (
    has_ascii_digit,
    phone_parts,
    quote_literal,
    replace_words,
    split_limit,
)


def test_phone_parts():
    assert phone_parts("021-1234") == {"area": "021", "num": "1234"}
    assert phone_parts("21-1234") is None


def test_replace_words():
    assert replace_words("ab 12 cd") == "[ab] 12 [cd]"
    assert replace_words("12") == "12"


def test_split_limit():
    assert split_limit("a,b,c", 2) == ["a", "b,c"]
    assert split_limit("a,b,c", 1) == ["a,b,c"]


def test_quote_literal():
    assert re.fullmatch(quote_literal("a.b"), "a.b") is not None
    assert re.fullmatch(quote_literal("a.b"), "axb") is None


def test_ascii_digit_accepts_persian():
    assert has_ascii_digit("۱۲۳") is True
    assert has_ascii_digit("abc") is False
