"""تست‌های پروژهٔ ۱۲: بازهٔ زمانی."""

from duration import format_duration, parse_duration


def test_hours_minutes_spaced():
    assert parse_duration("1h 30m") == 5400


def test_hours_minutes_joined():
    assert parse_duration("1h30m") == 5400


def test_full_units():
    assert parse_duration("2 days 4 hours") == 187200


def test_seconds_minutes():
    assert parse_duration("90s") == 90
    assert parse_duration("2 minutes 5 seconds") == 125


def test_fractional():
    assert parse_duration("1.5h") == 5400


def test_week_not_supported():
    assert parse_duration("1w") is None


def test_case_insensitive():
    assert parse_duration("2 HOURS") == 7200


def test_clock_minutes():
    assert parse_duration("1:30") == 5400
    assert parse_duration("2:15") == 8100


def test_clock_hms():
    assert parse_duration("1:02:03") == 3723


def test_clock_invalid():
    assert parse_duration("1:99") is None
    assert parse_duration("1:30:99") is None


def test_iso8601():
    assert parse_duration("PT1H30M") == 5400
    assert parse_duration("P1DT2H") == 93600
    assert parse_duration("PT45S") == 45


def test_iso_empty():
    assert parse_duration("PT") is None
    assert parse_duration("P") is None


def test_empty_and_bare_number():
    assert parse_duration("") is None
    assert parse_duration("5") is None


def test_unknown_rest():
    assert parse_duration("1h banana") is None
    assert parse_duration("abc") is None


def test_comma_separator():
    assert parse_duration("1h, 30m") == 5400


def test_format_zero():
    assert format_duration(0) == "0s"


def test_format_seconds():
    assert format_duration(45) == "45s"
    assert format_duration(90) == "1m 30s"


def test_format_hours_days():
    assert format_duration(3661) == "1h 1m 1s"
    assert format_duration(90061) == "1d 1h 1m 1s"


def test_format_negative():
    assert format_duration(-90) == "-1m 30s"


def test_format_rounds():
    assert format_duration(59.6) == "1m"


def test_round_trip():
    for value in [1, 60, 61, 3600, 5400, 86400, 90061]:
        assert parse_duration(format_duration(value)) == value
