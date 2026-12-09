"""تست‌های پاک‌ساز متن."""

from text_cleaner import collapse_all, collapse_once, count_words, find_repeated, report


def test_find_repeated():
    assert find_repeated("the the cat sat sat down") == ["the", "sat"]
    assert find_repeated("no repeats here") == []
    assert find_repeated("a a a b") == ["a"]


def test_case_insensitive():
    assert find_repeated("The the cat") == ["The"]
    assert collapse_once("The the cat") == "The cat"


def test_collapse_once():
    assert collapse_once("the the cat sat sat down") == "the cat sat down"
    assert collapse_once("a a a b") == "a a b"


def test_collapse_all():
    result = collapse_all("a a a b")
    assert result["text"] == "a b"
    assert result["passes"] == 2
    assert result["changed"] is True


def test_clean_text():
    result = collapse_all("clean text")
    assert result["text"] == "clean text"
    assert result["passes"] == 0
    assert result["changed"] is False


def test_report():
    result = report("the the cat sat sat down")
    assert result["removed"] == 2
    assert result["words"] == ["the", "sat"]
    assert result["text"] == "the cat sat down"
    assert result["passes"] == 1


def test_count_words():
    assert count_words("  a  b   c ") == 3
    assert count_words("") == 0
