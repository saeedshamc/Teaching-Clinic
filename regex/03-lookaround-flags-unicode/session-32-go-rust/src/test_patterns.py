"""تست الگوهای جلسهٔ ۳۲."""

import re

import pytest

from patterns import CASES, cat_not_s, is_csv_list, is_whole_cat, letters, year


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


def test_letters():
    assert letters("سلام") is True
    assert letters("a1") is False


def test_year():
    assert year("2026") == "2026"
    assert year("26") is None


def test_cat():
    assert is_whole_cat("cat") is True
    assert is_whole_cat("scat") is False


def test_csv_list():
    assert is_csv_list("a,b,c") is True
    assert is_csv_list("a,") is False


def test_cat_without_s():
    assert cat_not_s("cat") is True
    assert cat_not_s("cats") is False
    assert cat_not_s("catx") is True


def test_python_backreference_works_but_re2_lacks_it():
    assert re.fullmatch(r"(\w+)\s\1", "ab ab") is not None
