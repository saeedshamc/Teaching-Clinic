"""تست‌های اعتبارسنج فرم."""

import re

import pytest

from form_validator import RULES, normalize, validate_form

VALID = {
    "username": "user_1",
    "mobile": "09121234567",
    "postcode": "12345-67890",
    "plate": "12A345-67",
    "invoice": "INV-2024-07",
}


def test_valid_form():
    report = validate_form(VALID)
    assert report["ok"] is True
    assert report["errors"] == {}
    assert report["checked"] == 5


def test_empty_field():
    report = validate_form({**VALID, "mobile": "   "})
    assert report["ok"] is False
    assert "خالی" in report["errors"]["mobile"]
    assert report["checked"] == 4


def test_trim():
    assert validate_form({**VALID, "username": "  user_1  "})["ok"] is True
    assert normalize(None) == ""


def test_multiple_errors():
    report = validate_form({**VALID, "username": "ab", "plate": "12a345-67"})
    assert sorted(report["errors"]) == ["plate", "username"]


def test_order():
    report = validate_form({"plate": "bad", "username": "ab"}, order=["username"])
    assert list(report["errors"]) == ["username"]


def test_unknown_field():
    with pytest.raises(KeyError):
        validate_form({"email": "a@b.c"}, order=["email"])


def test_all_rules_anchored():
    for name, (pattern, _message) in RULES.items():
        assert pattern.pattern.startswith("^"), name
        assert pattern.pattern.endswith("$"), name


def test_unicode_digits_but_ascii_prefix():
    # \d در Python یونیکد-aware است و ارقام فارسی را می‌گیرد...
    assert re.search(r"^\d{11}$", "۰۹۱۲۱۲۳۴۵۶۷") is not None
    # ...ولی پیشوند 09 در الگوی موبایل متنی و اسکی است، پس کل رشته رد می‌شود.
    assert validate_form({**VALID, "mobile": "۰۹۱۲۱۲۳۴۵۶۷"})["ok"] is False
