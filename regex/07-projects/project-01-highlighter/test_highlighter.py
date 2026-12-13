"""تست‌های پروژهٔ ۰۱."""

import pytest

from highlighter import highlight, summary, tokenize


def kinds(code):
    return [f"{t['type']}:{t['value']}" for t in tokenize(code) if t["type"] != "space"]


def test_token_sequence():
    assert kinds("let x = 42 # note") == [
        "keyword:let",
        "identifier:x",
        "operator:=",
        "number:42",
        "comment:# note",
    ]


def test_keyword_needs_word_boundary():
    assert kinds("iffy")[0] == "identifier:iffy"
    assert kinds("if (x)")[0] == "keyword:if"


def test_escaped_string_is_one_token():
    assert tokenize('"a \\"b\\" c"') == [{"type": "string", "value": '"a \\"b\\" c"', "start": 0}]


def test_unterminated_string_raises():
    with pytest.raises(SyntaxError):
        tokenize('x = "abc')


def test_unknown_char_raises():
    with pytest.raises(SyntaxError, match="unexpected character"):
        tokenize("x @ y")


def test_positions_are_contiguous():
    code = "fn add(a, b) { return a + b }"
    expected = 0
    for token in tokenize(code):
        assert token["start"] == expected
        expected += len(token["value"])
    assert expected == len(code)


def test_highlight_without_color_keeps_text():
    code = "let n = 1"
    assert highlight(code) == code


def test_highlight_with_color_adds_ansi():
    assert highlight("let", color=True) == "\x1b[36mlet\x1b[0m"


def test_summary():
    assert summary("let a = 1 + 2") == {"keyword": 1, "identifier": 1, "operator": 2, "number": 2}
