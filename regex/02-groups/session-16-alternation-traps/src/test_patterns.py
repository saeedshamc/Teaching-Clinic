"""تست‌های الگوهای جلسهٔ ۱۶."""

import re

import pytest

from patterns import CASES, first_match, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_short_branch_wins_without_anchor():
    assert re.search(r"\d+|\d+\.\d+", "3.14").group(0) == "3"
    assert re.search(r"\d+\.\d+|\d+", "3.14").group(0) == "3.14"
    assert re.search(r"1|10", "10").group(0) == "1"


def test_anchor_forces_backtracking():
    assert re.search(r"^(?:\d+|\d+\.\d+)$", "3.14") is not None
    assert re.search(r"^(?:1|10)$", "10") is not None


def test_word_boundary_outside_group():
    assert re.search(r"\b(?:cat|dog)\b", "hotdog") is None
    assert re.search(r"\bcat|dog\b", "hotdog") is not None
    assert re.search(r"\bcat|dog\b", "catalog") is not None


def test_sub_replaces_every_match():
    # برخلاف replace در JS، re.sub همهٔ matchها را عوض می‌کند.
    assert re.sub(r"\d+|\d+\.\d+", "X", "3.14") == "X.X"
    assert re.sub(r"1|10", "X", "10") == "X0"
    assert re.sub(r"\d+|\d+\.\d+", "X", "3.14", count=1) == "X.14"


def test_plus_vs_star():
    assert re.search(r"^(?:a|b)+$", "") is None
    assert re.search(r"^(?:a|b)*$", "") is not None


def test_branch_group():
    assert re.search(r"\b(cat|dog)\b", "a dog.").groups() == ("dog",)
    assert first_match(CASES[2], "a dog.").groups() == ()
