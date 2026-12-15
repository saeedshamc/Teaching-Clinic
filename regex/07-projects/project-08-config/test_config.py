"""تست‌های پروژهٔ ۰۸: پارسر کانفیگ."""

from config import clean_value, parse_config


def test_simple_pairs():
    result = parse_config("name = demo\nport: 5432")
    assert result["data"] == {"default": {"name": "demo", "port": "5432"}}
    assert result["errors"] == []


def test_sections():
    result = parse_config("[db]\nhost = localhost\n[app]\nmode = fast")
    assert result["data"] == {
        "default": {},
        "db": {"host": "localhost"},
        "app": {"mode": "fast"},
    }


def test_comments_and_blank():
    result = parse_config("; note\n# other\n\nkey = 1")
    assert result["data"]["default"] == {"key": "1"}
    assert result["errors"] == []


def test_inline_comment():
    assert clean_value("demo ; inline") == ("demo", None)
    assert clean_value("demo # hash") == ("demo", None)


def test_hash_in_quotes_kept():
    assert clean_value('"a # b"') == ("a # b", None)


def test_double_quote_escape():
    assert clean_value('"hello\\nworld\\t!"') == ("hello\nworld\t!", None)
    assert clean_value('"say \\"hi\\""') == ('say "hi"', None)


def test_single_quote_raw():
    assert clean_value("'a\\nb'") == ("a\\nb", None)


def test_open_quote_error():
    assert clean_value('"open') == (None, "unterminated quote")
    assert clean_value("'open") == (None, "unterminated quote")


def test_error_line_numbers():
    result = parse_config('a = 1\nnot a pair\n[broken\nb = "open')
    assert result["errors"] == [
        {"line": 2, "message": "bad line"},
        {"line": 3, "message": "bad section header"},
        {"line": 4, "message": "unterminated quote"},
    ]


def test_bad_line_keeps_going():
    result = parse_config("[db]\nhost = x\nbad line\nport = 5")
    assert result["data"]["db"] == {"host": "x", "port": "5"}


def test_duplicate_key_last_wins():
    result = parse_config("mode = a\nmode = b")
    assert result["data"]["default"]["mode"] == "b"


def test_interpolate_same_section():
    result = parse_config("[db]\nhost = localhost\nport = 5432\ndsn = ${host}:${port}")
    assert result["data"]["db"]["dsn"] == "localhost:5432"


def test_interpolate_default():
    result = parse_config("name = demo\n[db]\ndsn = app_${name}")
    assert result["data"]["db"]["dsn"] == "app_demo"


def test_unknown_variable_kept():
    result = parse_config("[db]\ndsn = ${missing}/x")
    assert result["data"]["db"]["dsn"] == "${missing}/x"


def test_interpolate_disabled():
    result = parse_config("[db]\nhost = h\ndsn = ${host}", interpolate_values=False)
    assert result["data"]["db"]["dsn"] == "${host}"


def test_interpolate_inside_quotes():
    result = parse_config('name = demo\n[db]\nhost = localhost\nurl = "pg://${host}/${name}"')
    assert result["data"]["db"]["url"] == "pg://localhost/demo"
