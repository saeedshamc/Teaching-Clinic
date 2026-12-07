"""تست پاسخ پروژهٔ جلسهٔ ۷."""

from pathlib import Path

from word_finder import find_whole_word, format_report, highlight

TEXT = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")


def test_whole_word_only():
    result = find_whole_word(TEXT, "cat")
    assert len(result["hits"]) == 3
    assert [h["line"] for h in result["hits"]] == [2, 4, 5]


def test_partial_words_not_matched():
    assert len(find_whole_word(TEXT, "cats")["hits"]) == 1
    assert find_whole_word("concatenate only", "cat")["hits"] == []


def test_absolute_index_and_line():
    result = find_whole_word("xx\nxx cat", "cat")
    assert result["hits"] == [{"index": 6, "line": 2}]


def test_persian_word_works_in_python():
    result = find_whole_word("سلام دنیا", "سلام")
    assert result["supported"] is True
    assert result["hits"] == [{"index": 0, "line": 1}]
    assert "هشدار:" in format_report("سلام دنیا", "سلام")


def test_highlight_whole_word_only():
    assert highlight("a cat concatenate", "cat") == "a [cat] concatenate"
