"""تست‌های الگوهای جلسهٔ ۱۲."""

import re

import pytest

from patterns import CASES, groups, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_capturing_vs_non_capturing():
    assert re.search(r"(ab)+", "ababab").groups() == ("ab",)
    assert re.search(r"(?:ab)+", "ababab").groups() == ()


def test_non_capturing_keeps_numbering():
    assert re.search(r"^((?:\d{2})-(\d{2}))$", "12-34").groups() == ("12-34", "34")
    assert re.search(r"^((\d{2})-(\d{2}))$", "12-34").groups() == ("12-34", "12", "34")


def test_no_groups_in_shape_only_patterns():
    assert groups(CASES[1], "2024-07-15") == []
    assert groups(CASES[2], "2024-07-15") == ["2024"]


def test_duration_groups():
    assert groups(CASES[6], "1h30m") == ["1", "30", None]
    assert groups(CASES[6], "45s") == [None, None, "45"]
    assert groups(CASES[6], "2h15m10s") == ["2", "15", "10"]


def test_empty_string_matches_duration():
    assert matches(CASES[6], "") is True
    assert groups(CASES[6], "") == [None, None, None]


def test_non_capturing_repeats():
    assert matches(CASES[0], "ababab") is True
    assert matches(CASES[0], "abababa") is False
