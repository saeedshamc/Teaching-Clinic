"""تست‌های جلسهٔ ۵۲."""

from text_clean import (
    clean,
    collapse_spaces,
    extract_digits,
    extract_persian_digits,
    fix_punctuation,
    hashtags,
    latin_to_persian,
    mentions,
    persian_to_latin,
    strip_all_tags,
    strip_controls,
    strip_diacritics,
    strip_tags,
    to_persian_chars,
)


def test_strip_tags():
    assert strip_tags("<b>bold</b> text") == " bold  text"
    assert strip_tags("a < b") == "a < b"


def test_strip_all_tags_with_gt_in_attribute():
    source = '<a title="x > y">link</a>'
    assert strip_tags(source) == " link "
    assert strip_all_tags(source) == '  y">link '


def test_collapse_spaces():
    assert collapse_spaces("  a   b \t c  ") == "a b c"
    assert collapse_spaces("a\n\n\n\nb") == "a\n\nb"


def test_strip_diacritics():
    assert strip_diacritics("كِتَابٌ") == "كتاب"


def test_strip_controls():
    assert strip_controls("a\x01b\x07c") == "abc"


def test_to_persian_chars():
    assert to_persian_chars("يك هة") == "یک هه"


def test_digits():
    assert persian_to_latin("۱۲۳") == "123"
    assert latin_to_persian("123") == "۱۲۳"
    assert extract_digits("۱۲۳ و 456") == ["456"]
    assert extract_persian_digits("۱۲۳ و 456") == ["۱۲۳"]


def test_mentions_and_hashtags():
    assert mentions("سلام @Ali_1 و @sara") == ["ali_1", "sara"]
    assert hashtags("تست #regex و #متن_فارسی") == ["regex", "متن_فارسی"]


def test_fix_punctuation():
    assert fix_punctuation("سلام ، دنیا !") == "سلام، دنیا!"


def test_clean():
    assert clean("<p>  سلام   دنیا </p>\n\n\n") == "سلام دنیا"


def test_zwnj_is_not_space():
    assert collapse_spaces("می\u200cرود") == "می\u200cرود"


def test_nbsp_is_space():
    assert collapse_spaces("a\u00a0\u00a0b") == "a b"


def test_digit_extraction_boundaries():
    assert extract_digits("v1.2.3") == ["1", "2", "3"]


def test_hashtag_needs_two_chars():
    assert hashtags("#a و #ab") == ["ab"]
