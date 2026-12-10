"""تست الگوهای جلسهٔ ۲۵."""

import re

import pytest

from patterns import (
    CASES,
    count_non_empty_lines,
    first_match,
    is_single_code_point,
    matches,
    same_ignore_case,
)


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for text in case["positives"]:
        assert matches(case, text) is True, f"مثبت: {text}"
    for text in case["negatives"]:
        assert matches(case, text) is False, f"منفی: {text}"


def test_flag_i():
    assert first_match(r"^hello$", re.I, "HeLLo")["match"] == "HeLLo"
    assert first_match(r"^hello$", 0, "HeLLo") is None


def test_flag_m():
    assert re.findall(r"^.", "a\nb") == ["a"]
    assert re.findall(r"^.", "a\nb", re.M) == ["a", "b"]


def test_flag_s():
    assert re.search(r"^a.b$", "a\nb") is None
    assert re.search(r"^a.b$", "a\nb", re.S) is not None


def test_verbose_flag_ignores_spaces_and_comments():
    verbose = re.compile(
        r"""^\d{4}   # سال
-\d{2}        # ماه
-\d{2}$       # روز""",
        re.X,
    )
    assert verbose.search("2026-12-10") is not None
    assert verbose.search("2026-12-1") is None


def test_bad_flag_raises():
    with pytest.raises(ValueError):
        re.compile(r"a", re.L)


def test_code_point():
    assert re.fullmatch(r".", "😀") is not None
    assert len("😀") == 1
    assert is_single_code_point("😀") is True
    assert is_single_code_point("ab") is False


def test_count_non_empty_lines():
    assert count_non_empty_lines("a\n\nb\n") == 2
    assert count_non_empty_lines("") == 0
    assert count_non_empty_lines("\n\n") == 0


def test_same_ignore_case():
    assert same_ignore_case("Hello", "hELLo") is True
    assert same_ignore_case("Hello", "Hello!") is False
    assert same_ignore_case("a.b", "A.B") is True
    assert same_ignore_case("a.b", "axb") is False
