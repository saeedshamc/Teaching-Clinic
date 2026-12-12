"""تست الگوی URL جلسهٔ ۴۶."""

import pytest

from url_parse import extract, is_relative, is_valid, normalize, parse, strip_tracking


@pytest.mark.parametrize(
    "value",
    ["https://example.com", "http://a.io/x?y=1#z", "https://sub.example.com:8443/path"],
)
def test_valid(value):
    assert is_valid(value) is True


@pytest.mark.parametrize(
    "value",
    ["ftp://a.com", "example.com", "https://", "https://a b.com", "https://a.com:123456"],
)
def test_invalid(value):
    assert is_valid(value) is False


def test_extract():
    assert extract("به https://a.com/x و http://b.io مراجعه کن") == ["https://a.com/x", "http://b.io"]


def test_parse():
    assert parse("https://Ex.COM:8443/p?q=1#f") == {
        "scheme": "https",
        "host": "ex.com",
        "port": "8443",
        "path": "/p",
        "query": "q=1",
        "fragment": "f",
    }
    assert parse("nope") is None


def test_defaults():
    assert parse("https://a.com")["path"] == "/"
    assert parse("https://a.com")["port"] == ""


def test_strip_tracking():
    assert strip_tracking("https://a.com/x?utm_source=t&id=7") == "https://a.com/x?id=7"
    assert strip_tracking("https://a.com/x?utm_source=t") == "https://a.com/x"
    assert strip_tracking("https://a.com/x?utm_source=t#f") == "https://a.com/x#f"


def test_normalize():
    assert normalize("HTTPS://A.com:443/x") == "https://a.com/x"
    assert normalize("http://a.com:80") == "http://a.com/"
    assert normalize("http://a.com:8080") == "http://a.com:8080/"


def test_is_relative():
    assert is_relative("/x/y") is True
    assert is_relative("https://a.com") is False
