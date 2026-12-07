"""تست پاسخ‌های جلسهٔ ۵."""

import re

import pytest

from solutions import ANSWERS, compatibility_hazards


@pytest.mark.parametrize("answer", ANSWERS, ids=[f"ex{a['id']}" for a in ANSWERS])
def test_answers(answer):
    for text in answer["positives"]:
        assert re.search(answer["pattern"], text), f"تمرین {answer['id']}: «{text}»"
    for text in answer["negatives"]:
        assert not re.search(answer["pattern"], text), f"تمرین {answer['id']}: «{text}»"


def test_exercise_4_persian_class():
    assert re.search(r"[\u0600-\u06FF]", "پ")
    assert re.search(r"[\u0600-\u06FF]", "a") is None


def test_exercise_8_hazards():
    hazards = compatibility_hazards("a1 ۱ ب")
    assert any("۱" in h and "\\d" in h for h in hazards)
    assert any("ب" in h and "\\w" in h for h in hazards)
    assert compatibility_hazards("a1 b2") == []
