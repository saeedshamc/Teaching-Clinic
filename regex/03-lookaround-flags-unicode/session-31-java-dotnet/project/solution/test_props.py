"""تست پروژهٔ جلسهٔ ۳۱."""

from props import get_value, is_key, parse, strip_comments, summary, unquote

FILE = "# config\ntheme = dark\nport = 8080\nname = \"test\"\n"


def test_parse():
    assert parse(FILE) == [
        {"key": "theme", "value": "dark", "line": 2},
        {"key": "port", "value": "8080", "line": 3},
        {"key": "name", "value": '"test"', "line": 4},
    ]


def test_parse_skips_comments_and_blank_lines():
    assert parse("# x\n\n  \n") == []


def test_get_value():
    assert get_value(FILE, "port") == "8080"
    assert get_value(FILE, "missing") is None


def test_strip_comments():
    assert strip_comments("a=1 # note") == "a=1 "


def test_is_key():
    assert is_key("a.b-c") is True
    assert is_key("a b") is False
    assert is_key("") is False


def test_unquote():
    assert unquote('"test"') == "test"
    assert unquote("'x'") == "x"
    assert unquote("plain") == "plain"


def test_summary():
    assert summary(FILE) == {"count": 3, "keys": ["theme", "port", "name"]}
