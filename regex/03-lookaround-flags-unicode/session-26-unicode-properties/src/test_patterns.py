"""تست الگوهای جلسهٔ ۲۶."""

import re

import pytest

from patterns import (
    CASES,
    count_letters,
    first_match,
    is_arabic_string,
    is_letter_string,
    letters_and_digits,
)


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for text in case["positives"]:
        assert matches(case, text) is True, f"مثبت: {text}"
    for text in case["negatives"]:
        assert matches(case, text) is False, f"منفی: {text}"


def test_property_is_not_supported_by_re():
    with pytest.raises(re.error):
        re.compile(r"\p{L}")


def test_letter_string():
    assert is_letter_string("سلام") is True
    assert is_letter_string("abc") is True
    assert is_letter_string("ab1") is False
    assert is_letter_string("") is False


def test_arabic_string():
    assert is_arabic_string("سلام") is True
    assert is_arabic_string("hello") is False


def test_count_letters():
    assert count_letters("a1ب!😀") == 2
    assert count_letters("") == 0
    assert count_letters("123") == 0


def test_letters_and_digits():
    assert letters_and_digits("a1 ب!") == "a1ب"
    assert letters_and_digits("абв") == "абв"
    assert letters_and_digits("😀") == ""


def test_first_match_unicode_letter():
    assert first_match(r"[^\W\d_]+", 0, "12اب") == {"match": "اب", "index": 2}
    assert first_match(r"[^\W\d_]+", 0, "123") is None
