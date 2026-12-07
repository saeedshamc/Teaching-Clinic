"""تست پاسخ پروژهٔ جلسهٔ ۳."""

from pathlib import Path

from literal_search import highlight_lines, literal_search, to_literal_pattern

TEXT = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")


def test_escapes_metacharacters():
    assert to_literal_pattern("a.b") == r"a\.b"
    assert to_literal_pattern("1+1") == r"1\+1"


def test_finds_exact_plus_text():
    result = literal_search(TEXT, "1+1")
    assert result["count"] == 2
    assert [h["line"] for h in result["hits"]] == [3, 3]


def test_dot_is_literal():
    assert literal_search("a.b و axb", "a.b")["count"] == 1
    assert literal_search("فقط axb", "a.b")["count"] == 0


def test_brackets_and_parentheses_are_safe():
    assert literal_search(TEXT, "[x]")["count"] == 1
    assert literal_search(TEXT, "(a+b)")["count"] == 1
    # خود بک‌اسلش هم متن است؛ در نمونه دو مسیر با بک‌اسلش داریم
    assert literal_search(TEXT, "\\")["count"] == 2


def test_empty_query():
    assert literal_search(TEXT, "") == {"count": 0, "hits": []}
    assert highlight_lines(TEXT, "") == []


def test_line_numbers_and_highlight():
    rows = highlight_lines(TEXT, "$9.99")
    assert len(rows) == 1
    assert rows[0]["line"] == 2
    assert "[$9.99]" in rows[0]["text"]


def test_windows_path_as_text():
    assert literal_search(TEXT, r"C:\temp\new.txt")["count"] == 1
