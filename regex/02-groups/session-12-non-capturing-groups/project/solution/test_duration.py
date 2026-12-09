"""تست‌های پارسر مدت زمان."""

import pytest

from duration import DURATION, format_seconds, parse_duration, sum_durations, to_seconds


def test_parse_all_units():
    assert parse_duration("2h15m10s") == {"hours": 2, "minutes": 15, "seconds": 10}
    assert parse_duration("1h30m") == {"hours": 1, "minutes": 30, "seconds": 0}
    assert parse_duration("45s") == {"hours": 0, "minutes": 0, "seconds": 45}
    assert parse_duration(" 1h ") == {"hours": 1, "minutes": 0, "seconds": 0}


@pytest.mark.parametrize("value", ["", "   ", "1x", "30m1h", "1h 30m", None])
def test_reject(value):
    assert parse_duration(value) is None


def test_pattern_matches_empty_string():
    assert DURATION.search("") is not None


def test_to_seconds():
    assert to_seconds({"hours": 1, "minutes": 30, "seconds": 0}) == 5400
    assert to_seconds({"seconds": 45}) == 45


def test_format_seconds():
    assert format_seconds(5400) == "1h30m"
    assert format_seconds(3661) == "1h1m1s"
    assert format_seconds(45) == "45s"
    assert format_seconds(0) == "0s"


def test_sum():
    report = sum_durations(["1h30m", "45s", "1h"])
    assert report == {"totalSeconds": 9045, "text": "2h30m45s", "failed": 0}


def test_sum_with_bad_input():
    report = sum_durations(["1h", "bad"])
    assert report["totalSeconds"] == 3600
    assert report["failed"] == 1
