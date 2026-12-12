"""تست‌های جلسهٔ ۴۹."""

from password import has_repeats, has_space, is_strong, is_valid, mask, missing_rules, score


def test_strong_password():
    assert is_valid("Str0ng!Pass") is True
    assert is_strong("Str0ng!Pass") is True


def test_missing_rules():
    assert missing_rules("short") == ["length", "upper", "digit", "symbol"]
    assert missing_rules("alllowercase") == ["upper", "digit", "symbol"]
    assert missing_rules("NOLOWER1!") == ["lower"]


def test_length_boundary():
    assert is_valid("Abcdef1!") is True
    assert is_valid("Abcdef1") is False
    assert is_valid("Aa1!" + "x" * 61) is False


def test_no_space():
    assert is_valid("Abc def1!") is False
    assert has_space("Abc def1!") is True


def test_repeats():
    assert has_repeats("aaa1!xyz") is True
    assert has_repeats("Aaa1!xyz") is False
    assert has_repeats("Aa1!xyza") is False


def test_is_strong():
    assert is_strong("alllower1!") is False
    assert is_strong("Abcdef1!") is True


def test_score():
    assert score("short") == 0
    assert score("alllower") == 2
    assert score("Alllower1") == 4
    assert score("Alllower1!") == 5


def test_mask():
    assert mask("Str0ng!Pass") == "S*********s"
    assert mask("ab") == "ab"
    assert mask("") == ""


def test_symbol_with_unicode():
    assert is_valid("Abcdefg1\u00e9") is True


def test_ten_char_min():
    assert is_valid("Abcdef1!x") is True


def test_digit_only():
    assert missing_rules("12345678") == ["lower", "upper", "symbol"]


def test_upper_only():
    assert missing_rules("ABCDEFGH") == ["lower", "digit", "symbol"]


def test_dot_does_not_match_newline():
    assert is_valid("Abcde1!\nxyz") is False


def test_mask_single_char():
    assert mask("a") == "*"


def test_score_max():
    assert score("Str0ng!Pass") == 5
