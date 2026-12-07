"""تست پاسخ پروژهٔ جلسهٔ ۶."""

from pathlib import Path

from line_filter import analyze, format_report

TEXT = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")


def test_analyze_sample():
    result = analyze(TEXT)
    assert result["total"] == 6
    assert result["getLines"] == [1, 3]
    assert result["okLines"] == [1, 3]
    assert result["blankLines"] == [4]


def test_get_inside_line_is_ignored():
    result = analyze("POST /x GET /y 200\nGET /z 200")
    assert result["getLines"] == [2]


def test_2001_is_not_200():
    result = analyze("GET /a 2001\nGET /b 200")
    assert result["okLines"] == [2]


def test_report_blank_lines():
    report = format_report(analyze("a\n\nb"))
    assert "خطوط خالی: خط 2" in report


def test_no_trailing_newline():
    result = analyze("GET /a 200")
    assert result["total"] == 1
    assert result["getLines"] == [1]
