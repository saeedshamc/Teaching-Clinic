"""تست معادل‌های پایتون جلسهٔ ۳۷."""

import re

import pytest

from patterns import CASES, quote_literal, replace_words, split_limit


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for value in case["positives"]:
        assert re.search(case["pattern"], value) is not None, f"مثبت: {value}"
    for value in case["negatives"]:
        assert re.search(case["pattern"], value) is None, f"منفی: {value}"


def test_replace_words():
    assert replace_words("ab 12 cd") == "[ab] 12 [cd]"


def test_split_limit():
    assert split_limit("a,b,c", 2) == ["a", "b,c"]
    assert split_limit("a", 2) == ["a"]


def test_quote_literal():
    p = quote_literal("a.b")
    assert re.fullmatch(p, "a.b") is not None
    assert re.fullmatch(p, "axb") is None


def test_verbose_and_comments():
    p = re.compile(r"^ \d{4} - \d{2} $", re.VERBOSE)
    assert p.fullmatch("2026-12") is not None


def test_lookbehind_variable_fails():
    with pytest.raises(re.error):
        re.compile(r"(?<=a+)b")
