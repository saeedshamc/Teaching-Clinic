"""تست‌های جلسهٔ ۴۷."""

import re

from phone_date import (
    ISO_DATE_RE,
    extract_dates,
    iran_mobile_to_e164,
    is_real_date,
    is_valid_date,
    is_valid_iran_mobile,
    is_valid_phone,
    normalize_phone,
    parse_date,
    to_iso,
)


def test_valid_phone():
    for value in ["+989123456789", "+14155552671", "+44 20 7946 0958", "0014155552671"]:
        assert is_valid_phone(value) is True, value


def test_invalid_phone():
    for value in ["", "123", "+0123456789", "+1 234", "0912-abc-6789"]:
        assert is_valid_phone(value) is False, value


def test_normalize_phone():
    assert normalize_phone(" +1 (415) 555-2671 ") == "+14155552671"
    assert normalize_phone("00 98 912 345 6789") == "+989123456789"


def test_iran_mobile():
    assert is_valid_iran_mobile("09123456789") is True
    assert is_valid_iran_mobile("+98 912 345 6789") is True
    assert is_valid_iran_mobile("00989123456789") is True
    assert is_valid_iran_mobile("0912345678") is False
    assert iran_mobile_to_e164("0912 345 6789") == "+989123456789"
    assert iran_mobile_to_e164("02188776655") is None


def test_iso_date_shape():
    assert is_valid_date("2024-01-31") is True
    assert is_valid_date("2024-02-31") is True
    assert is_valid_date("2024-13-01") is False
    assert is_valid_date("2024-1-1") is False


def test_real_date():
    assert is_real_date("2024-02-31") is False
    assert is_real_date("2024-02-29") is True
    assert is_real_date("31/02/2024") is False


def test_parse_date():
    assert parse_date("31/01/2024") == {"year": 2024, "month": 1, "day": 31}
    assert parse_date("2024-01-31")["day"] == 31
    assert parse_date("nope") is None


def test_to_iso():
    assert to_iso("31/01/2024") == "2024-01-31"
    assert to_iso("05/03/2024") == "2024-03-05"
    assert to_iso("2024-02-31") is None


def test_extract_dates():
    assert extract_dates("شروع 2024-01-31 و پایان 2024-02-29 است") == ["2024-01-31", "2024-02-29"]


def test_phone_with_persian_digits():
    assert is_valid_phone("۰۹۱۲۳۴۵۶۷۸۹") is False


def test_dollar_vs_absolute_end():
    assert re.match(r"^\d{4}-\d{2}-\d{2}$", "2024-01-31\n") is not None
    assert ISO_DATE_RE.match("2024-01-31\n") is None


def test_year_only():
    assert is_valid_date("2024") is False


def test_local_date_one_digit():
    assert parse_date("1/2/2024") == {"year": 2024, "month": 2, "day": 1}


def test_extract_dates_needs_boundaries():
    assert extract_dates("12024-01-311") == []
