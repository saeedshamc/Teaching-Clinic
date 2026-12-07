"""تست الگوهای جلسهٔ ۴."""

import re

import pytest

from patterns import CASES, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text), f"{case['pattern']} باید «{text}» را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert not matches(case, text), f"{case['pattern']} نباید «{text}» را بگیرد"


def test_negated_class_includes_newline():
    assert re.search(r"[^aeiou]", "\n")
    assert re.search(r".", "\n") is None


def test_class_consumes_one_character():
    assert re.search(r"^[a-z]$", "abc") is None
    assert re.search(r"^[a-z]$", "a")


def test_ranges_are_case_sensitive():
    assert re.search(r"[a-z]", "A") is None
    assert re.search(r"[A-Za-z]", "A")


def test_hyphen_position_matters():
    assert re.search(r"[-a]", "-")
    assert re.search(r"[a-c]", "b")
    assert re.search(r"[a\-c]", "b") is None
    assert re.search(r"[a\-c]", "-")


def test_closing_bracket_escaped():
    assert re.search(r"[\]]", "]")
    assert re.search(r"[\]]", "x") is None
