"""تست الگوهای جلسهٔ ۳۳."""

import re

import pytest

from patterns import CASES, is_digits, is_identifier, is_pet, is_range, strip_digits


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for value in case["positives"]:
        assert matches(case, value) is True, f"مثبت: {value}"
    for value in case["negatives"]:
        assert matches(case, value) is False, f"منفی: {value}"


def test_digits():
    assert is_digits("0123") is True
    assert is_digits("12a") is False


def test_identifier():
    assert is_identifier("_x1") is True
    assert is_identifier("1ab") is False


def test_pet():
    assert is_pet("dog") is True
    assert is_pet("cow") is False


def test_range():
    assert is_range("12") is True
    assert is_range("1") is False


def test_strip_digits():
    assert strip_digits("a1b22") == "ab"
    assert strip_digits("abc") == "abc"


def test_posix_bracket_class_is_not_regex():
    # [[:alpha:]] در ECMAScript و re به‌عنوان کاراکترهای داخل کلاس خوانده می‌شود.
    assert re.fullmatch(r"[[:alpha:]]+", "abc") is None
