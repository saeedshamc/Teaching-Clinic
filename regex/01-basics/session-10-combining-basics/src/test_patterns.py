"""تست‌های الگوهای جلسهٔ ۱۰."""

import re

import pytest

from patterns import CASES, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_all_anchored():
    for case in CASES:
        assert case["pattern"].startswith("^"), case["pattern"]
        assert case["pattern"].endswith("$"), case["pattern"]


def test_persian_digits_match_in_python():
    # \\d در Python یونیکد-aware است؛ در JavaScript فقط ارقام لاتین را می‌گیرد.
    assert re.search(r"^\d{11}$", "۰۹۱۲۱۲۳۴۵۶۷") is not None
    assert re.search(r"^d{11}$", "۰۹۱۲۱۲۳۴۵۶۷") is None


def test_literal_prefix_is_always_ascii():
    # پیشوند 09 متنی است، پس حتی در Python ارقام فارسی را رد می‌کند.
    assert re.search(r"^09\d{9}$", "۰۹۱۲۱۲۳۴۵۶۷") is None


def test_dollar_before_trailing_newline():
    # $ در Python می‌تواند قبل از \\n پایانی بایستد.
    assert re.search(r"^\d{5}$", "12345\n") is not None
    assert re.search(r"\A\d{5}\Z", "12345\n") is None


def test_optional_dash_only():
    assert re.search(CASES[0]["pattern"], "12345-67890") is not None
    assert re.search(CASES[0]["pattern"], "12345 67890") is None
