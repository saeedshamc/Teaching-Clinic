"""تست معادل‌های پایتون جلسهٔ ۴۰."""

import re

import pytest

from patterns import CASES, count_matches, files_with, first_match_line


def test_six_cases():
    assert len(CASES) == 6


@pytest.mark.parametrize("index", range(len(CASES)))
def test_case_examples(index):
    case = CASES[index]
    for value in case["positives"]:
        assert re.search(case["pattern"], value) is not None, f"مثبت: {value}"
    for value in case["negatives"]:
        assert re.search(case["pattern"], value) is None, f"منفی: {value}"


def test_count_matches():
    assert count_matches(["a1b22", "x"], r"[0-9]") == 3
    assert count_matches(["abc"], r"[0-9]") == 0


def test_files_with():
    files = {"a.txt": "cat", "b.md": "dog", "c.js": "concat"}
    assert files_with(files, r"\bcat\b") == ["a.txt"]


def test_first_match_line():
    assert first_match_line(["no", "cat", "cat"], r"\bcat\b") == 2
    assert first_match_line(["no"], r"\bcat\b") is None


def test_multiline():
    assert re.search(r"a\nb", "a\nb") is not None
    assert re.search(r"a\nb", "ab") is None
