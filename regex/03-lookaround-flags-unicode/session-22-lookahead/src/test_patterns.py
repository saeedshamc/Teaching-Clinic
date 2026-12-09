"""تست‌های الگوهای جلسهٔ ۲۲."""

import re

import pytest

from patterns import CASES, first_match, matches, password_ok, peek_groups


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_lookahead_does_not_consume():
    assert first_match(r"\d+(?=px)", "12px 34em") == "12"
    assert first_match(r"foo(?=bar)", "foobar") == "foo"
    assert re.sub(r"(?=abc)", "-", "abcabc") == "-abc-abc"


def test_negative_lookahead_backtracks():
    assert first_match(r"\d+(?!px)", "12px 34em") == "1"
    assert first_match(r"\d+(?![\dpx])", "12px 34em") == "34"


def test_group_inside_lookahead():
    assert peek_groups(r"(?=(\d+))\d", "123") == {"match": "1", "groups": ["123"]}


def test_multiple_lookaheads_and():
    assert password_ok("abc12345") is True
    assert password_ok("abcdefgh") is False
    assert password_ok("12345678") is False
    assert re.search(r"^(?=.*a)(?=.*b).*$", "ba") is not None


def test_dot_and_newline_in_password():
    assert re.search(r"^(?=.*[a-z])(?=.*\d).{8,}$", "abc12345\n") is not None
    assert re.search(r"^(?=.*[a-z])(?=.*\d)[\s\S]{8,}$", "abc12345\n") is not None


def test_lookahead_at_end():
    assert re.search(r"bar(?=$)", "bar") is not None
    assert re.search(r"bar(?=$)", "barx") is None


def test_lookahead_in_replace():
    assert re.sub(r"a(?=a)", "-", "aaa") == "--a"
