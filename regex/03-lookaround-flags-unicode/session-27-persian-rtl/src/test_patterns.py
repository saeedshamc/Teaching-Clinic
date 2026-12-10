"""تست الگوهای جلسهٔ ۲۷."""

import re

import pytest

from patterns import (
    CASES,
    count_words,
    has_tatweel,
    has_zwnj,
    remove_bidi_marks,
    strip_diacritics,
)


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for text in case["positives"]:
        assert matches(case, text) is True, f"مثبت: {text}"
    for text in case["negatives"]:
        assert matches(case, text) is False, f"منفی: {text}"


def test_zwnj_is_a_separate_character():
    assert len("می\u200cخواهم") == 8
    assert "می\u200cخواهم".index("\u200c") == 2
    assert has_zwnj("می\u200cخواهم") is True
    assert has_zwnj("می خواهم") is False


def test_strip_diacritics():
    assert strip_diacritics("مُحَمَّد") == "محمد"
    assert strip_diacritics("بَ") == "ب"
    assert strip_diacritics("") == ""


def test_remove_bidi_marks():
    assert remove_bidi_marks("\u200Fمتن\u200E") == "متن"
    assert remove_bidi_marks("\u202Bمتن") == "متن"
    assert remove_bidi_marks("متن") == "متن"


def test_count_words():
    assert count_words("می\u200cخواهم بروم") == 2
    assert count_words("  ") == 0
    assert count_words("") == 0


def test_tatweel():
    assert has_tatweel("ســـلام") is True
    assert has_tatweel("سلام") is False


def test_persian_letters_differ_from_arabic():
    assert re.search(r"^[یک]+$", "یکی") is not None
    assert re.search(r"^[یک]+$", "يكي") is None
