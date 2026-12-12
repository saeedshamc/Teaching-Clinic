"""تست پاسخ‌های جلسهٔ ۵۵."""

from solutions import audit, blocked_count, form_ok, validate_field, validate_form


def test_valid_fields():
    assert validate_field("email", "a@b.co")["valid"] is True
    assert validate_field("username", "ali_1")["valid"] is True
    assert validate_field("phone", "+989123456789")["valid"] is True


def test_invalid_fields():
    assert validate_field("email", "nope")["valid"] is False
    assert validate_field("username", "ab")["valid"] is False


def test_length_cap():
    assert validate_field("username", "a" * 30) == {"valid": False, "reason": "too-long"}
    assert validate_field("email", "a" * 300 + "@b.co")["reason"] == "too-long"


def test_unknown_field():
    assert validate_field("age", "20") == {"valid": False, "reason": "unknown-field"}


def test_form():
    assert form_ok({"email": "a@b.co", "username": "ali"}) is True
    assert validate_form({"email": "nope"})["email"]["reason"] == "format"


def test_audit():
    assert audit(["^(a+)+$"])[0]["risky"] is True
    assert blocked_count([{"blocked": True}, {"reason": "too-long"}, {}]) == 2
