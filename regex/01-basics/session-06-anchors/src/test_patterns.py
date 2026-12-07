"""تست الگوهای جلسهٔ ۶."""

import re

import pytest

from patterns import CASES, anchors_demo, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text), f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert not matches(case, text), f"{case['pattern']} نباید {text!r} را بگیرد"


def test_dollar_stops_before_final_newline():
    assert re.search(r"end$", "end\n")
    assert re.search(r"end$", "end\nmore") is None
    # نکته: ^end$ روی «end\n» هم match می‌شود، چون $ قبل از \n پایانی می‌ایستد
    assert re.search(r"^end$", "end\n")


def test_absolute_anchors():
    assert re.search(r"end\Z", "end\n") is None
    assert re.search(r"end\Z", "end")
    assert anchors_demo("123") == {"A": True, "Z": True, "z_unsupported": False}


def test_multiline_only_with_flag():
    assert re.search(r"^abc$", "x\nabc", re.MULTILINE)
    assert re.search(r"^abc$", "x\nabc") is None


def test_empty_line():
    assert re.search(r"^$", "a\n\nb", re.MULTILINE)
    assert re.search(r"^$", "ab", re.MULTILINE) is None
