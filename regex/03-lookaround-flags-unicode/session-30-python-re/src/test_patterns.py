"""تست الگوهای جلسهٔ ۳۰."""

import re

import pytest

from patterns import (
    CASES,
    escaped_literal,
    first_number,
    full_digits,
    match_vs_search,
    pairs_named,
    replace_numbers,
    split_limited,
)


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for value in case["positives"]:
        assert matches(case, value) is True, f"مثبت: {value}"
    for value in case["negatives"]:
        assert matches(case, value) is False, f"منفی: {value}"


def test_match_is_anchored_search_is_not():
    assert match_vs_search("ab12") == {"match": None, "search": "12"}
    assert match_vs_search("12ab") == {"match": "12", "search": "12"}


def test_fullmatch_ignores_trailing_text():
    assert full_digits("123") is True
    assert full_digits("123a") is False
    assert full_digits("") is False


def test_first_number():
    assert first_number("ab12cd") == {"match": "12", "index": 2}
    assert first_number("abcd") is None


def test_pairs_named_has_spans():
    assert pairs_named("a=1 x=22") == [
        {"key": "a", "value": "1", "span": (0, 3)},
        {"key": "x", "value": "22", "span": (4, 8)},
    ]


def test_replace_numbers_with_callback():
    assert replace_numbers("a1b2") == "a2b3"
    assert replace_numbers("abc") == "abc"


def test_split_limited():
    assert split_limited("a,b,c", 1) == ["a", "b,c"]
    assert split_limited("a,b,c", 0) == ["a,b,c"]


def test_escape_builds_literal_pattern():
    assert escaped_literal("a.b") is True
    assert escaped_literal("a+b(c)") is True
    assert re.search(r"a\.b", "axb") is None


def test_findall_group_behaviour():
    assert re.findall(r"(\w)(\d)", "a1b2") == [("a", "1"), ("b", "2")]
    assert re.findall(r"\w\d", "a1b2") == ["a1", "b2"]
