"""تست‌های پروژهٔ ۱۱: نرمال‌سازی تاریخ."""

from datenorm import normalize_date, normalize_digits


def test_persian_digits():
    assert normalize_digits("۱۴۰۳") == "1403"


def test_arabic_digits():
    assert normalize_digits("٢٠٢٤") == "2024"


def test_mixed_digits():
    assert normalize_digits("a۱2b٣") == "a12b3"


def test_slash_date():
    assert normalize_date("2024/05/03") == "2024-05-03"


def test_dot_date_single_digit():
    assert normalize_date("2024.7.9") == "2024-07-09"


def test_dash_date():
    assert normalize_date("2024-5-3") == "2024-05-03"


def test_persian_date():
    assert normalize_date("۱۴۰۳/۰۲/۱۵") == "1403-02-15"


def test_arabic_date():
    assert normalize_date("٢٠٢٤-٥-٣") == "2024-05-03"


def test_day_month_full_name():
    assert normalize_date("5 May 2024") == "2024-05-05"
    assert normalize_date("15 September 2024") == "2024-09-15"


def test_day_month_short_dot():
    assert normalize_date("Sept 1, 2024") == "2024-09-01"
    assert normalize_date("Jan. 3 2024") == "2024-01-03"


def test_month_first_comma():
    assert normalize_date("May 5, 2024") == "2024-05-05"
    assert normalize_date("December 25 2024") == "2024-12-25"


def test_compact_format():
    assert normalize_date("20240229") == "2024-02-29"


def test_leap_year():
    assert normalize_date("2024-02-29") == "2024-02-29"
    assert normalize_date("2023-02-29") is None


def test_invalid_day():
    assert normalize_date("2024-04-31") is None
    assert normalize_date("31 Apr 2024") is None


def test_invalid_month():
    assert normalize_date("2024-13-01") is None
    assert normalize_date("2024-00-10") is None
    assert normalize_date("Foo 5, 2024") is None


def test_garbage():
    assert normalize_date("hello") is None
    assert normalize_date("") is None
    assert normalize_date("2024/05") is None


def test_trim():
    assert normalize_date("  2024/05/03  ") == "2024-05-03"


def test_year_out_of_range_or_extra():
    assert normalize_date("999/05/03") is None
    assert normalize_date("2024-05-03-01") is None
