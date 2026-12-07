"""تست پاسخ‌های جلسهٔ ۷."""

import re

import pytest

from solutions import ANSWERS, find_whole_word


@pytest.mark.parametrize("answer", ANSWERS, ids=[f"ex{a['id']}" for a in ANSWERS])
def test_answers(answer):
    for text in answer["positives"]:
        assert re.search(answer["pattern"], text), f"تمرین {answer['id']}: {text!r}"
    for text in answer["negatives"]:
        assert not re.search(answer["pattern"], text), f"تمرین {answer['id']}: {text!r}"


def test_exercise_6_todo():
    pattern = re.compile(r"(^| )TODO\b")
    assert pattern.search("TODO: first")
    assert pattern.search("todo TODO: later")
    assert pattern.search("myTODO") is None


def test_exercise_8_latin_word():
    result = find_whole_word("a cat and concatenate", "cat")
    assert result["supported"] is True
    assert result["hits"] == [{"index": 2, "value": "cat"}]


def test_exercise_8_persian_word_works_in_python():
    result = find_whole_word("سلام دنیا", "سلام")
    assert result["supported"] is True
    assert result["hits"] == [{"index": 0, "value": "سلام"}]


def test_exercise_8_empty_term():
    assert find_whole_word("هر متنی", "") == {"supported": True, "hits": [], "reason": ""}
