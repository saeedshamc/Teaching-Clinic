"""تست پاسخ پروژهٔ جلسهٔ ۵."""

from shorthand_audit import classify, format_report, hazards


def test_classify_in_python_engine():
    # در Python حرف و رقم فارسی هر دو \w هستند و رقم فارسی \d هم هست
    assert classify("a1 ب ۱ 2") == {"digit": 3, "word": 5, "space": 3, "other": 0}


def test_ascii_text_has_no_hazards():
    assert hazards("a1 b2") == []
    assert "خطرها: هیچ" in format_report("a1 b2")


def test_non_ascii_digit_and_letter_are_hazards():
    rows = hazards("a1 ب ۱ 2")
    assert len(rows) == 2
    assert any(row.startswith("۱:") and "\\d" in row for row in rows)
    assert any(row.startswith("ب:") and "\\w" in row for row in rows)


def test_no_duplicate_hazards():
    # ۱۱ یک رقم یکسان است، ی و ب دو حرف متفاوت
    assert len(hazards("۱۱یب")) == 3


def test_report_format():
    report = format_report("123")
    assert "ارقام (\\d): 3" in report
    assert "سایر: 0" in report
