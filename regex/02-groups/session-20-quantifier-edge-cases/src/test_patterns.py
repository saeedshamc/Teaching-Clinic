"""تست‌های الگوهای جلسهٔ ۲۰."""

import re

import pytest

from patterns import CASES, compile_error, first_match, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_zero_repetition():
    assert re.search(r"a{0}", "") is not None
    assert re.search(r"^a{0}$", "a") is None
    assert re.search(r"^a{0}b$", "b") is not None


def test_min_greater_than_max_is_error():
    assert "min repeat greater than max repeat" in compile_error(r"a{2,1}")
    assert "min repeat greater than max repeat" in compile_error(r"x{5,3}")


def test_double_quantifier_is_error():
    assert "multiple repeat" in compile_error(r"a**")
    assert "multiple repeat" in compile_error(r"a{1,2}{3}")


def test_python_reads_open_lower_bound_as_zero():
    assert compile_error(r"a{,2}") is None
    assert re.search(r"^a{,2}$", "aa") is not None
    assert re.search(r"^a{,2}$", "a{,2}") is None


def test_lazy_quantifier_without_anchor():
    assert first_match(r"a{2,3}?", "aaaa") == "aa"
    assert first_match(r"a{2,3}", "aaaa") == "aaa"


def test_lazy_with_end_anchor():
    assert first_match(r"a{2,3}?$", "aaaa") == "aaa"


def test_empty_capable_repeat_is_allowed():
    assert compile_error(r"(?:a{0})+") is None
    assert re.search(r"^(?:a*)*$", "aaa") is not None
    assert re.search(r"^(?:a*)*$", "b") is None


def test_lookahead_repeat_has_zero_width():
    assert re.search(r"(?=a)*a", "a").group(0) == "a"
    assert re.search(r"^(?:(?=a))*$", "") is not None


def test_quantifier_applies_to_group():
    assert re.search(r"^(?:ab){0,2}$", "abab") is not None
    assert re.search(r"^(?:ab){0,2}$", "ababab") is None
    assert re.search(r"^(?:ab){2}$", "abab") is not None
    assert re.search(r"^(?:ab){3}$", "abab") is None


def test_three_digit_limit():
    assert re.search(r"^\d{0,2}$", "42") is not None
    assert re.search(r"^\d{0,2}$", "123") is None
