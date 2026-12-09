"""تست الگوهای جلسهٔ ۲۴."""

import pytest

from patterns import (
    CASES,
    first_match,
    matches,
    overlapping_pairs,
    separate_units,
    split_at_border,
)


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for text in case["positives"]:
        assert matches(case, text) is True, f"مثبت: {text}"
    for text in case["negatives"]:
        assert matches(case, text) is False, f"منفی: {text}"


def test_dollars_before_cents():
    assert first_match(r"(?<=\$)\d+(?=\.\d{2})", "$12.50") == {"match": "12", "index": 1}
    assert first_match(r"(?<=\$)\d+(?=\.\d{2})", "$12.5") is None


def test_exactly_three_digits():
    assert first_match(r"(?<!\d)\d{3}(?!\d)", "1234 567") == {"match": "567", "index": 5}
    assert first_match(r"(?<!\d)\d{3}(?!\d)", "1234") is None


def test_overlapping_pairs():
    assert overlapping_pairs("abcd") == ["ab", "bc", "cd"]
    assert overlapping_pairs("ab") == ["ab"]
    assert overlapping_pairs("a") == []


def test_separate_units():
    assert separate_units("10px 20em") == "10 px 20 em"
    assert separate_units("abc") == "abc"
    assert separate_units("") == ""


def test_split_at_border():
    assert split_at_border("10px") == ["10", "px"]
    assert split_at_border("10") == ["10"]
    assert split_at_border("px10") == ["px10"]


def test_empty_match_gives_position():
    assert first_match(r"(?<=\w)(?=\w)", "ab") == {"match": "", "index": 1}
    assert first_match(r"(?<=\w)(?=\w)", "a b") is None
