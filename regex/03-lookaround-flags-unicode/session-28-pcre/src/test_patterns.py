"""تست الگوهای جلسهٔ ۲۸."""

import re

import pytest

from patterns import (
    CASES,
    atomic_number_before_px,
    duplicate_word,
    first_match,
    parse_date,
    scoped_ignore_case,
)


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


def test_scoped_flag():
    assert scoped_ignore_case("ABC") is True
    assert re.search(r"(?i)abc", "ABC") is not None
    assert re.search(r"abc", "ABC") is None


def test_possessive_and_atomic_are_supported():
    assert re.search(r"^a++a$", "aa") is None
    assert re.search(r"^(?>a+)a$", "aa") is None
    assert re.search(r"^a+a$", "aa") is not None


def test_parse_date():
    assert parse_date("2026-12-10") == {"year": "2026", "month": "12", "day": "10"}
    assert parse_date("2026-12") is None


def test_duplicate_word():
    assert duplicate_word("ab ab") == "ab"
    assert duplicate_word("ab ac") is None
    assert duplicate_word("ab") is None


def test_atomic_number_before_px():
    assert atomic_number_before_px("12px") == "12"
    assert atomic_number_before_px("12em") is None


def test_k_and_branch_reset_are_not_supported():
    with pytest.raises(re.error):
        re.compile(r"a\Kb")
    with pytest.raises(re.error):
        re.compile(r"(?|a|b)")


def test_first_match():
    assert first_match(r"(?P<n>\d+)", 0, "ab12") == {"match": "12", "index": 2}
    assert first_match(r"\d+", 0, "ab") is None
