"""تست الگوهای جلسهٔ ۳۱."""

import re

import pytest

from patterns import CASES, dollars, first_tag, letters, parse_month, scoped_case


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


def test_named_group():
    assert parse_month("2026-12") == {"year": "2026", "month": "12"}
    assert parse_month("2026-1") is None


def test_dollars():
    assert dollars("$12 and $3") == ["12", "3"]
    assert dollars("12$") == []


def test_letters():
    assert letters("سلام") is True
    assert letters("a1") is False


def test_scoped_case():
    assert scoped_case("ABc") is True
    assert scoped_case("ABC") is False


def test_first_tag():
    assert first_tag("<a><b>") == "<a>"
    assert first_tag("ab") is None


def test_quote_escape_is_not_supported():
    with pytest.raises(re.error):
        re.compile(r"\Qa.b\E")
