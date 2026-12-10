"""تست الگوهای جلسهٔ ۳۵."""

import re

import pytest

from patterns import (
    CASES,
    compiled,
    expand,
    numbered,
    parse_deadline,
    search_window,
    spans,
    split_keep,
)


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for value in case["positives"]:
        assert re.search(case["pattern"], value) is not None, f"مثبت: {value}"
    for value in case["negatives"]:
        assert re.search(case["pattern"], value) is None, f"منفی: {value}"


def test_compiled_reuse():
    pattern = compiled(r"^\d+$")
    assert pattern.fullmatch("123") is not None
    assert pattern.fullmatch("12a") is None
    assert pattern.pattern == r"^\d+$"


def test_numbered_counts():
    assert numbered("a1b22") == {"text": "a#b#", "count": 2}
    assert numbered("abc") == {"text": "abc", "count": 0}


def test_expand_named_group():
    assert expand("ab 12") == "[ab] 12"
    assert expand("12") == "12"


def test_split_keeps_captures():
    assert split_keep("a1b22c") == ["a", "1", "b", "22", "c"]


def test_spans():
    assert spans("ab 12 cd") == [["ab", [0, 2]], ["cd", [6, 8]]]


def test_verbose_deadline():
    assert parse_deadline("2026-12") == {"year": "2026", "month": "12"}
    assert parse_deadline("2026 - 12") == {"year": "2026", "month": "12"}
    assert parse_deadline("2026-1") is None


def test_search_window():
    assert search_window("a12b34", 1, 3) == "12"
    assert search_window("a12b34", 2, 4) == "2"
    assert search_window("a12b34", 4, 4) is None
