"""تست پاسخ‌های جلسهٔ ۶."""

import re

import pytest

from solutions import ANSWERS, filter_lines


@pytest.mark.parametrize("answer", ANSWERS, ids=[f"ex{a['id']}" for a in ANSWERS])
def test_answers(answer):
    for text in answer["positives"]:
        assert re.search(answer["pattern"], text, answer["flags"]), f"تمرین {answer['id']}: {text!r}"
    for text in answer["negatives"]:
        assert not re.search(answer["pattern"], text, answer["flags"]), f"تمرین {answer['id']}: {text!r}"


def test_exercise_5_blank_line_count():
    matches = list(re.finditer(r"^$", "a\n\nb\n\nc", re.MULTILINE))
    assert [m.start() for m in matches] == [2, 5]


def test_exercise_8_filter_lines():
    text = "\n".join(["GET /a 200", "GET /b 500", "POST /c 200", "GET /d 200;"])
    assert filter_lines(text, prefix="GET ", suffix="200") == [
        {"line": 1, "text": "GET /a 200"},
    ]
    assert filter_lines(text, prefix="GET ", suffix="200;") == [
        {"line": 4, "text": "GET /d 200;"},
    ]
    assert filter_lines(text, prefix="POST") == [{"line": 3, "text": "POST /c 200"}]


def test_exercise_8_prefix_is_literal():
    assert filter_lines("a.b 1\naxb 2", prefix="a.b") == [{"line": 1, "text": "a.b 1"}]
