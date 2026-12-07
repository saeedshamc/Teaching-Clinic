"""تست پاسخ‌های جلسهٔ ۹."""

import re

import pytest

from solutions import ANSWERS, find_blocks, text_to_pattern


@pytest.mark.parametrize("answer", ANSWERS, ids=[f"ex{a['id']}" for a in ANSWERS])
def test_answers(answer):
    for text in answer["positives"]:
        assert re.search(answer["pattern"], text), f"تمرین {answer['id']}: {text!r}"
    for text in answer["negatives"]:
        assert not re.search(answer["pattern"], text), f"تمرین {answer['id']}: {text!r}"


def test_exercise_7_multiline_literal():
    text = "خط اول [x]\nخط دوم (y)"
    pattern = text_to_pattern(text)
    assert re.search(pattern, text)
    assert re.search(pattern, "خط اول [x]\nخط دوم (z)") is None


def test_exercise_8_blocks():
    text = "مقدمه\nBEGIN\nمحتوا\nEND\nمیان\nBEGIN\nمحتوا\nEND"
    assert find_blocks(text, "BEGIN\nمحتوا\nEND") == [
        {"index": 6, "line": 2},
        {"index": 27, "line": 6},
    ]


def test_exercise_8_missing_and_empty():
    assert find_blocks("متن ساده", "BEGIN\nEND") == []
    assert find_blocks("هر متن", "") == []
