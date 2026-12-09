"""تست پاسخ‌های جلسهٔ ۱۶."""

from solutions import escape_literal, is_word_only, match_extent, replace_longest_first


def test_match_extent():
    assert match_extent("ab") == {"shortFirst": "a", "longFirst": "ab"}


def test_word_only():
    assert is_word_only("cat") is True
    assert is_word_only("dog") is True
    assert is_word_only("hotdog") is False
    assert is_word_only("catalog") is False


def test_escape():
    assert escape_literal("a.b") == r"a\.b"
    assert escape_literal("(x)") == r"\(x\)"


def test_replace_longest_first():
    mapping = {"file": "F", "filename": "FN"}
    assert replace_longest_first("filename and file", mapping) == "FN and F"


def test_empty_mapping():
    assert replace_longest_first("text", {}) == "text"
