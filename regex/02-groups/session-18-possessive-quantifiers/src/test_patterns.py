"""تست‌های الگوهای جلسهٔ ۱۸."""

import re
import sys

import pytest

from patterns import CASES, atomic_quoted, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_python_version_supports_possessive():
    assert sys.version_info >= (3, 11)


def test_possessive_does_not_backtrack():
    assert re.search(r"^a*+a$", "aaa") is None
    assert re.search(r"^a*a$", "aaa") is not None


def test_possessive_quoted_never_matches():
    assert re.search(r'^".*+"$', '"abc"') is None
    assert re.search(r'^".*"$', '"abc"') is not None


def test_possessive_on_negated_class_is_safe():
    assert re.search(r'^"[^"]*+"$', '"abc"') is not None
    assert re.search(r'^"[^"]*+"$', '"a"b"') is None


def test_atomic_equivalent():
    assert atomic_quoted('"abc"') is False
    assert atomic_quoted('""') is False


def test_possessive_on_group():
    assert re.search(r"^(?:ab)++$", "abab") is not None
    assert re.search(r"^(?:ab)++$", "aba") is None
