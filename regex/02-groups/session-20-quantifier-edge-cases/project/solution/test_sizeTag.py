"""تست پروژهٔ جلسهٔ ۲۰."""

import pytest

from sizeTag import format_size, is_valid_size, parse_size


def test_simple_labels():
    assert parse_size("40B") == {"amount": 40.0, "unit": "B"}
    assert parse_size("512MB") == {"amount": 512.0, "unit": "MB"}


def test_decimals():
    assert parse_size("1.5GB") == {"amount": 1.5, "unit": "GB"}
    assert parse_size("2.25KB") == {"amount": 2.25, "unit": "KB"}


def test_trailing_dot():
    assert parse_size("1.GB") == {"amount": 1.0, "unit": "GB"}


def test_three_decimals_rejected():
    assert parse_size("1.234MB") is None


def test_missing_unit():
    assert parse_size("12") is None
    assert parse_size("12TB") is None


def test_spaces_and_case():
    assert parse_size("  2kb ") == {"amount": 2.0, "unit": "KB"}


def test_negative_rejected():
    assert parse_size("-1GB") is None


def test_format():
    assert format_size({"amount": 1.5, "unit": "GB"}) == "1.5GB"
    assert format_size({"amount": 1, "unit": "B"}) == "1B"
    assert format_size({"amount": 1.234, "unit": "MB"}) == "1.23MB"


def test_format_bad_input():
    assert format_size({"amount": -1, "unit": "GB"}) is None
    assert format_size({"amount": 1, "unit": "TB"}) is None
    assert format_size(None) is None


@pytest.mark.parametrize("text", ["1.5GB", "512MB", "40B", "2.25KB"])
def test_round_trip(text):
    assert format_size(parse_size(text)) == text


def test_is_valid():
    assert is_valid_size("1.5GB") is True
    assert is_valid_size("1.GB") is True
    assert is_valid_size("1.234MB") is False
