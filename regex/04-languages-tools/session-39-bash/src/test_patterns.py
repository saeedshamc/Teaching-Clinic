"""تست معادل‌های پایتون جلسهٔ ۳۹."""

import re

import pytest

from patterns import CASES, count_matches, numbers, substitute_all, swap_pair


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for value in case["positives"]:
        assert re.search(case["pattern"], value) is not None, f"مثبت: {value}"
    for value in case["negatives"]:
        assert re.search(case["pattern"], value) is None, f"منفی: {value}"


def test_numbers():
    assert numbers("a1b22") == ["1", "22"]
    assert numbers("abc") == []


def test_count_matches():
    assert count_matches("a1b22", r"[0-9]") == 3


def test_swap_pair():
    assert swap_pair("ab-12") == "12-ab"
    assert swap_pair("nope") == "nope"


def test_substitute_all():
    assert substitute_all("a1b22", r"([0-9]+)", r"[\1]") == "a[1]b[22]"
