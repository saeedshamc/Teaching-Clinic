"""تست پروژهٔ جلسهٔ ۲۶."""

from textscan import (
    arabic_words,
    digits_only,
    is_emoji_only,
    letters_only,
    strip_punctuation,
)


def test_letters_only():
    assert letters_only("a1ب!") == "aب"
    assert letters_only("Ünïcode 42") == "Ünïcode"
    assert letters_only("😀") == ""


def test_digits_only():
    assert digits_only("a1۲!") == "1۲"
    assert digits_only("٤٥٦") == "٤٥٦"
    assert digits_only("abc") == ""


def test_arabic_words():
    assert arabic_words("سلام دنیا") == 2
    assert arabic_words("hello سلام!") == 1
    assert arabic_words("hello") == 0


def test_is_emoji_only():
    assert is_emoji_only("😀🎉") is True
    assert is_emoji_only("😀a") is False
    assert is_emoji_only("") is False


def test_strip_punctuation():
    assert strip_punctuation("سلام، دنیا!") == "سلام دنیا"
    assert strip_punctuation("a1 + b2 = ?") == "a1  b2  "
    assert strip_punctuation("©®") == ""
