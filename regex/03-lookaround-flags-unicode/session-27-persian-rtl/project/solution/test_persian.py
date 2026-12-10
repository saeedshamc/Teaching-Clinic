"""تست پروژهٔ جلسهٔ ۲۷."""

from persian import (
    clean,
    normalize_letters,
    remove_diacritics,
    remove_tatweel,
    strip_bidi,
    to_ascii_digits,
)


def test_normalize_letters():
    assert normalize_letters("يكي") == "یکی"
    assert normalize_letters("كتاب") == "کتاب"
    assert normalize_letters("abc") == "abc"


def test_remove_diacritics():
    assert remove_diacritics("مُحَمَّد") == "محمد"
    assert remove_diacritics("سلام") == "سلام"
    assert remove_diacritics("") == ""


def test_remove_tatweel():
    assert remove_tatweel("ســـلام") == "سلام"
    assert remove_tatweel("") == ""


def test_strip_bidi():
    assert strip_bidi("\u200Fمتن\u200E") == "متن"
    assert strip_bidi("\u202Bمتن\u202C") == "متن"


def test_to_ascii_digits():
    assert to_ascii_digits("۱۲٣") == "123"
    assert to_ascii_digits("٤٥") == "45"
    assert to_ascii_digits("abc") == "abc"


def test_clean_keeps_zwnj_and_spaces():
    assert clean("می\u200cخواهم") == "می\u200cخواهم"
    assert clean("كتاب\u200cهاي") == "کتاب\u200cهای"
    assert clean("ســـلام ۱۲") == "سلام 12"


def test_clean_does_not_touch_other_scripts():
    assert clean("hello 42") == "hello 42"
