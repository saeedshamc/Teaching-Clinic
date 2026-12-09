"""تست‌های الگوهای جلسهٔ ۱۴."""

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


def test_backreference_compares_text():
    assert re.search(r"^(\w+) \1$", "hello hello") is not None
    assert re.search(r"^(\w+) \1$", "hello world") is None
    assert re.search(r"^(\w+) \w+$", "hello world") is not None


def test_case_sensitive():
    assert re.search(r"^(\w+) \1$", "Hello hello") is None
    assert re.search(r"^(\w+) \1$", "Hello hello", re.I) is not None


def test_named_backreference_in_python():
    assert re.search(r"^(?P<q>[\"']).*(?P=q)$", '"ab"') is not None
    assert re.search(r"^(?P<q>[\"']).*(?P=q)$", '"ab\'') is None


def test_quantifier_on_backreference():
    assert re.search(r"^(\w)\1{2}$", "aaa") is not None
    assert re.search(r"^(\w)\1{2}$", "aaaa") is None


def test_missing_group_is_error_in_python():
    with pytest.raises(re.error):
        re.compile(r"(a)\2")


def test_k_syntax_is_javascript_only():
    with pytest.raises(re.error):
        re.compile(r'(?<q>["\']).*\k<q>$')


def test_group_values_from_match():
    m = first_match(CASES[5], "abba")
    assert m.group(1) == "a"
    assert m.group(2) == "b"
