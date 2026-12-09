"""تست الگوهای جلسهٔ ۲۳."""

import re

import pytest

from patterns import CASES, behind_groups, first_match, fix_dates, matches, thousands


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for text in case["positives"]:
        assert matches(case, text) is True, f"مثبت: {text}"
    for text in case["negatives"]:
        assert matches(case, text) is False, f"منفی: {text}"


def test_lookbehind_does_not_consume_before():
    assert first_match(r"(?<=px)\d+", "12px34") == "34"
    assert first_match(r"(?<!px)\d+", "12px34") == "12"
    assert first_match(r"(?<=ab)d", "abd") == "d"


def test_currency_amount():
    assert first_match(r"(?<=\$)\d+(?:\.\d+)?", "$12.50") == "12.50"
    assert first_match(r"(?<=\$)\d+(?:\.\d+)?", "$7") == "7"
    assert first_match(r"(?<=\$)\d+(?:\.\d+)?", "12.50$") is None


def test_group_in_lookbehind_needs_fixed_width():
    with pytest.raises(re.error, match="fixed-width"):
        re.compile(r"(?<=(\d+))\d")


def test_alternation_with_different_length_fails():
    with pytest.raises(re.error, match="fixed-width"):
        re.compile(r"(?<=a|bc)d")


def test_alternation_with_equal_length_works():
    assert first_match(r"(?<=a|b)d", "bd") == "d"


def test_thousands_separator():
    assert thousands("1234567") == "1,234,567"
    assert thousands("123") == "123"
    assert thousands("12") == "12"
    assert thousands("") == ""


def test_fix_dates():
    assert fix_dates("2024-01-02") == "2024/01/02"
    assert fix_dates("a-1") == "a-1"
    assert fix_dates("1-2-3") == "1/2/3"


def test_zero_width_position_between_letter_and_digit():
    assert behind_groups(r"(?<=\w)(?=\d)", "a1") == {"match": "", "groups": []}


def test_quantified_lookbehind_in_python_matches_empty():
    # Python کمیت را می‌پذیرد، ولی شرط را بررسی نمی‌کند.
    assert re.search(r"(?<=x)?y", "y").group(0) == "y"
