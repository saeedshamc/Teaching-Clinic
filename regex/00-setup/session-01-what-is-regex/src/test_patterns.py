"""تست الگوهای جلسهٔ ۱ با pytest."""

import re

import pytest

from patterns import CASES, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text), f"الگوی «{case['pattern']}» باید در «{text}» match شود"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert not matches(case, text), f"الگوی «{case['pattern']}» نباید در «{text}» match شود"


def test_literal_only_matches_itself():
    assert re.search("cat", "concatenate")
    assert re.search("cat", "dog") is None


def test_dot_consumes_exactly_one_character():
    assert re.search("c.t", "ct") is None
    assert re.search("c.t", "coat") is None


def test_plain_search_needs_escape_for_plus():
    assert re.search("1+1", "111") is not None
    assert re.search(r"1\+1", "111") is None
    assert re.search(r"1\+1", "1+1=2") is not None
