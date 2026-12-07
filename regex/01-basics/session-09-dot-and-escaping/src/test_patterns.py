"""تست الگوهای جلسهٔ ۹."""

import re

import pytest

from patterns import CASES, matches, text_to_pattern


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text), f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert not matches(case, text), f"{case['pattern']} نباید {text!r} را بگیرد"


def test_dot_versus_dotall():
    assert re.search(r"a.b", "a\nb") is None
    assert re.search(r"a.b", "a\nb", re.DOTALL)
    assert re.search(r"a[\s\S]b", "a\nb")


def test_dot_is_exactly_one_character():
    assert re.search(r"a.b", "ab") is None
    assert re.search(r"a.b", "axxb") is None
    assert re.search(r"a.b", "axb")


def test_python_dot_only_stops_at_newline():
    # در Python فقط \n باعث توقف نقطه می‌شود؛ \r کاراکتر عادی است
    assert re.search(r"a.b", "a\rb")
    assert re.search(r"a.b", "a\u2028b")


def test_text_to_pattern_multiline():
    text = "a.b\nc*d"
    pattern = text_to_pattern(text)
    assert re.search(pattern, text)
    assert re.search(pattern, "axb\nc*d") is None
    assert r"\n" in pattern
