"""تست پاسخ‌های جلسهٔ ۱۰."""

import re

import pytest

from solutions import (
    is_ipv4,
    is_mobile,
    is_postal_code,
    is_time_with_two_patterns,
    is_username,
    is_version,
)


@pytest.mark.parametrize(
    "value,expected",
    [
        ("1234567890", True),
        ("12345-67890", True),
        ("  12345-67890  ", True),
        ("123456789", False),
        ("12345 67890", False),
        ("", False),
        (None, False),
    ],
)
def test_postal_code(value, expected):
    assert is_postal_code(value) is expected


@pytest.mark.parametrize(
    "value,expected",
    [("09121234567", True), ("0912123456", False), ("091212345678", False), (None, False)],
)
def test_mobile(value, expected):
    assert is_mobile(value) is expected


def test_username_length():
    assert is_username("abc") is True
    assert is_username("ab") is False
    assert is_username("a" * 16) is True
    assert is_username("a" * 17) is False


def test_ipv4_is_shape_only():
    assert is_ipv4("192.168.1.1") is True
    assert is_ipv4("999.999.999.999") is True
    assert is_ipv4("1.2.3") is False


def test_version():
    assert is_version("v1.2.3") is True
    assert is_version("1.2.3") is True
    assert is_version("v1.2") is False


def test_time_needs_two_patterns():
    assert is_time_with_two_patterns("00:00") is True
    assert is_time_with_two_patterns("23:59") is True
    assert is_time_with_two_patterns("24:00") is False
    assert is_time_with_two_patterns("29:59") is False
    # الگوی تک‌بخشی، 24:00 را اشتباهاً قبول می‌کند.
    assert re.search(r"^[0-2]\d:[0-5]\d$", "24:00") is not None
