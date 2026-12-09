"""تست پاسخ‌های جلسهٔ ۱۲."""

import re

from solutions import format_duration, parse_duration, shape_only_date


def test_capturing_vs_non_capturing():
    assert re.search(r"(ab)+", "ababab").groups() == ("ab",)
    assert re.search(r"(?:ab)+", "ababab").groups() == ()


def test_non_capturing_inside_capturing():
    assert re.search(r"^((?:ab)+)$", "ababab").groups() == ("ababab",)


def test_shape_only_date():
    assert shape_only_date("2024-07-15") is True
    assert shape_only_date("2024-7-15") is False
    assert re.search(r"^\d{4}(?:-\d{2}){2}$", "2024-07-15").groups() == ()


def test_repeated_capturing_keeps_last_block():
    m = re.search(r"^([A-Z]{2}\d{3})+$", "AB123CD456")
    assert m.groups() == ("CD456",)


def test_parse_duration():
    assert parse_duration("2h15m10s") == {"hours": 2, "minutes": 15, "seconds": 10}
    assert parse_duration("1h30m") == {"hours": 1, "minutes": 30, "seconds": 0}
    assert parse_duration("45s") == {"hours": 0, "minutes": 0, "seconds": 45}


def test_parse_duration_rejects_empty():
    assert parse_duration("") is None
    assert parse_duration("   ") is None
    assert parse_duration("abc") is None
    assert parse_duration("30m1h") is None


def test_format_duration():
    assert format_duration(hours=1, minutes=30) == "1h30m"
    assert format_duration(seconds=45) == "45s"
    assert format_duration() == "0s"
