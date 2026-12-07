"""تست پاسخ پروژهٔ جلسهٔ ۸."""

from validators import (
    digit_runs,
    format_report,
    is_hex_color,
    is_iso_date,
    is_phone_digits,
    is_pin,
    is_year,
)


def test_year_and_pin():
    assert is_year("1403")
    assert not is_year("403")
    assert not is_year("14031")
    assert is_pin("0912")
    assert not is_pin("09a2")


def test_hex_color():
    assert is_hex_color("#a1b2c3")
    assert is_hex_color("#ABC123")
    assert not is_hex_color("#abc")
    assert not is_hex_color("a1b2c3")


def test_iso_date():
    assert is_iso_date("2026-12-07")
    assert not is_iso_date("2026-1-7")
    assert not is_iso_date("2026-12-07\n")


def test_phone_digits():
    assert is_phone_digits("1234567")
    assert is_phone_digits("123456789012345")
    assert not is_phone_digits("123456")
    assert not is_phone_digits("1234567890123456")
    assert not is_phone_digits("0912 123 4567")


def test_digit_runs():
    assert digit_runs("a1 bb22 c333") == ["1", "22", "333"]
    assert digit_runs("هیچ رقمی نیست") == []


def test_report():
    report = format_report(
        {
            "year": "1403",
            "pin": "0912",
            "hexColor": "#a1b2c3",
            "isoDate": "2026-12-07",
            "phoneDigits": "09121234567",
            "text": "a1 bb22 c333",
        }
    )
    assert 'isYear("1403") = true' in report
    assert 'digitRuns("a1 bb22 c333") = [1، 22، 333]' in report
