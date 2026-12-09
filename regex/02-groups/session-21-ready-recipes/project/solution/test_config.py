"""تست پروژهٔ جلسهٔ ۲۱."""

from config import get_value, parse_config, serialize_config

SAMPLE = "\n".join(
    [
        "# top comment",
        "host = localhost",
        "port = 8080",
        'name = "my app"   # نام',
        "",
        "broken line",
    ]
)


def test_parse_sample():
    assert parse_config(SAMPLE) == {
        "config": {"host": "localhost", "port": "8080", "name": '"my app"'},
        "invalid": ["broken line"],
    }


def test_duplicate_key_last_wins():
    assert parse_config("a = 1\na = 2")["config"] == {"a": "2"}


def test_equals_inside_value():
    assert parse_config("expr = a=b")["config"] == {"expr": "a=b"}


def test_empty_and_comment_only():
    assert parse_config("# x\n\n   \n") == {"config": {}, "invalid": []}


def test_empty_value():
    assert parse_config("k =") == {"config": {"k": ""}, "invalid": []}


def test_serialize():
    config = parse_config(SAMPLE)["config"]
    assert serialize_config(config) == 'host = localhost\nport = 8080\nname = "my app"'


def test_serialize_bad_key():
    assert serialize_config({"bad key": "1", "ok": "2"}) == "ok = 2"


def test_get_value():
    assert get_value(SAMPLE, "host") == "localhost"
    assert get_value(SAMPLE, "missing", "none") == "none"


def test_round_trip():
    text = 'a = 1\nb = "x"'
    assert serialize_config(parse_config(text)["config"]) == text
