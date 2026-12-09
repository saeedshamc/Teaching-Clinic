"""تست‌های جایگزین‌کنندهٔ توکن."""

from token_replacer import build_alternation, escape_literal, replace_tokens

MAP = {"file": "پرونده", "filename": "نام‌پرونده"}


def test_naive_order_breaks_long_word():
    naive = replace_tokens("filename and file", MAP, longest_first=False)
    assert naive["text"] == "پروندهname and پرونده"


def test_longest_first():
    safe = replace_tokens("filename and file", MAP)
    assert safe["text"] == "نام‌پرونده and پرونده"
    assert safe["counts"] == {"filename": 1, "file": 1}


def test_build_alternation():
    assert build_alternation(["a", "abc", "ab"]) == "abc|ab|a"
    assert build_alternation(["a", "abc"], longest_first=False) == "a|abc"


def test_escape():
    assert escape_literal("a.b") == r"a\.b"
    result = replace_tokens("a.b", {"a.b": "X"})
    assert result["text"] == "X"


def test_word_boundary():
    only_file = {"file": "X"}
    assert replace_tokens("filename", only_file)["text"] == "Xname"
    assert replace_tokens("filename", only_file, word_boundary=True)["text"] == "filename"
    assert replace_tokens("a file here", only_file, word_boundary=True)["text"] == "a X here"


def test_empty_mapping():
    result = replace_tokens("text", {})
    assert result["text"] == "text"
    assert result["counts"] == {}
