"""تست الگوهای جلسهٔ ۷."""

import re

import pytest

from patterns import CASES, matches, persian_boundary_demo


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text), f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert not matches(case, text), f"{case['pattern']} نباید {text!r} را بگیرد"


def test_boundary_and_non_boundary_are_complementary():
    assert re.search(r"\bcat\b", "cat")
    assert re.search(r"\Bcat\B", "cat") is None
    assert re.search(r"\Bcat\B", "concatenate")


def test_underscore_and_digits_are_word_characters():
    assert re.search(r"\bfoo_bar\b", "foo_bar")
    assert re.search(r"\b42\b", "x42") is None


def test_persian_boundaries_work_in_python():
    demo = persian_boundary_demo()
    assert demo["asciiWordBoundary"]
    assert demo["persianWordBoundary"]  # برخلاف JavaScript
    assert demo["underscoreIsWord"]
