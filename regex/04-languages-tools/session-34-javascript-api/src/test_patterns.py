"""تست الگوهای جلسهٔ ۳۴."""

import re

import pytest

from patterns import (
    CASES,
    double_digits,
    escape_literal,
    named_groups,
    positions,
    search_index,
    split_limit,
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


def test_search_index():
    assert search_index("ab12", r"\d+") == 2
    assert search_index("ab", r"\d") is None


def test_positions():
    assert positions("ab 12 cd", r"[A-Za-z]+") == [
        {"text": "ab", "index": 0},
        {"text": "cd", "index": 6},
    ]


def test_named_groups():
    assert named_groups("021-1234", r"^(?P<area>\d{3})-(?P<num>\d{4})$") == {
        "area": "021",
        "num": "1234",
    }
    assert named_groups("1", r"^(?P<a>\d)$") == {"a": "1"}
    assert named_groups("ab", r"^(?P<a>\d)$") is None


def test_double_digits():
    assert double_digits("a1b2") == "a2b4"
    assert double_digits("abc") == "abc"


def test_split_limit():
    assert split_limit("a,b,c", 2) == ["a", "b,c"]
    assert split_limit("a,b,c", 1) == ["a,b,c"]
    assert split_limit("a", 3) == ["a"]


def test_escape_literal():
    escaped = escape_literal("a.b")
    assert re.fullmatch(escaped, "a.b") is not None
    assert re.fullmatch(escaped, "axb") is None


def test_span_instead_of_indices():
    m = re.search(r"(?P<w>\w+)-(?P<n>\d+)", "ab-12")
    assert m.span("w") == (0, 2)
    assert m.span("n") == (3, 5)
    assert m.span() == (0, 5)
