"""تست الگوهای جلسهٔ ۸."""

import re

import pytest

from patterns import CASES, match_info, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text), f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert not matches(case, text), f"{case['pattern']} نباید {text!r} را بگیرد"


def test_greedy_by_default():
    assert match_info(r"a{2,3}", "aaaa") == {"value": "aaa", "length": 3, "index": 0}
    assert match_info(r"a+", "aaa") == {"value": "aaa", "length": 3, "index": 0}


def test_star_matches_empty():
    assert re.search(r"a*", "")
    assert re.search(r"a+", "") is None
    assert re.search(r"^a*$", "")


def test_quantifier_binds_to_previous_element():
    assert re.search(r"^ab*$", "abbb")
    assert re.search(r"^ab*$", "bab") is None
    assert re.search(r"^[ab]{4}$", "abab")
    assert re.search(r"^[ab]{4}$", "aba") is None


def test_reversed_range_is_error():
    with pytest.raises(re.error):
        re.compile(r"a{3,2}")


def test_open_lower_bound_differs_from_js():
    # در Python، {,3} معادل {0,3} است
    assert re.search(r"^a{,3}$", "aaa")
    assert re.search(r"^a{,3}$", "a{,3}") is None
