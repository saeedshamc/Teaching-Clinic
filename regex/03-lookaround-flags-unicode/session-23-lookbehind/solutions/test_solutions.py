"""تست پاسخ‌های جلسهٔ ۲۳."""

import pytest

from solutions import (
    after_px,
    amount_after_sign,
    dash_between_digits,
    not_after_px,
    position_between,
    thousands,
    version_after_at,
    words_after_space,
)


def test_after_px():
    assert after_px("12px34") == "34"
    assert after_px("34px") is None


def test_not_after_px():
    assert not_after_px("12px34") == "12"
    # تله: موتور به عقب می‌رود؛ پس '3' قبل '4' نیست.
    assert not_after_px("px34") == "4"
    assert not_after_px("px") is None


def test_amount_after_sign():
    assert amount_after_sign("$12.50") == "12.50"
    assert amount_after_sign("€7") == "7"
    assert amount_after_sign("12.50$") is None


def test_dash_between_digits():
    assert dash_between_digits("2024-01-02") is True
    assert dash_between_digits("2024- 01") is False
    assert dash_between_digits("-01") is False


def test_position_between():
    assert position_between("a1") == {"index": 1, "length": 0}
    assert position_between("ab") is None


def test_thousands():
    assert thousands("1234567") == "1,234,567"
    assert thousands("123") == "123"
    assert thousands("") == ""


def test_words_after_space():
    assert words_after_space("ab cd ef") == ["cd", "ef"]
    assert words_after_space("ab") == []


def test_version_after_at():
    assert version_after_at("pkg@1.2.3") == "1.2.3"
    assert version_after_at("pkg@1.2") is None


def test_variable_length_lookbehind_is_rejected():
    import re

    with pytest.raises(re.error, match="fixed-width"):
        re.compile(r"(?<=@\w*)\d")
