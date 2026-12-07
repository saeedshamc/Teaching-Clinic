"""تست الگوهای جلسهٔ ۵."""

import re

import pytest

from patterns import CASES, matches, shorthand_of


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text), f"{case['pattern']} باید «{text}» را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert not matches(case, text), f"{case['pattern']} نباید «{text}» را بگیرد"


def test_digit_is_unicode_aware_in_python():
    assert re.search(r"\d", "7")
    assert re.search(r"\d", "۱")  # رقم فارسی: در Python match می‌شود
    assert re.search(r"\d", "٣")  # رقم عربی


def test_ascii_digit_only_with_explicit_class():
    assert re.search(r"[0-9]", "۱") is None


def test_word_matches_persian_letters_in_python():
    assert re.search(r"\w", "پ")
    assert re.search(r"\w", "_")
    assert re.search(r"\w", "-") is None


def test_whitespace_variants():
    for ch in [" ", "\t", "\n", "\r", "\f", "\v"]:
        assert re.search(r"\s", ch), f"\\s باید {ch!r} را بگیرد"


def test_shorthand_of_samples():
    assert shorthand_of("7") == {"d": True, "w": True, "s": False}
    assert shorthand_of("a") == {"d": False, "w": True, "s": False}
    assert shorthand_of("-") == {"d": False, "w": False, "s": False}
    assert shorthand_of(" ") == {"d": False, "w": False, "s": True}


def test_shorthand_of_rejects_long_input():
    with pytest.raises(ValueError):
        shorthand_of("ab")
