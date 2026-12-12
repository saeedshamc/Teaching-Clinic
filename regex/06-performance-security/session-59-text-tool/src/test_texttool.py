"""تست‌های جلسهٔ ۵۹."""

from texttool import (
    clean,
    entities,
    report,
    sentences,
    stats,
    strip_diacritics,
    strip_tags,
    summary,
    to_persian,
    words,
)


def test_strip_tags():
    assert strip_tags("<p>متن</p>") == " متن "
    assert strip_tags('<a title="1 > 0">x</a>') == " x "


def test_normalize_chars():
    assert strip_diacritics("كِتَابٌ") == "كتاب"
    assert to_persian("يك") == "یک"


def test_clean():
    assert clean("<p>  سلام   دنيا ، </p>" + chr(10) * 3) == "سلام دنیا،"


def test_entities():
    found = entities("ایمیل a@b.co و https://a.com/x و ۰۹۱۲۳۴۵۶۷۸۹ و 2024-01-31 و #تست و @Sara")
    assert found["emails"] == ["a@b.co"]
    assert found["urls"] == ["https://a.com/x"]
    assert found["dates"] == ["2024-01-31"]
    assert found["hashtags"] == ["تست"]
    assert found["mentions"] == ["sara"]


def test_words_sentences():
    assert words("سلام دنیا، چطوری؟") == ["سلام", "دنیا", "چطوری"]
    assert sentences("یک. دو؟ سه") == ["یک.", "دو؟", "سه"]


def test_stats():
    numbers = stats("سلام دنیا.\n\nبند دوم.")
    assert numbers["paragraphs"] == 2
    assert numbers["sentences"] == 2
    assert numbers["words"] >= 4


def test_summary_report():
    assert summary("یک. دو. سه", 1) == "یک."
    body = report("<p>سلام</p> a@b.co")
    assert "ایمیل: 1" in body
    assert "واژه:" in body
