"""تست پاسخ‌های جلسهٔ ۴."""

import re

import pytest

from solutions import ANSWERS, build_class


@pytest.mark.parametrize("answer", ANSWERS, ids=[f"ex{a['id']}" for a in ANSWERS])
def test_answers(answer):
    for text in answer["positives"]:
        assert re.search(answer["pattern"], text), f"تمرین {answer['id']}: «{text}»"
    for text in answer["negatives"]:
        assert not re.search(answer["pattern"], text), f"تمرین {answer['id']}: «{text}»"


def test_build_class_basic():
    assert build_class(ranges=["a-z"]) == "[a-z]"
    assert build_class(ranges=["a-z"], literals=["_"]) == "[a-z_]"
    assert build_class(literals=["_"], negate=True) == "[^_]"


def test_build_class_escapes_risky_members():
    assert build_class(literals=["]"]) == "[\\]]"
    assert build_class(literals=["-"]) == "[\\-]"
    assert build_class(literals=["^"]) == "[\\^]"
    assert build_class(literals=["\\"]) == "[\\\\]"


def test_built_class_matches_correctly():
    pattern = build_class(ranges=["a-z"], literals=["_", "-"])
    re_obj = re.compile(pattern)
    assert re_obj.search("m")
    assert re_obj.search("_")
    assert re_obj.search("-")
    assert re_obj.search("A") is None
    assert re_obj.search("5") is None


def test_negated_class():
    re_obj = re.compile(f"^{build_class(ranges=['0-9'], negate=True)}$")
    assert re_obj.search("a")
    assert re_obj.search("7") is None


def test_invalid_input_raises():
    with pytest.raises(ValueError, match="کلاس خالی"):
        build_class()
    with pytest.raises(ValueError, match="بازهٔ نامعتبر"):
        build_class(ranges=["a-"])
    with pytest.raises(ValueError, match="یک کاراکتر"):
        build_class(literals=["ab"])
