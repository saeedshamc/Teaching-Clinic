"""تست‌های الگوهای جلسهٔ ۱۷."""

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


def test_greedy_vs_lazy_tags():
    text = "<b>a</b><b>b</b>"
    assert re.search(r"<b>.*</b>", text).group(0) == text
    assert re.search(r"<b>.*?</b>", text).group(0) == "<b>a</b>"


def test_quotes():
    text = '"a" and "b"'
    assert re.search(r'".*"', text).group(0) == text
    assert re.search(r'".*?"', text).group(0) == '"a"'


def test_lazy_with_anchor():
    assert re.search(r"^\d+?$", "12345").group(0) == "12345"
    assert re.search(r"\d+?", "12345").group(0) == "1"


def test_lazy_range():
    assert re.search(r"a{2,4}?", "aaaaa").group(0) == "aa"
    assert re.search(r"a{2,4}", "aaaaa").group(0) == "aaaa"


def test_lazy_at_end_matches_empty():
    assert re.search(r"x.*?", "xabc").group(0) == "x"
    assert re.search(r"x.*", "xabc").group(0) == "xabc"


def test_findall_with_lazy():
    assert re.findall(r"<b>(.*?)</b>", "<b>a</b><b>b</b>") == ["a", "b"]


def test_lazy_group():
    assert re.search(r"<b>(.*?)</b>", "<b>a</b>").groups() == ("a",)
    assert first_match(CASES[1], "<b>a</b>").groups() == ()
