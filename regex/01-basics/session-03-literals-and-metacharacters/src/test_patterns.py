"""تست الگوهای جلسهٔ ۳."""

import re

import pytest

from patterns import CASES, escape_regex, find_all, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text), f"{case['pattern']} باید «{text}» را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert not matches(case, text), f"{case['pattern']} نباید «{text}» را بگیرد"


def test_unescaped_dot_matches_any_character():
    assert re.search("a.b", "axb")
    assert re.search(r"a\.b", "axb") is None
    assert re.search("a.b", "a\nb") is None


def test_find_all_positions():
    found = find_all({"pattern": r"\$\d\d", "flags": 0}, "a $42 b $99")
    assert found == [("$42", 2), ("$99", 8)]


def test_escape_regex_makes_input_literal():
    user_input = "1+1=2 (تست) [ok] $5.00"
    pattern = escape_regex(user_input)
    assert re.search(pattern, user_input)
    assert re.search(pattern, "1+1=2") is None


def test_escaped_pattern_covers_all_metacharacters():
    meta = "^$.*+?()[]{}|\\"
    assert re.search(escape_regex(meta), meta)
    assert re.search(escape_regex(meta), "abc") is None
