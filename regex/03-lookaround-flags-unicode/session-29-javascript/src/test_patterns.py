"""تست الگوهای جلسهٔ ۲۹."""

import re

import pytest

from patterns import (
    CASES,
    all_matches,
    doubled,
    headings,
    numbers,
    pairs,
    replace_a,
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


def test_finditer_gives_all_matches_in_order():
    assert [m.group(0) for m in re.finditer(r"\d+", "a1 b2")] == ["1", "2"]


def test_findall_with_group_returns_groups():
    assert re.findall(r"(\d)(\w)", "a1b2c") == [("1", "b"), ("2", "c")]
    assert re.findall(r"\d+", "a1b2") == ["1", "2"]


def test_all_matches_and_numbers():
    assert all_matches(r"\d+", 0, "a1b22") == ["1", "22"]
    assert numbers("a1b22") == ["1", "22"]
    assert numbers("abc") == []


def test_headings():
    assert headings("# Title\ntext\n## Sub") == ["Title", "Sub"]
    assert headings("text") == []


def test_pairs():
    assert pairs("a=1 x=2") == [
        {"key": "a", "value": "1"},
        {"key": "x", "value": "2"},
    ]
    assert pairs("a=") == []


def test_sub_replaces_all_by_default():
    assert replace_a("banana") == {"first": "b-nana", "all": "b-n-n-"}
    assert replace_a("xyz") == {"first": "xyz", "all": "xyz"}


def test_sub_with_group_reference():
    assert re.sub(r"(\d)", r"<\1>", "a1b2") == "a<1>b<2>"
    assert re.sub(r"a", "-", "aaa", count=1) == "-aa"


def test_split_with_group_keeps_separator():
    assert re.split(r"(\d)", "a1b2c") == ["a", "1", "b", "2", "c"]
    assert re.split(r"\d", "a1b2c") == ["a", "b", "c"]


def test_doubled():
    assert doubled("summer") == ["m"]
    assert doubled("a11b") == ["1"]
    assert doubled("sumer") == []
