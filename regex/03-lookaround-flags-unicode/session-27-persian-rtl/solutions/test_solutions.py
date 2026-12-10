"""تست پاسخ‌های جلسهٔ ۲۷."""

from solutions import (
    count_zwnj,
    is_persian_word,
    normalize_yeh_kaf,
    remove_bidi,
    remove_harakat,
    remove_tatweel,
    to_ascii_digits,
    word_count,
)


def test_count_zwnj():
    assert count_zwnj("می\u200cخواهم") == 1
    assert count_zwnj("کتاب\u200cها\u200cی") == 2
    assert count_zwnj("می خواهم") == 0
    assert count_zwnj("") == 0


def test_remove_harakat():
    assert remove_harakat("مُحَمَّد") == "محمد"
    assert remove_harakat("بَ") == "ب"
    assert remove_harakat("") == ""


def test_normalize_yeh_kaf():
    assert normalize_yeh_kaf("يكي") == "یکی"
    assert normalize_yeh_kaf("كتاب") == "کتاب"
    assert normalize_yeh_kaf("یکی") == "یکی"


def test_to_ascii_digits():
    assert to_ascii_digits("۱۲٣") == "123"
    assert to_ascii_digits("٤٥") == "45"
    assert to_ascii_digits("abc") == "abc"
    assert to_ascii_digits("") == ""


def test_remove_bidi():
    assert remove_bidi("\u200Fمتن\u200E") == "متن"
    assert remove_bidi("\u202Bمتن\u202C") == "متن"
    assert remove_bidi("متن") == "متن"


def test_word_count():
    assert word_count("می\u200cخواهم بروم") == 2
    assert word_count("  ") == 0
    assert word_count("") == 0


def test_remove_tatweel():
    assert remove_tatweel("ســـلام") == "سلام"
    assert remove_tatweel("سلام") == "سلام"


def test_is_persian_word():
    assert is_persian_word("می\u200cخواهم") is True
    assert is_persian_word("می خواهم") is False
    assert is_persian_word("abc") is False
    assert is_persian_word("") is False
