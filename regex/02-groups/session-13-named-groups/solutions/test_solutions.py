"""تست پاسخ‌های جلسهٔ ۱۳."""

import re

from solutions import date_parts, drop_empty, phone_parts, to_dmy


def test_date_parts():
    assert date_parts("2024-07-15") == {"year": "2024", "month": "07", "day": "15"}
    assert date_parts("2024-7-15") is None


def test_to_dmy():
    assert to_dmy("2024-07-15") == "15/07/2024"
    assert to_dmy("2024-7-15") is None
    assert to_dmy(None) is None


def test_phone_parts():
    assert phone_parts("09121234567") == {"phone": "09121234567", "ext": None}
    assert phone_parts("09121234567 ext 22") == {"phone": "09121234567", "ext": "22"}
    assert phone_parts("0912123456") is None


def test_drop_empty():
    m = re.search(r"^(?P<a>\d+)(?:-(?P<b>\d+))?$", "12")
    assert drop_empty(m.groupdict()) == {"a": "12"}
    assert list(m.groupdict()) == ["a", "b"]


def test_names_equal_numbers():
    m = re.search(r"^(?P<year>\d{4})-(?P<month>\d{2})$", "2024-07")
    assert m.group("year") == m.group(1)
    assert m.group("month") == m.group(2)
