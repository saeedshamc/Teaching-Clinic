"""تست‌های الگوهای جلسهٔ ۲۱."""

import re

import pytest

from patterns import (
    CASES,
    all_matches,
    find_quoted,
    matches,
    parse_key_value,
    split_csv,
    split_lines,
    strip_comments,
    trim,
)


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_dot_does_not_match_newline():
    assert re.search(r"a.*b", "a\nb") is None
    assert re.search(r"a[\s\S]*b", "a\nb") is not None


def test_dotall_matches_newline():
    assert re.search(r"a.*b", "a\nb", re.S) is not None


def test_greedy_joins_two_tags():
    assert re.search(r"<b>.*</b>", "<b>x</b><b>y</b>").group(0) == "<b>x</b><b>y</b>"
    assert re.search(r"<b>.*?</b>", "<b>x</b><b>y</b>").group(0) == "<b>x</b>"


def test_lazy_with_anchor_still_whole():
    assert re.search(r"^<b>.*?</b>$", "<b>x</b><b>y</b>") is not None
    assert re.search(r"^<b>[^<]*</b>$", "<b>x</b><b>y</b>") is None


def test_repeated_group_keeps_last():
    assert re.search(r"(\w)+", "ab").group(1) == "b"
    assert re.search(r"^(\w)+$", "abc") is not None


def test_python_dollar_allows_trailing_newline():
    assert re.search(r"^\d+$", "123\n") is not None
    assert re.search(r"^\d+\Z", "123\n") is None
    assert re.fullmatch(r"\d+", "123\n") is None


def test_text_cleanup():
    assert trim("  a  ") == "a"
    assert trim("\n\t a ") == "a"
    assert re.sub(r"\s+$", "", "a  ") == "a"


def test_split():
    assert split_csv("a, b ,c") == ["a", "b", "c"]
    assert split_lines("a\nb\r\nc") == ["a", "b", "c"]


def test_key_value():
    assert parse_key_value("key = value  ") == {"key": "key", "value": "value"}
    assert parse_key_value("  a=1") == {"key": "a", "value": "1"}
    assert parse_key_value("=1") is None


def test_quoted():
    assert find_quoted('say "hi" and "bye"') == ["hi", "bye"]
    assert all_matches(r'"[^"]*"', 'x "a" y') == ['"a"']


def test_strip_comments():
    text = "# top\nkey = value  # note\n\nother = 2"
    assert strip_comments(text) == ["key = value", "other = 2"]
