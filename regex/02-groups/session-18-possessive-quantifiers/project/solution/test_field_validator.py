"""تست‌های اعتبارسنج فیلد."""

import pytest

from field_validator import RULES, normalize, supports_possessive, validate

VALID = {"title": '"report"', "code": "1024", "email": "a@b.co"}


def test_valid():
    report = validate(VALID)
    assert report["ok"] is True
    assert report["errors"] == {}
    assert report["checked"] == 3


def test_multiple_errors():
    report = validate({"title": "abc", "code": "12a", "email": "a@b.co"})
    assert sorted(report["errors"]) == ["code", "title"]


def test_empty_field():
    report = validate({**VALID, "code": "  "})
    assert "خالی" in report["errors"]["code"]
    assert report["checked"] == 2


def test_quoted_title():
    assert validate({**VALID, "title": '"a"b"'})["ok"] is False
    assert validate({**VALID, "title": '""'})["ok"] is True


def test_unknown_field():
    with pytest.raises(KeyError):
        validate({"x": "1"}, order=["x"])


def test_all_rules_anchored():
    for name, (pattern, _message) in RULES.items():
        assert pattern.pattern.startswith("^"), name
        assert pattern.pattern.endswith("$"), name


def test_possessive_supported():
    assert supports_possessive() is True
