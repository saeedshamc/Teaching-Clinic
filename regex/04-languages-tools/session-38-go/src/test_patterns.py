"""تست معادل‌های پایتون جلسهٔ ۳۸."""

import re

import pytest

from patterns import CASES, bracket_words, double_digits, find_all, split_limit


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for value in case["positives"]:
        assert re.search(case["pattern"], value) is not None, f"مثبت: {value}"
    for value in case["negatives"]:
        assert re.search(case["pattern"], value) is None, f"منفی: {value}"


def test_find_all():
    assert find_all("ab 12 cd", r"[a-z]+") == ["ab", "cd"]
    assert find_all("12", r"[a-z]+") == []


def test_double_digits():
    assert double_digits("a1b2") == "a11b22"


def test_bracket_words():
    assert bracket_words("ab 12 cd") == "[ab] 12 [cd]"


def test_split_limit():
    assert split_limit("a,b,c", 2) == ["a", "b,c"]


def test_persian_digit():
    assert re.search(r"\d", "۱۲۳") is not None
