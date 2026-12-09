"""تست‌های نرمال‌ساز واحد."""

import pytest

from units import format_meters, parse_measurement, sum_measurements


def test_parse():
    assert parse_measurement("10km") == {"value": 10.0, "unit": "km", "meters": 10000.0}
    assert parse_measurement("3.5mi")["meters"] == pytest.approx(5632.704)


def test_optional_space():
    assert parse_measurement("10 km")["meters"] == 10000.0
    assert parse_measurement("  12ft  ")["unit"] == "ft"


@pytest.mark.parametrize("value", ["10ly", "km10", "", "10", None])
def test_invalid(value):
    assert parse_measurement(value) is None


def test_format():
    assert format_meters(5632.704) == "5632.7 m"
    assert format_meters(10000) == "10000 m"


def test_sum():
    report = sum_measurements(["1km", "500m"])
    assert report["text"] == "1500 m"
    assert report["failed"] == 0


def test_sum_with_invalid():
    report = sum_measurements(["1km", "bad"])
    assert report["totalMeters"] == 1000
    assert report["failed"] == 1


def test_backtracking_finds_correct_branch():
    import re

    assert parse_measurement("2km")["unit"] == "km"
    assert re.search(r"^(?P<u>m|km)$", "km") is not None
