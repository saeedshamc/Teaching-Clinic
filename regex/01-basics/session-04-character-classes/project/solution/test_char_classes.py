"""تست پاسخ پروژهٔ جلسهٔ ۴."""

import pytest

from char_classes import class_of, classify, format_report


def test_class_of_samples():
    assert class_of("a") == ["lower", "letter", "vowel", "hex", "word"]
    assert class_of("F") == ["upper", "letter", "hex", "word"]
    assert class_of("7") == ["digit", "hex", "word"]
    assert class_of("#") == []
    assert class_of("پ") == []


def test_class_of_single_character_only():
    with pytest.raises(ValueError, match="فقط یک کاراکتر"):
        class_of("ab")
    with pytest.raises(ValueError, match="فقط یک کاراکتر"):
        class_of("")


def test_classify_counts():
    result = classify("Hello 123 #tag!")
    counts = result["counts"]
    assert counts["digit"] == 3
    assert counts["upper"] == 1
    assert counts["vowel"] == 3
    assert result["other"] == 2
    assert counts["space"] == 2


def test_format_report():
    report = format_report("a1")
    assert "متن: a1" in report
    assert "ارقام: 1" in report


def test_non_ascii_is_not_in_ascii_classes():
    assert class_of("ب") == []
    assert classify("سلام")["other"] == 4
