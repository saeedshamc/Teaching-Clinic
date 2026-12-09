"""تست پاسخ‌های جلسهٔ ۱۴."""

import re

from solutions import (
    find_repeated_words,
    is_duplicate_word,
    is_four_letter_palindrome,
    is_paired_tag,
)


def test_duplicate_word():
    assert is_duplicate_word("hello hello") is True
    assert is_duplicate_word("hello world") is False
    assert is_duplicate_word("Hello hello") is False


def test_paired_tag():
    assert is_paired_tag("<b>hi</b>") is True
    assert is_paired_tag("<b>hi</i>") is False
    assert is_paired_tag("<B>hi</b>") is False


def test_palindrome():
    assert is_four_letter_palindrome("abba") is True
    assert is_four_letter_palindrome("1221") is True
    assert is_four_letter_palindrome("abab") is False


def test_find_repeated():
    assert find_repeated_words("the the cat sat sat down") == ["the", "sat"]
    assert find_repeated_words("no repeats here") == []


def test_one_pass_is_not_enough():
    assert re.sub(r"\b(\w+)\s+\1\b", r"\1", "a a a b", flags=re.I) == "a a b"
