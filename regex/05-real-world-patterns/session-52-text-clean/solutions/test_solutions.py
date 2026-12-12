"""تست پاسخ‌های جلسهٔ ۵۲."""

from solutions import canonical, extract_all, search_key, sentences, summary, top_words, words


def test_canonical():
    assert canonical("  كِتَابٌ   خوب ") == "کتاب خوب"


def test_words():
    assert words("سلام دنیا، چطوری؟") == ["سلام", "دنیا", "چطوری"]


def test_top_words():
    assert top_words("a b a a یک یک", 2) == [{"word": "یک", "count": 2}]
    assert top_words("متن متن دیگر", 1) == [{"word": "متن", "count": 2}]


def test_sentences_and_summary():
    assert sentences("یک. دو؟ سه") == ["یک.", "دو؟", "سه"]
    assert summary("یک. دو. سه", 2) == "یک. دو."


def test_search_key():
    assert search_key("  سلام،   دنیا! ") == "سلام دنیا"


def test_extract_all():
    r = extract_all("@ali #تست ۱۲۳ و 456")
    assert r["mentions"] == ["ali"]
    assert r["hashtags"] == ["تست"]
    assert r["latinDigits"] == ["456"]
    assert r["persianDigits"] == ["123", "456"]
