"""تست پاسخ‌های جلسهٔ ۴۷."""

from solutions import clean_dates, clean_phones, kind, season


def test_kind():
    assert kind("+14155552671") == "phone"
    assert kind("2024-01-31") == "date"
    assert kind("hello") == "unknown"


def test_clean_phones():
    assert clean_phones(["+1 (415) 555-2671", "0014155552671", "123"]) == ["+14155552671"]


def test_clean_dates():
    assert clean_dates(["31/01/2024", "2024-01-31", "2024-02-31"]) == ["2024-01-31"]


def test_season():
    assert season("2024-01-31") == 1
    assert season("2024-12-01") == 4
    assert season("2024-13-01") is None


def test_season_boundaries():
    assert season("2024-03-31") == 1
    assert season("2024-04-01") == 2


def test_clean_dates_order():
    assert clean_dates(["2024-03-01", "01/03/2024"]) == ["2024-03-01"]
