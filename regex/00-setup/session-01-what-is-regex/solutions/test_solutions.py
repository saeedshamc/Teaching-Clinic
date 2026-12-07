"""تست پاسخ‌های جلسهٔ ۱."""

import pytest

from solutions import SOLVED, matches


@pytest.mark.parametrize("case", SOLVED, ids=[f"ex{s['id']}" for s in SOLVED])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text), f"تمرین {case['id']}: «{case['pattern']}» باید «{text}» را بگیرد"


@pytest.mark.parametrize("case", SOLVED, ids=[f"ex{s['id']}" for s in SOLVED])
def test_negatives(case):
    for text in case["negatives"]:
        assert not matches(case, text), f"تمرین {case['id']}: «{case['pattern']}» نباید «{text}» را بگیرد"


def test_every_answer_has_explanation():
    for case in SOLVED:
        assert len(case["answer"]) > 10, f"تمرین {case['id']} توضیح کافی ندارد"


def test_windows_path_requires_real_backslashes():
    re_case = SOLVED[7]
    assert matches(re_case, "C:\\temp\\new.txt")
    assert not matches(re_case, "C:/temp/new.txt")
