"""تست پاسخ‌های جلسهٔ ۳."""

import re

import pytest

from solutions import ANSWERS, find_literal_occurrences, literal_pattern


@pytest.mark.parametrize("answer", ANSWERS, ids=[f"ex{a['id']}" for a in ANSWERS])
def test_patterns(answer):
    for text in answer["positives"]:
        assert re.search(answer["pattern"], text), f"تمرین {answer['id']}: «{text}» باید گرفته شود"
    for text in answer["negatives"]:
        assert not re.search(answer["pattern"], text), f"تمرین {answer['id']}: «{text}» نباید گرفته شود"


def test_exercise_7_escape():
    assert literal_pattern("a.b") == r"a\.b"
    assert literal_pattern("1+1") == r"1\+1"
    assert re.search(literal_pattern("a.b"), "axb") is None


def test_exercise_8_counts():
    text = "قیمت 1+1=2 و بعد 1+1=3 و در آخر 11=11"
    assert find_literal_occurrences(text, "1+1") == [
        {"value": "1+1", "index": 5},
        {"value": "1+1", "index": 17},
    ]
    assert find_literal_occurrences(text, "a.b") == []
    assert find_literal_occurrences("متن", "") == []
