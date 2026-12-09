"""تست پروژهٔ جلسهٔ ۲۲."""

from password import (
    RULES,
    check_password,
    explain,
    validate_password,
    validate_password_strict,
)


def test_rules_have_five_names():
    assert [name for name, _ in RULES] == ["lower", "upper", "digit", "symbol", "length"]


def test_strong_password_passes():
    assert check_password("Abc123!x") == {"ok": True, "missing": []}


def test_weak_password_lists_missing_rules():
    assert check_password("abc123") == {
        "ok": False,
        "missing": ["upper", "symbol", "length"],
    }


def test_missing_lower_only():
    assert check_password("ABCDEFG1!") == {"ok": False, "missing": ["lower"]}


def test_empty_input_fails_every_rule():
    result = check_password("")
    assert result["ok"] is False
    assert result["missing"] == ["lower", "upper", "digit", "symbol", "length"]


def test_none_input_does_not_throw():
    assert check_password(None)["ok"] is False


def test_validate_password_accepts_trailing_newline():
    assert validate_password("Abc123!x\n") is True


def test_validate_password_strict_accepts_trailing_newline_in_python():
    # Python `$` می‌تواند قبل از خط جدید پایانی بایستد؛ JS این کار را نمی‌کند.
    assert validate_password_strict("Abc123!x\n") is True


def test_validators_agree_on_plain_strong_password():
    assert validate_password("Abc123!x") is True
    assert validate_password_strict("Abc123!x") is True


def test_validators_reject_missing_class():
    assert validate_password("abcdefg1!") is False
    assert validate_password_strict("abcdefg1!") is False


def test_explain_returns_ok_or_list():
    assert explain("Abc123!x") == "ok"
    assert explain("abc") == "upper,digit,symbol,length"
