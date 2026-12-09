"""تست‌های الگوهای جلسهٔ ۱۹."""

import re

import pytest

from patterns import CASES, atomic_alternation, matches, plain_alternation


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_atomic_alternation_locks_choice():
    assert atomic_alternation("abc") is False
    assert plain_alternation("abc") is True


def test_atomic_equals_possessive_for_simple_quantifier():
    assert re.search(r"^(?>a*)a$", "aaa") is None
    assert re.search(r"^a*+a$", "aaa") is None
    assert re.search(r"^a*a$", "aaa") is not None


def test_atomic_on_negated_class():
    assert re.search(r'^"(?>[^"]*)"$', '"abc"') is not None
    assert re.search(r'^"(?>[^"]*)"$', '"a"b"') is None


def test_greedy_accepts_broken_quote():
    assert re.search(r'^".*"$', '"a"b"') is not None


def test_atomic_group_numbering():
    m = re.search(r"^(?>(a+))b$", "aaab")
    assert m.group(1) == "aaa"


def test_nested_atomic():
    assert re.search(r"^(?>(?>(?:ab)+))$", "abab") is not None
