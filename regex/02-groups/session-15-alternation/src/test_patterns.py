"""تست‌های الگوهای جلسهٔ ۱۵."""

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


def test_anchors_bind_to_branch():
    assert re.search(r"^abc|def$", "abcdef") is not None
    assert re.search(r"^abc|def$", "xxdef") is not None
    assert re.search(r"^(abc|def)$", "abcdef") is None


def test_backtracking_tries_next_branch():
    assert re.search(r"^(a|ab)$", "ab") is not None
    assert re.search(r"^(ab|a)$", "ab") is not None


def test_first_successful_branch_wins_without_anchor():
    assert re.search(r"a|ab", "ab").group(0) == "a"
    assert re.search(r"ab|a", "ab").group(0) == "ab"


def test_empty_branch():
    assert re.search(r"^(a|)$", "") is not None
    assert re.search(r"^(a|)$", "a") is not None
    assert re.search(r"^(a|)$", "b") is None


def test_branch_groups():
    m = re.search(r"^(\d{4}-\d{2})|(\d{2}/\d{2}/\d{4})$", "07/15/2024")
    assert m.group(1) is None
    assert m.group(2) == "07/15/2024"


def test_unanchored_alternation_leaks():
    assert re.search(r"cat|dog", "hotdog") is not None
    assert re.search(r"^(cat|dog)$", "hotdog") is None


def test_group_from_branch():
    assert first_match(CASES[0], "dog").groups() == ("dog",)
