"""تست پاسخ پروژهٔ جلسهٔ ۱."""

from pathlib import Path

from text_inspector import format_report, inspect

TEXT = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")


def test_counts_are_correct():
    dates, errors, products = inspect(TEXT)
    assert dates["label"] == "تاریخ میلادی"
    assert dates["count"] == 3
    assert errors["count"] == 1
    assert products["count"] == 3


def test_first_index_is_correct():
    dates, errors, _ = inspect(TEXT)
    assert TEXT[dates["firstIndex"] : dates["firstIndex"] + 10] == "2026-12-07"
    assert errors["firstIndex"] == TEXT.index("ERROR:")


def test_rule_without_match():
    (none,) = inspect("هیچ تاریخ و کدی اینجا نیست", [
        {"label": "کد محصول", "source": r"PRD-\d\d\d", "flags": 0}
    ])
    assert none["count"] == 0
    assert none["firstIndex"] == -1
    assert none["sample"] is None


def test_report_marks_missing_rule():
    rules = [{"label": "کد محصول", "source": r"PRD-\d\d\d", "flags": 0}]
    report = format_report("متن ساده", inspect("متن ساده", rules))
    assert "کد محصول | بدون match" in report


def test_negative_example_slash_date():
    (dates,) = inspect("2026/12/07", [
        {"label": "تاریخ میلادی", "source": r"\d\d\d\d-\d\d-\d\d", "flags": 0}
    ])
    assert dates["count"] == 0
