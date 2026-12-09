"""تست پاسخ‌های جلسهٔ ۱۱."""

import re

import pytest

from solutions import (
    optional_part,
    parse_date,
    parse_host_port,
    parse_price,
    to_dmy,
)


def test_parse_date():
    assert parse_date("2024-07-15") == {"year": "2024", "month": "07", "day": "15"}
    assert parse_date(" 1999-01-01 ") == {"year": "1999", "month": "01", "day": "01"}
    assert parse_date("2024-7-15") is None
    assert parse_date("2024/07/15") is None
    assert parse_date(None) is None


def test_parse_date_does_not_check_ranges():
    assert parse_date("2024-13-45") == {"year": "2024", "month": "13", "day": "45"}


def test_to_dmy():
    assert to_dmy("2024-07-15") == "15/07/2024"
    assert to_dmy("2024-7-15") == "2024-7-15"


def test_dollar_is_literal_in_python_replacement():
    # $1 در Python معنی ندارد؛ خروجی همان متن قالب است.
    assert to_dmy("2024-07-15") != "$3/$2/$1"
    assert re.sub(r"(\d{4})-(\d{2})-(\d{2})", r"$3/$2/$1", "2024-07-15") == "$3/$2/$1"


def test_parse_host_port():
    assert parse_host_port("localhost:3000") == {"host": "localhost", "port": 3000}
    assert parse_host_port("localhost") is None
    assert parse_host_port("localhost:8") is None


def test_parse_price():
    assert parse_price("1200.50") == 1200.5
    assert parse_price("0.99") == 0.99
    assert parse_price("1200.5") is None
    assert parse_price("1200.500") is None


def test_optional_group_is_none():
    assert optional_part("123") == {"first": "123", "second": None}
    assert optional_part("123-456") == {"first": "123", "second": "456"}
    assert optional_part("12") is None
