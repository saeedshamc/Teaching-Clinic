"""تست پاسخ‌های جلسهٔ ۸."""

import re

import pytest

from solutions import ANSWERS, digit_runs


@pytest.mark.parametrize("answer", ANSWERS, ids=[f"ex{a['id']}" for a in ANSWERS])
def test_answers(answer):
    for text in answer["positives"]:
        assert re.search(answer["pattern"], text), f"تمرین {answer['id']}: {text!r}"
    for text in answer["negatives"]:
        assert not re.search(answer["pattern"], text), f"تمرین {answer['id']}: {text!r}"


def test_exercise_5_unbounded_minimum():
    assert re.search(r"^\d{3,}$", "1234567890")
    assert re.search(r"^\d{3,}$", "99") is None


def test_exercise_8_digit_runs():
    assert digit_runs("a1 bb22 c333") == [
        {"value": "1", "length": 1, "index": 1},
        {"value": "22", "length": 2, "index": 5},
        {"value": "333", "length": 3, "index": 9},
    ]
    assert digit_runs("بدون رقم") == []


def test_exercise_8_persian_digits_in_python():
    # در Python، \d ارقام فارسی را هم می‌گیرد
    assert digit_runs("عدد ۱۲۳") == [{"value": "۱۲۳", "length": 3, "index": 4}]
